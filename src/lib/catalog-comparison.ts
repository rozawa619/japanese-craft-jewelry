import {products} from './catalog.ts';
import {marketPricesFor} from './market-prices.ts';

export const examples = {
  'hair-ornament':'nitta-yonezawa-ori-silk-scrunchie-1',
  brooch:'lanka-tsugaru-kogin-mameko-brooch-ivory-mustard',
  bracelet:'triple-o-kiryu-sphere-plus-ivory-gold-bracelet',
  necklace:'earth-hiroshima-toho-bead-globe-chain-necklace',
  ring:'fortunal-ao-sogyoku-blue-ceramic-ring-silver-tone',
};
type Category = keyof typeof examples;
export const budget = 5000;
export function median(amounts: number[]) {
  if (!amounts.length) throw new Error('Cannot compare an empty price group');
  const sorted = [...amounts].sort((a,b)=>a-b);
  return (sorted[Math.floor((sorted.length-1)/2)]! + sorted[Math.floor(sorted.length/2)]!)/2;
}

export function comparison() {
  const ids = new Set<string>();
  const dates:string[] = [];
  let missing=0, otherUnit=0;
  const rows = (Object.keys(examples) as Category[]).map(type=>{
    const prices:number[]=[];
    let upTo3000=0, soldOutWithin=0;
    const selected = products.filter(p=>p.productType.includes(type));
    for (const p of selected) {
      if (ids.has(p.id)) throw new Error('Check duplicate comparison ID: '+p.id);
      ids.add(p.id);
      const price=marketPricesFor(p.id).japan;
      if (!price || price.amount<=0 || !price.checkedAt) { missing++; continue; }
      if (price.unit!=='one-item') { otherUnit++; continue; }
      dates.push(price.checkedAt);
      prices.push(price.amount);
      if(price.amount<=3000)upTo3000++;
      if(price.amount<=budget && p.availability==='out_of_stock')soldOutWithin++;
    }
    return {type, upTo3000, soldOutWithin, sample:prices.length, total:selected.length, within:prices.filter(n=>n<=budget).length,
      median:median(prices), exampleId:examples[type]};
  });
  dates.sort();
  return {rows,missing,otherUnit,all:products.length,selected:ids.size,sample:dates.length,
    upTo3000:rows.reduce((sum,r)=>sum+r.upTo3000,0),
    soldOutWithin:rows.reduce((sum,r)=>sum+r.soldOutWithin,0),
    within:rows.reduce((sum,r)=>sum+r.within,0),from:dates[0],to:dates.at(-1)};
}
