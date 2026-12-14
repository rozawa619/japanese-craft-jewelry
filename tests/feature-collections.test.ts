import assert from 'node:assert/strict';
import {test} from 'node:test';
import {budgetGroup, eligibleFeaturePick, featureCollections, unverifiedFeaturePicks} from '../src/lib/feature-collections.ts';
import {unresolvedCityPicks} from '../src/lib/city-buying-guides.ts';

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

test('The production sitemap is limited to the initial four localized feature routes', () => {
  assert.deepEqual(featureCollections.map(feature=>feature.route),['jewelry/clip-on-earrings/','gifts/japanese-souvenirs/']);
});

test('Selected feature products and city stores still resolve to publishable catalog evidence', () => {
  assert.deepEqual(unverifiedFeaturePicks(),[],'Remove or reverify the affected detail rows before release.');
  assert.deepEqual(unresolvedCityPicks(),[],'Check the official shop and item association before restoring a city row.');
});
