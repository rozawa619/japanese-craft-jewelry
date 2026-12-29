import test from 'node:test';
import assert from 'node:assert/strict';
import {median,comparison,budget} from '../src/lib/catalog-comparison.ts';
import {productsFor} from '../src/lib/catalog.ts';
import {marketPricesFor} from '../src/lib/market-prices.ts';

test('median compares numbers, includes both middle values and refuses empty samples',()=>{
  assert.equal(median([20,110,10]),20);
  assert.equal(median([5280,5170]),5225);
  assert.throws(()=>median([]));
});
test('published budget sample and exclusions reconcile to the dated survey',()=>{
  const s=comparison();
  assert.deepEqual([s.all,s.selected,s.missing,s.otherUnit,s.sample,s.within],[623,468,13,77,378,90]);
  assert.deepEqual([s.from,s.to],['2026-11-24','2026-12-13']);
  assert.equal(s.sample+s.otherUnit+s.missing,s.selected);
  assert.deepEqual(s.rows.map(r=>[r.sample,r.median,r.within]),[[15,2500,11],[48,5225,23],[20,7480,6],[199,13800,33],[96,14300,17]]);
  for(const locale of ['ja','en'] as const) for(const row of s.rows) {
    const item=productsFor(locale).find(p=>p.id===row.exampleId);
    assert.ok(item?.productType.includes(row.type));
    const price=marketPricesFor(row.exampleId).japan;
    assert.ok(price?.unit==='one-item' && price.amount>0 && price.amount<=budget);
  }
});

test('the lower tier and stock note count eligible items only',()=>{
  const s=comparison();
  const priced=productsFor('ja').filter(p=>s.rows.some(r=>p.productType.includes(r.type))).map(p=>({p,price:marketPricesFor(p.id).japan})).filter(({price:v})=>v&&v.unit==='one-item'&&v.checkedAt&&v.amount>0&&v.amount<=budget);
  assert.equal(priced.length,s.within);
  assert.equal(priced.filter(({price})=>price!.amount<=3000).length,s.upTo3000);
  assert.equal(priced.filter(({p})=>p.availability==='out_of_stock').length,s.soldOutWithin);
  for(const r of s.rows)assert.ok(r.upTo3000<=r.within&&r.soldOutWithin<=r.within);
});
