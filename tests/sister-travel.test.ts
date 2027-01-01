import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import guides from '../src/config/travel-guides.json' with {type:'json'};
import locations from '../src/data/prefecture-map-locations.json' with {type:'json'};
import {travelArea,travelRoot,selectedRegions,regionGuide} from '../src/lib/sister-travel.ts';

test('Fixed sister paths without caller data',()=>{
  assert.equal(travelRoot('en'),'https://travel.soracraftjewelry.com/en/');
  assert.equal(travelRoot('ja'),'https://travel.soracraftjewelry.com/ja/');
  assert.throws(()=>travelRoot('../' as 'en'));
  for (const k of ['__proto__','constructor','unknown','kyoto?name=x','https://invalid.com/']) {
    assert.equal(regionGuide(k),undefined);
    assert.deepEqual(travelArea('stores',k),[]);
  }
  assert.deepEqual(selectedRegions(['kyoto','tokyo','kyoto','']).map(r=>r.id),['kyoto','tokyo']);
});
test('Okinawa workshop links use the current host and match the article language',()=>{
  for (const locale of ['ja','en'] as const) {
    const file = locale === 'ja' ? 'ja/okinawa.md' : 'okinawa.md';
    const text = readFileSync(new URL('../src/content/places/' + file, import.meta.url),'utf8');
    const links = [...text.matchAll(/\]\((https:\/\/[^)]+\/item\/ryukyu-glass-experience)\)/g)];
    assert.deepEqual(links.map(match=>match[1]),[travelRoot(locale)+'item/ryukyu-glass-experience']);
  }
});
test('Bilingual coverage and safe targets',()=>{
  assert.equal(Object.keys(guides).length,47);
  const all = new Set();
  for (const [id,g] of Object.entries(guides)) {
    assert.match(id,/^[a-z-]+$/);
    assert.ok(g.ja&&g.en&&g.picks.length>0&&g.picks.length<=4);
    for (const p of g.picks) {
      assert.match(p.id,/^[a-z0-9-]+$/);
      assert.ok(p.ja&&p.en&&!all.has(p.id));
      all.add(p.id);
    }
  }
  assert.equal(all.size,182);
});
test('Visit destinations follow recorded municipality codes',()=>{
  assert.deepEqual(travelArea('makers','hamamatsuya'),['kanagawa']);
  for (const g of ['makers','stores'] as const) for (const [id,code] of Object.entries(locations[g])) {
    const ids=travelArea(g,id);
    assert.equal(ids.length,1,id+' '+code);
    assert.ok(regionGuide(ids[0]));
  }
});
