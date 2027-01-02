// Run after either public profile is built. Never infer product fidelity from delivery.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {productImageCaption,productImageCaution,productImageFor,socialEditorialImage,visibleDetailFor} from '../src/lib/editorial-images.ts';
const read=path=>JSON.parse(fs.readFileSync(path,'utf8'));
const {blocked}=read('src/data/product-image-display.json');
const history=read('src/data/product-image-holds.json');
const styling=read('src/data/editorial-images.json');
const detail=read('src/data/product-detail-images.json');
const products=read('src/data/catalog.json').products.filter(p=>p.publishStatus==='published');
const hidden=new Set(Object.values(blocked).flat());
const standalone=new Set(hidden);
for(const p of products)for(const index of [styling,detail]){
 const path=index[p.id]?.path;
 if(path&&!blocked[p.id]?.includes(path))standalone.delete(path);
}
let pages=0,controlled=0;
for(const path of fs.readdirSync('dist',{recursive:true})){
 if(!path.endsWith('.html'))continue;
 pages++;
 const html=fs.readFileSync(join('dist',path),'utf8');
 assert.ok(!html.includes('image-review.png')&&!html.includes('Image under review')&&!html.includes('画像確認中'),path+' reintroduced the old placeholder');
 for(const s of html.match(/images\/[a-z0-9-]+\.webp/g)??[])assert.ok(!standalone.has(s),path+' still exposes '+s);
}
for(const p of products)for(const lang of ['ja','en']){
 const html=fs.readFileSync(join('dist',lang,'objects',p.slug,'index.html'),'utf8');
 const og=html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
 const image=productImageFor(p.id);
 const solo=visibleDetailFor(p.id);
 assert.ok(image,p.id+' missing a primary visual');
 if(process.env.PUBLIC_PUBLISH_MODE==='public'||og)assert.ok(og?.endsWith('/'+socialEditorialImage(image).path),p.id+' social image');
 assert.ok(solo&&image.path!==solo.path,p.id+' missing paired illustrations');
 for(const [role,visual] of [['editorial',image],['product-detail',solo]]){
  const figure=html.match(new RegExp('<figure[^>]*data-'+role+'-asset="'+visual.assetId+'"[^>]*>([\\s\\S]*?)</figure>'))?.[1];
  assert.ok(figure?.includes('/'+visual.path),p.id+' figure missing '+role);
  if(visual.presentation){
   const note=productImageCaution(visual,lang);
   assert.ok(note&&figure.includes('data-image-caution')&&figure.includes(note.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')),p.id+' missing '+role+' note '+lang);
   assert.ok(figure.includes(productImageCaption(visual,lang)),p.id+' missing illustration label');
  }
 }
 if(history[p.id]?.length||solo.presentation){
  controlled++;
  assert.ok(html.includes(productImageCaption(image,lang)),p.id+' picture disclosure');
  assert.ok(html.includes('data-product-details')&&html.includes('data-official-visual-url'),p.id+' official product link');
 }
 for(const file of new Set([image.path,solo?.path].filter(Boolean)))assert.ok(html.includes('/'+file),p.id+' missing '+file);
 for(const file of blocked[p.id]??[])assert.ok(!html.includes('/'+file),p.id+' still exposes '+file);
}
console.log({pages,controlled,hiddenPaths:hidden.size,entirelyHidden:standalone.size});
