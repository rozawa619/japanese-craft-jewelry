import assert from 'node:assert/strict';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';
import {readMarkdownRecord} from '../scripts/validate.ts';
import areaExpansion from '../docs/research/empty-area-jewelry-2026-12-09.json' with {type:'json'};
import tourismExpansion from '../docs/research/tourism-priority-jewelry-2026-12-09.json' with {type:'json'};
import locations from '../src/data/prefecture-map-locations.json' with {type:'json'};
import {catalog,productsFor} from '../src/lib/catalog.ts';
import {prefectureMapCredit,prefectureMapFor,prefectureRegionMaps,prefectureRegions} from '../src/lib/prefecture-regions.ts';
import {productsForTravelPlace} from '../src/lib/travel-areas.ts';
import {visits} from '../src/lib/visits.ts';

function placeSelection(prefectureId:string,locale:'ja'|'en'){
 const file=new URL('../src/content/places/'+(locale==='ja'?'ja/':'')+prefectureId+'.md',import.meta.url);
 const related=readMarkdownRecord(fileURLToPath(file)).metadata.relatedMerchantIds;
 assert.ok(Array.isArray(related),'Related merchants must be an array: '+file.pathname);
 return productsForTravelPlace(productsFor(locale),prefectureId,related);
}

test('every prefecture has distinct municipal areas and matching, selectable map geometry',()=>{
 const prefectures=catalog.prefectures.map(prefecture=>prefecture.id).sort();
 assert.equal(prefectures.length,47);
 assert.deepEqual(Object.keys(prefectureRegions).sort(),prefectures);
 assert.deepEqual(Object.keys(prefectureRegionMaps).sort(),prefectures);
 assert.equal(new URL(prefectureMapCredit.source).hostname,'nlftp.mlit.go.jp');
 assert.equal(new URL(prefectureMapCredit.license).origin,'https://creativecommons.org');
 const municipalities=new Set<string>();
 for(const prefecture of prefectures){
  const group=prefectureRegions[prefecture],map=prefectureRegionMaps[prefecture];
  assert.equal(new URL(group.source).protocol,'https:');
  assert.ok(group.regions.length>=2,prefecture);
  assert.deepEqual(Object.keys(map.regions).sort(),group.regions.map(region=>region.id).sort(),prefecture);
  const panels=new Set(map.panels.map(panel=>panel.id));
  for(const region of group.regions){
   assert.match(region.id,/^[a-z0-9-]+$/);
   assert.ok(region.name.en&&region.name.ja&&region.hub.en&&region.hub.ja,prefecture+' / '+region.id);
   assert.ok(region.municipalityCodes.length);
   for(const code of region.municipalityCodes){
    assert.match(code,/^\d{5}$/);
    assert.ok(!municipalities.has(code),'Municipality counted twice: '+code);
    municipalities.add(code);
   }
   const shape=map.regions[region.id];
   assert.ok(shape.paths.length,prefecture+' / '+region.id);
   for(const path of shape.paths){
    assert.ok(panels.has(path.panelId));
    assert.match(path.d,/^M[0-9.,\sLMZlmzHhVv-]+$/);
   }
   assert.equal(shape.label.length,2);
   assert.ok(shape.label[0]>0&&shape.label[0]<map.width&&shape.label[1]>0&&shape.label[1]<map.height,prefecture+' / '+region.id+' marker');
  }
 }
 assert.deepEqual(Object.keys(locations.stores).sort(),visits.stores.map(store=>store.id).sort());
 const makers=new Set(catalog.makers.map(maker=>maker.id));
 for(const [id,code] of Object.entries(locations.makers)){
  assert.ok(makers.has(id),'Unknown maker '+id);
  assert.ok(municipalities.has(code),'Unknown maker municipality '+code);
 }
 for(const code of Object.values(locations.stores))assert.ok(municipalities.has(code),'Unknown shop municipality '+code);
});

test('Oriori is linked to Shonai by maker base and Okitama by its visit address',()=>{
 const selection=productsForTravelPlace(productsFor('ja'),'yamagata',[]);
 const yamagata=prefectureMapFor('yamagata',selection);
 assert.ok(yamagata);
 assert.deepEqual(yamagata.regions.map(region=>region.id).sort(),['mogami','murayama','okitama','shonai']);
 const id='oriori-benibana-crimson-silk-pierced-earrings';
 const shonai=yamagata.regions.find(region=>region.id==='shonai')?.products.find(item=>item.product.id===id);
 const okitama=yamagata.regions.find(region=>region.id==='okitama')?.products.find(item=>item.product.id===id);
 assert.ok(shonai?.hasMaker&&!shonai.hasVisit);
 assert.ok(okitama?.hasVisit&&!okitama.hasMaker);
 assert.ok(yamagata.regions.every(region=>new Set(region.products.map(item=>item.product.id)).size===region.products.length));
});

