import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {productImageFor, registeredStylingFor, socialEditorialImage,productImageCaution} from '../src/lib/editorial-images.ts';
import notes from '../src/config/product-image-notes.json' with {type:'json'};
import styling from '../src/data/editorial-images.json' with {type:'json'};
import {productDetailImageFor, productThumbnailFor} from '../src/lib/product-detail-images.ts';
import holds from '../src/data/product-image-holds.json' with {type:'json'};
import detail from '../src/data/product-detail-images.json' with {type:'json'};
import display from '../src/data/product-image-display.json' with {type:'json'};

test('both illustrations are visible, with warnings bound to the specific product and role',()=>{
 const original=registeredStylingFor('maruyama-clip-c')!;
 assert.equal(original.path,registeredStylingFor('maruyama-pierced-c')!.path);
 assert.equal(productImageFor('maruyama-clip-c')?.path,original.path);
 assert.ok(productImageFor('maruyama-clip-c')?.caution);
 assert.equal(productImageFor('maruyama-pierced-c')?.caution,undefined);
 assert.equal(productImageFor('maruyama-pierced-c')?.path,original.path);
 assert.equal(productThumbnailFor('maruyama-clip-d').presentation,'detail-context');
 assert.match(productDetailImageFor('hamamatsuya-18k-pierced')!.caution!.ja,/18K/);
 assert.deepEqual(Object.keys(styling).sort(),Object.keys(detail).sort());
 for(const [id,source] of Object.entries(styling)){
  assert.equal(productImageFor(id)?.path,source.path,id);
  assert.equal(productDetailImageFor(id)?.path,detail[id as keyof typeof detail].path,id);
 }
 for(const [role,paths] of [['styling',display.stylingContext],['detail',display.detailContext]] as const){
  for(const [id,files] of Object.entries(paths)){
   const image=(role==='styling'?productImageFor(id):productDetailImageFor(id))!;
   assert.deepEqual(files,[image.path]);
   assert.equal(image.presentation,role+'-context');
   for(const lang of ['ja','en'] as const)assert.ok(productImageCaution(image,lang)?.trim());
   assert.equal(socialEditorialImage(image).presentation,'craft-reference');
  }
 }
 assert.equal(Object.values(notes).flatMap(Object.keys).length,45);
});

test('every hold corresponds to an independently compared major or critical reference with preserved bytes',()=>{
 const records=JSON.parse(readFileSync('docs/research/fidelity-099/decisions.json','utf8'));
 const lines=readFileSync('docs/research/fidelity-099/references.tsv','utf8').trim().split(/\r?\n/).slice(1);
 const seen=new Set<string>();
 const publishedExceptions=new Set<string>();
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
  if(held){
   assert.ok(verdict==='CRITICAL'||verdict==='MAJOR',key);
   assert.ok(expected.officialPhotos.length && expected[role].reason && expected.features,key);
   assert.equal(createHash('sha256').update(readFileSync('public/'+path)).digest('hex'),sha,key);
   const paths=role==='B'?display.stylingContext:display.detailContext;
   assert.ok((paths as Record<string,string[]>)[id]?.includes(path),key);
   const visible=role==='B'?productImageFor(id):productDetailImageFor(id);
   assert.equal(visible?.path,path,key);
   assert.equal(visible?.presentation,role==='B'?'styling-context':'detail-context');
   publishedExceptions.add(key);
  }
 }
 assert.equal(seen.size,1245);
 assert.equal(Object.values(holds).flat().length,44);
 assert.equal(publishedExceptions.size,44);
 assert.equal(records.products['hamamatsuya-clip'].B.publicationAction,'KEEP_PENDING_REPLACEMENT');
 assert.equal(records.products['hamamatsuya-clip'].C.publicationAction,'KEEP_PENDING_REPLACEMENT');
 assert.equal(records.candidates.length,81);
 assert.equal(new Set(records.candidates.map((item:{no:number})=>item.no)).size,81);
});
