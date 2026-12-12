import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { allowsStylingOnly, isSoloImagePath } from '../src/lib/product-image-policy.ts';
import { catalogSchema } from '../src/lib/schema.ts';
import { collectSiteData, projectRoot, readProductRecords } from './lib/site-data.mjs';

const id = process.argv[2];
assert.match(id ?? '', /^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Usage: pnpm check:prefecture <id>, for example yamagata');
const views = collectSiteData();
const catalog = catalogSchema.parse(views['catalog.json']);
const prefecture = catalog.prefectures.find(entry => entry.id === id);
assert.ok(prefecture, 'Unknown prefecture: ' + id);

const folder = resolve(projectRoot, 'src/data/prefectures', id);
const owned = readProductRecords(folder, id);
const displayed = catalog.products.filter(product => product.publishStatus === 'published' && product.prefectureIds.includes(id));
const knownSources = new Set<string>((await import('../docs/research/sources.json', { with: { type: 'json' } })).default.map(source => source.id));
for (const { path, bundle } of owned) {
  const { product, ja, detailImage, editorialImage, story, buyingGuide, selectionNotes, visit, purchaseEvidence } = bundle;
  if (product.publishStatus !== 'published') continue;
  assert.ok(ja && story && buyingGuide && selectionNotes && visit && purchaseEvidence, 'Missing published product data: ' + path);
  assert.ok(detailImage ? isSoloImagePath(detailImage.path) : editorialImage && allowsStylingOnly(product.id), 'Missing or invalid published product detail image: ' + path);
  for (const image of [detailImage, editorialImage].filter(Boolean)) {
    assert.match(image.path, /^images\/[a-z0-9-]+\.webp$/, 'Invalid image path: ' + path);
    assert.ok(existsSync(resolve(projectRoot, 'public', image.path)), 'Missing image file: ' + image.path);
  }
  for (const sourceId of product.sourceIds) assert.ok(knownSources.has(sourceId), 'Unknown product source for ' + product.id + ': ' + sourceId);
}
console.log(`PASS ${prefecture.name}: ${owned.length} owned product records, ${displayed.length} published maker-area selections, local region/map records and product image/source references.`);