test('Osaka preserves its original city, Senboku and unassigned results while adding newly covered areas',()=>{
 const added=areaExpansion.products.filter(record=>record.prefectureId==='osaka');
 for(const locale of ['ja','en'] as const){
  const selection=placeSelection('osaka',locale),data=prefectureMapFor('osaka',selection);
  assert.ok(data);
  assert.equal(selection.local.length,10+added.length);
  assert.equal(selection.retailer.length,0);
  assert.equal(data.total,10+added.length);
  assert.equal(data.mappedCount,7+added.length);
  assert.deepEqual(data.regions.find(region=>region.id==='osaka-city')!.products.map(item=>item.product.id).sort(),[
   'azur-osaka-solar-quartz-teardrop-silver-necklace',
   'fujimura-tombodama-dangle-clip-ons',
   'fujimura-tombodama-ruri-blue-earrings',
   'fujimura-tombodama-silver-brooch',
   'ops-osaka-silver-tone-dragonfly-necklace-4936rp',
  ].sort());
  assert.deepEqual(data.regions.find(region=>region.id==='senboku')!.products.map(item=>item.product.id).sort(),[
   'sangetsu-irodori-tombodama-earrings','sangetsu-irodori-tombodama-necklace',
  ].sort());
  assert.deepEqual(data.withoutRegion.map(product=>product.id).sort(),[
   'premium-pearl-senshu-eternal-harmony-station-necklace','senshu-pearl-stud-earrings','senshu-pearl-swing-earrings',
  ].sort());
 }
});

test('each new verified SKU appears by itself in its formerly empty area in both languages',()=>{
 for(const {id,prefectureId,area} of [...areaExpansion.products,...tourismExpansion.products]){
  for(const locale of ['ja','en'] as const){
   const map=prefectureMapFor(prefectureId,placeSelection(prefectureId,locale));
   const region=map?.regions.find(item=>item.id===area);
   assert.deepEqual(region?.products.map(item=>item.product.id),[id],locale+'/'+prefectureId+'/'+area);
   assert.ok(region?.products.every(item=>item.hasMaker||item.hasVisit),id);
  }
 }
});

test('all prefecture selections reconcile unique mapped pieces and fallback with identical Japanese and English membership',()=>{
 const allSelected=new Set<string>();
 const regionalMerchants=new Set<string>();
 for(const {id:prefectureId} of catalog.prefectures){
  const content=new URL('../src/content/places/'+prefectureId+'.md',import.meta.url);
  const related=readMarkdownRecord(fileURLToPath(content)).metadata.relatedMerchantIds;
  assert.ok(Array.isArray(related),prefectureId);
  for(const id of related)if(typeof id==='string')regionalMerchants.add(id);
  const snapshots=[];
  for(const locale of ['ja','en'] as const){
   const selection=placeSelection(prefectureId,locale),data=prefectureMapFor(prefectureId,selection);
   assert.ok(data,prefectureId);
   const selected=[...selection.local,...selection.retailer].map(product=>product.id);
   assert.equal(new Set(selected).size,selected.length,prefectureId+' selected twice');
   const mapped=new Set(data.regions.flatMap(region=>region.products.map(item=>item.product.id)));
   const missing=data.withoutRegion.map(product=>product.id);
   assert.equal(new Set(missing).size,missing.length,prefectureId+' fallback duplicated');
   for(const region of data.regions){
    const ids=region.products.map(item=>item.product.id);
    assert.equal(new Set(ids).size,ids.length,prefectureId+'/'+region.id+' duplicated within an area');
   }
   assert.ok(missing.every(id=>!mapped.has(id)),prefectureId+' mapped/fallback overlap');
   assert.equal(data.total,selected.length,prefectureId+' total');
   assert.equal(data.mappedCount,mapped.size,prefectureId+' unique mapped count');
   assert.equal(data.mappedCount+missing.length,data.total,prefectureId+' reconciliation');
   // A piece may legitimately belong to several areas via its maker and visit addresses.
   assert.deepEqual([...mapped,...missing].sort(),[...selected].sort(),prefectureId+' missing or unexpected piece');
   snapshots.push({local:selection.local.map(p=>p.id).sort(),retailer:selection.retailer.map(p=>p.id).sort(),missing:missing.sort(),regions:data.regions.map(region=>({id:region.id,products:region.products.map(item=>({id:item.product.id,maker:item.hasMaker,visit:item.hasVisit})).sort((a,b)=>a.id.localeCompare(b.id))}))});
   for(const id of selected)allSelected.add(id);
  }
  assert.deepEqual(snapshots[0],snapshots[1],prefectureId+' locale membership');
 }
 const published=productsFor('en');
 const regional=published.filter(product=>product.prefectureIds.length||product.merchantIds.some(id=>regionalMerchants.has(id)));
 assert.deepEqual([...allSelected].sort(),regional.map(product=>product.id).sort(),'Published regional pieces remain available through a prefecture selection');
 const egaho=published.find(product=>product.id==='egaho-gathered-kurume-kasuri-ear-jewelry');
 assert.ok(egaho,'The textile piece remains reachable from the national catalog');
 assert.deepEqual(egaho.prefectureIds,[],'Fabric origin alone does not establish an accessory workshop or a local visit');
 assert.ok(!allSelected.has(egaho.id));
});

