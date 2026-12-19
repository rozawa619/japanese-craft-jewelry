// Run after either public profile is built. Never infer product fidelity from delivery.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
const read=path=>JSON.parse(fs.readFileSync(path,'utf8'));
const holds=read('src/data/product-image-holds.json');
const styling=read('src/data/editorial-images.json');
const detail=read('src/data/product-detail-images.json');
const products=read('src/data/catalog.json').products.filter(p=>p.publishStatus==='published');
const hidden=new Set(Object.values(holds).flat());
const standalone=new Set(hidden);
for(const p of products)for(const index of [styling,detail]){
 const path=index[p.id]?.path;
 if(path&&!holds[p.id]?.includes(path))standalone.delete(path);
}
let pages=0,controlled=0;
for(const path of fs.readdirSync('dist',{recursive:true})){
 if(!path.endsWith('.html'))continue;
 pages++;
 const html=fs.readFileSync(join('dist',path),'utf8');
 for(const s of html.match(/images\/[a-z0-9-]+\.webp/g)??[])assert.ok(!standalone.has(s),path+' still exposes '+s);
}
for(const p of products)for(const lang of ['ja','en']){
 const html=fs.readFileSync(join('dist',lang,'objects',p.slug,'index.html'),'utf8');
 const og=html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
 const held=holds[p.id]??[];
 const B=styling[p.id].path;
 if(process.env.PUBLIC_PUBLISH_MODE==='public'||og)assert.ok(og?.endsWith('/'+(held.includes(B)?'image-review.png':B)),p.id+' social image');
 if(held.length){
  controlled++;
  assert.ok(html.includes(lang==='ja'?'画像確認中':'Image under review'),p.id);
  assert.ok(html.includes('data-product-details')&&html.includes('https://'),p.id);
 }
 for(const file of [B,detail[p.id]?.path].filter(Boolean)){
  if(!held.includes(file))assert.ok(html.includes('/'+file),p.id+' missing '+file);
  else assert.ok(!html.includes('/'+file),p.id+' still exposes '+file);
 }
}
console.log({pages,controlled,hiddenPaths:hidden.size,entirelyHidden:standalone.size});
