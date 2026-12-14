import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { collectSiteData } from '../scripts/lib/site-data.mjs';

test('coral listings retain seller terminology without inferring a species', () => {
  const { products } = collectSiteData()['catalog.json'];
  for (const id of [
    'kanoa-okinawa-coral-sea-glass-starfish-bracelet',
    'applause-naruto-jam62-indigo-pearl-white-coral-necklace',
  ]) {
    const item = products.find((p: {id:string}) => p.id === id);
    assert.ok(item.materialIds.includes('coral'));
    assert.ok(!item.materialIds.includes('deep-sea-coral'));
    assert.ok(!item.materialIds.includes('precious-coral'));
    if (id.startsWith('kanoa-')) {
      assert.ok(item.materialIds.includes('aquamarine'));
      assert.ok(item.materialIds.includes('white-jade-listed'));
      assert.ok(!item.materialIds.includes('jade'));
    }
  }
});

test('Yonezawa 21196126 retains its address and the archived illustrations', () => {
  const id = 'yonezawa-kochi-pink-coral-semicircle-pendant-top';
  const data = collectSiteData();
  const {products,links} = data['catalog.json'];
  const item = products.find((p: {id:string}) => p.id === id);
  assert.equal(item.slug, id);
  assert.equal(links.find((l: {productId:string}) => l.productId === id).officialProductUrl,
    'https://www.creema.jp/item/21196126/detail');
  assert.doesNotMatch(item.editorialSummary,/semicircle/i);
  const {assets} = JSON.parse(readFileSync(new URL('../docs/assets.json',import.meta.url),'utf8'));
  for (const prefix of ['solo-', 'styling-jp-']) {
    const path = 'public/images/' + prefix + id + '-v56.webp';
    const old = assets.find((a:{source:string}) => a.source === path);
    assert.equal(old.status,'archived');
    assert.equal(createHash('sha256').update(readFileSync(new URL('../'+path,import.meta.url))).digest('hex'),old.archivedSha256);
    assert.ok(old.replacedBy);
  }
});
