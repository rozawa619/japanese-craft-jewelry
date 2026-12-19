import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {productImageFor, registeredStylingFor} from '../src/lib/editorial-images.ts';
import {productDetailImageFor, productThumbnailFor} from '../src/lib/product-detail-images.ts';
import holds from '../src/data/product-image-holds.json' with {type:'json'};
import detail from '../src/data/product-detail-images.json' with {type:'json'};

test('review is scoped by product and role, including shared styling originals',()=>{
 const original=registeredStylingFor('maruyama-clip-c')!;
 assert.equal(original.path,registeredStylingFor('maruyama-pierced-c')!.path);
 assert.equal(productImageFor('maruyama-clip-c')?.underReview,true);
 assert.equal(productImageFor('maruyama-pierced-c')?.path,original.path);
 assert.equal(productDetailImageFor('maruyama-clip-c')?.underReview,undefined);
 assert.equal(productThumbnailFor('maruyama-clip-d').underReview,true);
 assert.equal(productDetailImageFor('hamamatsuya-18k-pierced'),undefined);
});

test('every hold corresponds to an independently compared major or critical reference with preserved bytes',()=>{
 const records=JSON.parse(readFileSync('docs/research/fidelity-099/decisions.json','utf8'));
 const lines=readFileSync('docs/research/fidelity-099/references.tsv','utf8').trim().split(/\r?\n/).slice(1);
 const seen=new Set<string>();
 for(const line of lines){
  const [id,role,path,sha,stage,verdict]=line.split('\t');
  const key=id+'/'+role;
  assert(!seen.has(key),key);
  seen.add(key);
  const source=role==='B'?registeredStylingFor(id):detail[id as keyof typeof detail];
  assert.equal(source?.path,path,key);
  const expected=records.products[id];
  assert.equal(expected?.[role].verdict??'UNVERIFIED',verdict,key);
  if(!expected)assert.equal(stage,'NOT_REVIEWED',key);
  const action=expected?.[role].publicationAction;
  const held=action==='REVIEW_HOLD_PUBLISHED';
  if(expected && (verdict==='CRITICAL'||verdict==='MAJOR')){
   assert.ok(held||action==='KEEP_PENDING_REPLACEMENT',key);
  }
  const current=role==='B'?productImageFor(id):productDetailImageFor(id);
  assert.equal(!!current?.underReview,held,key);
  assert.equal(current?.path,held?'image-review.png':path,key);
  if(held){
   assert.ok(verdict==='CRITICAL'||verdict==='MAJOR',key);
   assert.ok(expected.officialPhotos.length && expected[role].reason && expected.features,key);
   assert.equal(createHash('sha256').update(readFileSync('public/'+path)).digest('hex'),sha,key);
  }
 }
 assert.equal(seen.size,1245);
 assert.equal(Object.values(holds).flat().length,44);
 assert.equal(records.products['hamamatsuya-clip'].B.publicationAction,'KEEP_PENDING_REPLACEMENT');
 assert.equal(records.products['hamamatsuya-clip'].C.publicationAction,'KEEP_PENDING_REPLACEMENT');
 assert.equal(records.candidates.length,81);
 assert.equal(new Set(records.candidates.map((item:{no:number})=>item.no)).size,81);
});
