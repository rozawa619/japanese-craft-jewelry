import './lib/site-data-ready.mjs';
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {dirname} from 'node:path';
import {chromium,devices,webkit} from '@playwright/test';
const [appOrigin,reportPath,engine='webkit',researchPath='docs/research/catalog-expansion-2026-12-08.json']=process.argv.slice(2);
assert.ok(appOrigin && reportPath && ['chrome','webkit'].includes(engine), 'Usage: node scripts/check-catalog-expansion-mobile.mjs <site-origin> <report.json> [chrome|webkit] [research.json]');
const origin=new URL(appOrigin).origin;
const base=origin+'/japanese-craft-jewelry/';
const json=async path=>JSON.parse(await readFile(path,'utf8'));
const catalog=await json('src/data/catalog.json');
const purchase=await json('src/data/purchase-evidence.json');
const visits=await json('src/data/visits.json');
const published=(await json(researchPath)).products.filter(row=>row.status==='published');
const style=await json('src/data/editorial-images.json');
const solo=await json('src/data/product-detail-images.json');
const browser=await (engine==='webkit'?webkit.launch():chromium.launch({channel:'chrome'}));
const shard=(process.env.CHECK_PRODUCT_SHARD||'0/1').split('/').map(Number);
const targets=published.filter((_,i)=>i%shard[1]===shard[0]);
assert.ok(targets.length&&shard.length===2);
const checks=[],failures=[];
const normalize=value=>String(value??'').replace(/\s+/g,' ').trim();
async function open(page,url){
 const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:25000});
 assert.equal(response?.status(),200,url);
 await page.waitForFunction(()=>[...document.querySelectorAll('link[rel~=stylesheet]')].every(link=>link.sheet));
}
async function assertExternal(anchor,url){
 assert.equal(await anchor.count(),1,url);
 assert.equal(new URL(await anchor.getAttribute('href')).href,new URL(url).href);
 assert.equal(await anchor.getAttribute('target'),'_blank');
 assert.match(await anchor.getAttribute('rel')??'',/\bnoopener\b/);
}
try{
 for(const row of targets)for(const locale of ['ja','en']){
  const id=row.id,p=catalog.products.find(x=>x.id===id),key=locale+'/'+id;
  const evidence=purchase.products.find(x=>x.productId===id);
  const visit=visits.products.find(x=>x.productId===id);
  const orderLink=catalog.links.find(x=>x.id===evidence.linkId);
  assert.equal(p.publishStatus,'published');
  assert.equal(evidence.kind,'online-order');
  const ctx=await browser.newContext({...devices['iPhone 15'],viewport:{width:390,height:844},reducedMotion:'reduce'});
  const external=[],errors=[];
  await ctx.route('**/*',route=>{
   const url=route.request().url();
   if(url.startsWith('data:')||new URL(url).origin===origin)return route.continue();
   external.push(url);return route.abort();
  });
  try{
   const page=await ctx.newPage();
   page.on('pageerror',error=>errors.push(error.message));
   page.setDefaultTimeout(10000);
   await open(page,base+locale+'/places/'+row.prefectureId+'/');
   const target=base+locale+'/objects/'+id+'/';
   if(row.area){
    const directory=page.locator('[data-prefecture-region-link="'+row.area+'"]');
    const marker=page.locator('[data-prefecture-map-shape="'+row.area+'"] circle');
    const panel=page.locator('[data-prefecture-region-result="'+row.area+'"]');
    assert.equal(await directory.getAttribute('data-piece-count'),'1');
    await (locale==='ja'?marker:directory).tap();
    await page.waitForURL(url=>url.hash==='#region-'+row.area);
    assert.equal(await page.locator('[data-prefecture-region-result]:visible').count(),1);
    const item=panel.locator('[data-prefecture-region-product]');
    assert.equal(await item.count(),1);
    assert.equal(await item.getAttribute('data-prefecture-region-product'),id);
    await item.tap();
   }else{
    const cards=page.locator('[data-product-id="'+id+'"] a[href="'+new URL(target).pathname+'"]');
    assert.ok(await cards.count(),key+' missing prefecture link');
    const visible=cards.filter({visible:true});
    if(await visible.count()===0){
     const card=cards.first().locator('xpath=ancestor::*[@data-paginated-list][1]');
     const list=await card.getAttribute('id');
     const pageSelect=page.locator('[data-pager-target="'+list+'"][data-pager-position="top"] select');
     const index=await cards.first().evaluate(node=>Array.from(node.closest('[data-paginated-list]').querySelectorAll(':scope > [data-product-card]')).indexOf(node.closest('[data-product-card]')));
     assert.ok(index>=0);
     await pageSelect.selectOption(String(1+Math.floor(index/8)));
    }
    await visible.first().tap();
   }
   await page.waitForURL(target,{waitUntil:'domcontentloaded'});
   const info=page.locator('[data-product-page]');
   await info.waitFor({state:'visible'});
   assert.equal(await page.locator('html').getAttribute('lang'),locale);
   const primary=info.locator('[data-product-primary-cta] a[data-market-link-id="'+evidence.linkId+'"]');
   await assertExternal(primary,orderLink.officialProductUrl);
   assert.equal(await primary.getAttribute('data-sponsored'),'false');
   const market=info.locator('[data-market-section="japan"]');
   assert.equal(Number(await market.locator('[data-product-price]').getAttribute('data-price-amount')),p.priceAmount);
   assert.equal(normalize(await market.locator('[data-purchase-selection] .selected-label').textContent()),normalize(evidence.listingSelection.label[locale]));
   assert.equal(await market.locator('[data-purchase-evidence]').getAttribute('data-purchase-checked-at'),evidence.checkedAt);
   const guide=page.locator('[data-visit-guide]');
   await assertExternal(guide.locator('[data-official-product-url="'+evidence.linkId+'"]'),orderLink.officialProductUrl);
   const shown=await guide.locator('[data-store-id]').evaluateAll(list=>list.map(e=>e.getAttribute('data-store-id')).sort());
   assert.deepEqual(shown,[...visit.storeIds].sort());
   if(!shown.length)assert.equal(normalize(await guide.locator('[data-store-fallback]').textContent()),normalize(visit.fallback[locale]));
   for(const id of shown){
    const shop=visits.stores.find(x=>x.id===id);
    const card=guide.locator('[data-store-id="'+id+'"]');
    await assertExternal(card.locator('[data-store-official-url]'),shop.officialStoreUrl);
    const map=new URL(await card.locator('[data-map-action="directions"]').getAttribute('href'));
    assert.equal(map.origin,'https://www.google.com');
    assert.equal(map.searchParams.get('destination'),shop.mapQuery.trim());
   }
   for(const [kind,registry] of [['editorial',style[id]],['product-detail',solo[id]]]){
    const figure=info.locator('figure[data-'+kind+'-asset="'+registry.assetId+'"]').first();
    await figure.scrollIntoViewIfNeeded();
    const img=figure.locator('img');
    // WebKit can start a lazy image on the next frame after the scroll.
    const image = await img.elementHandle();
    await page.waitForFunction(image => image.complete && image.naturalWidth > 0, image);
    assert.equal(new URL(await img.evaluate(image => image.currentSrc)).pathname,
      new URL(registry.path, base).pathname);
    assert.equal(await img.getAttribute('alt'),registry.alt[locale]);
    assert.match(await figure.locator('figcaption').textContent(),/AI/);
    const dimensions=await img.evaluate(image=>[image.naturalWidth,image.naturalHeight]);
    assert.deepEqual(dimensions,[registry.width,registry.height]);
   }
   const sources=page.locator('[data-source-disclosure]').first();
   assert.equal(await sources.getAttribute('open'),null);
   await sources.locator('summary').first().tap();
   assert.notEqual(await sources.getAttribute('open'),null);
   assert.equal(await page.locator('iframe[src*="google.com/maps"]').count(),0);
   assert.deepEqual(external,[]);
   assert.deepEqual(errors,[]);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   checks.push({key,page:target,id,stores:shown.length,price:p.priceAmount,...(row.area?{area:row.area,startedFrom:locale==='ja'?'map marker':'area directory'}:{})});
   console.log('PASS '+key);
  }catch(error){
   failures.push({key,message:String(error)});
   console.error('FAIL '+key+' '+error);
  }finally{await ctx.close();}
 }
}finally{await browser.close();}
await mkdir(dirname(reportPath), {recursive:true});
await writeFile(reportPath,JSON.stringify({engine,origin,checks,failures},null,2)+'\n');
console.log({checks:checks.length,failures:failures.length});
if(failures.length)process.exitCode=1;
