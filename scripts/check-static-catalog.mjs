import './lib/site-data-ready.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {additionalCatalogPages,catalogPagePath} from '../src/lib/catalog-pages.ts';
import {pageWindow} from '../src/lib/list-pagination.ts';

const dist=process.env.CHECK_DIST_DIR||'dist';
const base=process.env.PUBLIC_BASE_PATH||'/';
const origin=process.env.PUBLIC_SITE_URL==='https://rozawa619.github.io'?'https://soracraftjewelry.com':process.env.PUBLIC_SITE_URL;
const catalog=JSON.parse(readFileSync('src/data/catalog.json','utf8'));
const published=catalog.products.filter(product=>product.publishStatus==='published');
const japanese=JSON.parse(readFileSync('src/data/translations/ja.json','utf8'));
const sitemap=readFileSync(join(dist,'sitemap.xml'),'utf8');
const pages=[1,...additionalCatalogPages(published.length)];
for(const locale of ['ja','en']){
 const seen=new Set();
 for(const page of pages){
  const route=locale+'/'+catalogPagePath(page);
  const html=readFileSync(join(dist,route,'index.html'),'utf8');
  const {start,end}=pageWindow(published.length,page);
  const expected=published.slice(start,end);
  const ids=[...html.matchAll(/<article[^>]+data-product-id="([^"]+)"/g)].map(match=>match[1]);
  assert.deepEqual(ids,expected.map(product=>product.id),route);
  for(const id of ids){assert.ok(!seen.has(id),route+' repeats '+id);seen.add(id);}
  if(page<pages.length)assert.ok(html.includes('rel="next" href="'+base+locale+'/'+catalogPagePath(page+1)+'#all-jewelry"'),route);
  if(page>1)assert.ok(html.includes('rel="prev" href="'+base+locale+'/'+catalogPagePath(page-1)+'#all-jewelry"'),route);
  if(process.env.PUBLIC_PUBLISH_MODE==='public'){
   const canonical=new URL(route,origin).href;
   assert.ok(sitemap.includes('<loc>'+canonical+'</loc>'),route);
   assert.ok(html.includes('rel="canonical" href="'+canonical+'"'),route);
   const schema=[...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map(match=>JSON.parse(match[1])).find(item=>item['@type']==='ItemList');
   assert.equal(schema?.numberOfItems,ids.length,route);
   assert.deepEqual(schema.itemListElement,expected.map((product,index)=>({'@type':'ListItem',position:index+1,
    name:locale==='ja'?japanese.products[product.id].title:product.title,
    url:new URL(locale+'/objects/'+product.slug+'/',origin).href,
   })),route);
  }
  const chunk=readFileSync(join(dist,locale,'objects/cards/'+page+'.js'),'utf8');
  const cardHtml=JSON.parse(chunk.slice('export default '.length).trimEnd().slice(0,-1));
  assert.deepEqual([...cardHtml.matchAll(/<article[^>]+data-product-id="([^"]+)"/g)].map(match=>match[1]),ids,route);
 }
 assert.equal(seen.size,published.length);
}
console.log('PASS',pages.length*2,'static catalog routes, localized product sets, page links, and matching card modules');
