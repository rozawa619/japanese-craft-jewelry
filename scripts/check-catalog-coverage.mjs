import './lib/site-data-ready.mjs';
import { resolve } from 'node:path';
import { projectRoot } from './lib/site-data.mjs';

const target = Number(process.argv[2] ?? 15);
if (!Number.isSafeInteger(target) || target < 1) throw new Error('Pass a positive whole-number prefecture target.');
const [{ readMarkdownRecord }, { catalog, productsFor }, { prefectureMapFor }, { productsForTravelPlace }] = await Promise.all([
  import('./validate.ts'),
  import('../src/lib/catalog.ts'),
  import('../src/lib/prefecture-regions.ts'),
  import('../src/lib/travel-areas.ts'),
]);
const published = productsFor('ja');
const prefectures = catalog.prefectures.map(({ id }) => {
  const count = published.filter(product => product.prefectureIds.includes(id)).length;
  const { relatedMerchantIds } = readMarkdownRecord(resolve(projectRoot, `src/content/places/ja/${id}.md`)).metadata;
  const map = prefectureMapFor(id, productsForTravelPlace(published, id, relatedMerchantIds));
  const areas = map.regions.map(({ id, name, products }) => ({ id, name, products: products.map(row => row.product.id) }));
  return { id, count, shortfall: Math.max(0, target - count), mapCount: map.total, areas };
});
console.log(JSON.stringify({
  target,
  count: published.length,
  prefecturesAtTarget: prefectures.filter(row => row.shortfall === 0).length,
  shortfall: prefectures.reduce((total, row) => total + row.shortfall, 0),
  emptyAreas: prefectures.flatMap(row => row.areas).filter(area => area.products.length === 0).length,
  prefectures,
}, null, 2));