test('area selections distinguish confirmed makers and a gallery from the original craft or material connection',()=>{
 const makers=[
  ['kocchi-ibaraki-purple-tsumami-zaiku-brooch','ibaraki','central-ibaraki'],
  ['chevalier-kasumigaura-pearl-14k-earrings','kanagawa','yokohama-kawasaki','ibaraki'],
  ['hirose-edo-embroidery-pink-flower-studs','chiba','northwestern-chiba','tokyo'],
  ['popolo-yukiiro-white-mino-square-tile-ring-straight','aichi','western-mikawa','gifu'],
  ['engrace-hagi-shounzan-blue-pottery-flower-ball-pierced-earrings','kyoto','kyoto-city','yamaguchi'],
 ] as const;
 const jade=[
  'kotaki-itoigawa-white-jade-necklace',
  'kotaki-itoigawa-dark-green-jade-ring-yb0435',
  'kotaki-itoigawa-lavender-jade-tube-necklace-ne0032',
  'kotaki-itoigawa-pale-green-jade-tube-necklace-yne0025',
 ];
 for(const locale of ['ja','en'] as const){
  for(const [productId,prefectureId,regionId,materialPrefecture] of makers){
   const map=prefectureMapFor(prefectureId,placeSelection(prefectureId,locale));
   const item=map?.regions.find(region=>region.id===regionId)?.products.find(entry=>entry.product.id===productId);
   assert.ok(item?.hasMaker&&!item.hasVisit,`${locale} ${productId}`);
   if(materialPrefecture){
    const original=prefectureMapFor(materialPrefecture,placeSelection(materialPrefecture,locale));
    assert.ok(original?.withoutRegion.some(product=>product.id===productId),productId);
   }
  }
  const nagano=placeSelection('nagano',locale);
  assert.deepEqual(nagano.retailer.map(product=>product.id).sort(),[...jade].sort());
  const matsumoto=prefectureMapFor('nagano',nagano)?.regions.find(region=>region.id==='matsumoto-area');
  const niigata=prefectureMapFor('niigata',placeSelection('niigata',locale));
  for(const productId of jade){
   const item=matsumoto?.products.find(entry=>entry.product.id===productId);
   assert.ok(item?.hasVisit&&!item.hasMaker,productId);
   assert.ok(niigata?.withoutRegion.some(product=>product.id===productId),productId);
  }
 }
});

 test('the map and its fallback account for both local and retailer-only selections',()=>{
 const products=productsFor('ja');
 const local=products.filter(product=>product.prefectureIds.includes('yamagata'));
 const retailer=products.filter(product=>!product.prefectureIds.includes('yamagata'));
 // Deliberately include unmapped retailer-only products to exercise the fallback.
 const map=prefectureMapFor('yamagata',{local,retailer});
 assert.ok(map);
 const assigned=new Set(map.regions.flatMap(region=>region.products.map(item=>item.product.id)));
 const missing=new Set(map.withoutRegion.map(product=>product.id));
 assert.ok(retailer.some(product=>missing.has(product.id)));
 for(const product of [...local,...retailer])assert.notEqual(assigned.has(product.id),missing.has(product.id),product.id);
 });
