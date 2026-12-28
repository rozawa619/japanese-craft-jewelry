import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {test} from 'node:test';
import {budgetGroup, eligibleFeaturePick, featureCollections, featureItems, unverifiedFeaturePicks} from '../src/lib/feature-collections.ts';
import {citiesForProduct,cityBuyingGuideFor,cityBuyingGuideIds,unresolvedCityPicks} from '../src/lib/city-buying-guides.ts';
import {storeIsInPrefecture} from '../src/lib/prefecture-regions.ts';
import {visitGuideForProduct} from '../src/lib/visits.ts';

test('Gift comparison uses JPY and includes ¥3,000 and ¥5,000 in the right groups', () => {
  for (const [amount,group] of [[3000,'up-to-3000'],[3001,'3001-to-5000'],[5000,'3001-to-5000'],[5001,null],[0,null]] as const) {
    assert.equal(budgetGroup({amount,currency:'JPY'}),group);
  }
  assert.equal(budgetGroup({amount:35,currency:'USD'}),null);
  assert.equal(budgetGroup(null),null);
});

test('Comparison eligibility rejects the wrong type or a changed price or order status', () => {
  const budget = featureCollections.find(feature=>feature.kind==='budget')!;
  const pick = {...budget.picks[0],verifiedPriceJpy:5000,group:'3001-to-5000',recordedAvailability:'in_stock'} as const;
  const available = {availability:'in_stock',canOrder:true,japan:{amount:5000,currency:'JPY'},productType:['pierced-earrings']};
  assert.equal(eligibleFeaturePick('budget',pick,available),true);
  assert.equal(eligibleFeaturePick('budget',pick,{...available,availability:'listed'}),false);
  assert.equal(eligibleFeaturePick('budget',{...pick,recordedAvailability:'listed'},{...available,availability:'listed'}),true);
  assert.equal(eligibleFeaturePick('budget',pick,{...available,canOrder:false}),false);
  assert.equal(eligibleFeaturePick('budget',pick,{...available,japan:{amount:4900,currency:'JPY'}}),false);
  assert.equal(eligibleFeaturePick('clip-on',pick,available),false);
  assert.equal(eligibleFeaturePick('clip-on',pick,{...available,productType:['ear-cuff']}),false);
  assert.equal(eligibleFeaturePick('clip-on',pick,{...available,productType:['clip-on-earrings']}),true);
});

test('The production sitemap uses one route per comparison, with matching hair accessories in both languages', () => {
  assert.deepEqual(featureCollections.map(feature=>feature.route),[
    'jewelry/clip-on-earrings/',
    'gifts/japanese-souvenirs/',
    'jewelry/kanzashi-hair-accessories/',
  ]);
  const hair = featureCollections.find(feature=>feature.kind==='hair-ornament')!;
  const english = featureItems(hair,'en').map(({product})=>product.id);
  assert.equal(english.length,5);
  assert.deepEqual(featureItems(hair,'ja').map(({product})=>product.id),english);
  const facts = {availability:'sold_out',canOrder:false,japan:null,productType:['hair-ornament']};
  assert.equal(eligibleFeaturePick(hair.kind,hair.picks[0],facts),true);
  assert.equal(eligibleFeaturePick(hair.kind,hair.picks[0],{...facts,productType:['hair-accessory']}),false);
});

test('Selected feature products and city stores still resolve to publishable catalog evidence', () => {
  assert.deepEqual(unverifiedFeaturePicks(),[],'Remove or reverify the affected detail rows before release.');
  assert.deepEqual(unresolvedCityPicks(),[],'Check the official shop and item association before restoring a city row.');
});

test('The travel guides pair the same exact products with verified local shops in both languages', () => {
  const original = ['kyoto','osaka','tokyo'];
  const established = [...original,'aichi','chiba','fukuoka','hokkaido','hyogo','kanagawa','nara','okinawa','yamanashi'];
  const guideFiles=readdirSync(new URL('../src/data/features/cities/',import.meta.url))
    .filter(name=>name.endsWith('.json')).map(name=>name.slice(0,-5));
  assert.deepEqual(cityBuyingGuideIds.toSorted(),guideFiles.toSorted());
  for (const prefecture of established) assert.ok(cityBuyingGuideIds.includes(prefecture),prefecture+' already has a published guide');
  for (const prefecture of cityBuyingGuideIds) {
    const ja=cityBuyingGuideFor(prefecture,'ja');
    const en=cityBuyingGuideFor(prefecture,'en');
    assert.ok(ja&&en,prefecture);
    const pairs=(guide:typeof ja)=>guide.picks.map(({product,store})=>`${product.id}/${store.id}`);
    assert.ok(ja.picks.length>0,prefecture+' needs a confirmed visit option');
    assert.deepEqual(pairs(ja),pairs(en),prefecture+' uses the same shops and products in JA and EN');
    assert.equal(new Set(pairs(ja)).size,ja.picks.length,prefecture+' has no duplicate shop/product pair');
    for (const {product,store,visit} of en.picks) {
      const label=prefecture+'/'+product.id+'/'+store.id;
      assert.equal(product.publishStatus,'published',label);
      assert.ok(storeIsInPrefecture(store.id,prefecture),label);
      assert.ok(visitGuideForProduct(product.id,'en').stores.some(known=>known.id===store.id),label);
      assert.ok(citiesForProduct(product.id).includes(prefecture),label+' has a return guide');
      if (!original.includes(prefecture)) {
        assert.ok(visit.copy.ja.reservation?.trim(),label+' needs JA booking guidance');
        assert.ok(visit.copy.en.reservation?.trim(),label+' needs EN booking guidance');
        assert.ok(visit.sources?.length,label+' needs dated sources for trip planning');
      }
    }
  }
  const foreignStore=cityBuyingGuideFor('kyoto','en')?.picks[0].store.id;
  assert.ok(foreignStore);
  assert.equal(storeIsInPrefecture(foreignStore,'tokyo'),false);
});
