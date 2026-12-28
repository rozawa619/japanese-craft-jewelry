import './lib/site-data-ready.mjs';
import assert from 'node:assert/strict';
import {chromium,devices,webkit} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {marketPricesFor} from '../src/lib/market-prices.ts';
import {compareJapanPrices} from '../src/lib/shopping-filters.ts';
import {orderSelection} from '../src/config/selection.ts';
const catalog=JSON.parse(readFileSync('src/data/catalog.json','utf8'));
const published=catalog.products.filter(p=>p.publishStatus==='published');
const origin=process.env.CHECK_BASE_URL||'http://127.0.0.1:4328';
const base=process.env.PUBLIC_BASE_PATH||'/japanese-craft-jewelry/';
const engine=process.env.CHECK_PAGINATION_ENGINE||'chrome';
assert.ok(['chrome','webkit'].includes(engine));
const chromeOptions=process.env.GITHUB_ACTIONS==='true'?{channel:'chrome'}:{};
const browser=await (engine==='webkit'?webkit.launch():chromium.launch(chromeOptions));
const viewportFor=width=>({...width<500?devices['iPhone 15']:{},viewport:{width,height:844},reducedMotion:'reduce'});
async function activate(target,touch=false,clickOptions){
 await target.scrollIntoViewIfNeeded();
 // WebKit can still be applying the scroll when the automation sends pointerdown.
 // Require the real control to occupy the pointer position for consecutive frames.
 await target.evaluate(async element=>{
  let previous='',stableFrames=0;
  const limit=performance.now()+5000;
  while(performance.now()<limit){
   await new Promise(requestAnimationFrame);
   const {x,y,width,height}=element.getBoundingClientRect();
   const position=[x,y,width,height].join(',');
   const hit=document.elementFromPoint(x+width/2,y+height/2);
   stableFrames=position===previous&&element.contains(hit)?stableFrames+1:0;
   if(stableFrames===2)return;
   previous=position;
  }
  throw new Error('The pagination or language control did not settle in the viewport');
 });
 await (touch?target.tap():target.click(clickOptions));
}
async function checkControlSizes(pager){
 const sizes=await pager.locator('button, select').evaluateAll(nodes=>nodes.map(node=>({
  type:node.localName,height:node.getBoundingClientRect().height,width:node.getBoundingClientRect().width,font:parseFloat(getComputedStyle(node).fontSize)
 })));
 assert.ok(sizes.length>0);
 for(const item of sizes){
  assert.ok(item.height>=44&&item.width>=44,JSON.stringify(item));
  if(item.type==='select')assert.ok(item.font>=16,JSON.stringify(item));
 }
}
const size=8;
const checks=[];
const list='#object-results';
const cards=page=>page.locator(list+' > [data-product-card]:visible');
const ids=locator=>locator.evaluateAll(nodes=>nodes.map(n=>n.dataset.productId));
const top=target=>`[data-pager-target="${target}"][data-pager-position="top"]`;
const bottom=target=>`[data-pager-target="${target}"][data-pager-position="bottom"]`;
const route=(locale,path='objects/')=>new URL(base+locale+'/'+path,origin).href;
try{
 for(const locale of ['ja','en'])for(const width of [320,390,1440]){
  const page=await browser.newPage(viewportFor(width));
  try{
   await page.goto(route(locale,'objects/#all-jewelry'));
   await page.locator(list+'[data-current-page="1"]').waitFor();
   assert.equal(await cards(page).count(),size);
   assert.equal(await page.locator(list+' > [data-product-card]').count(),size);
   const initial=await ids(cards(page));
   const nativeTop=page.locator('[data-static-catalog-pages=top]');
   assert.equal(await nativeTop.locator('a[rel=prev]').count(),0);
   await activate(nativeTop.locator('a[rel=next]'),width<500);
   await page.waitForURL(route(locale,'objects/page/2/#all-jewelry'));
   assert.equal(await cards(page).count(),size);
   assert.ok((await ids(cards(page))).every(id=>!initial.includes(id)));
   await page.goBack();await page.locator(list+'[data-current-page="1"]').waitFor();
   assert.deepEqual(await ids(cards(page)),initial);
   await page.goForward();await page.locator(list+'[data-current-page="2"]').waitFor();
   const last=Math.ceil(published.length/size);
   await activate(nativeTop.locator('a').filter({hasText:new RegExp('^'+last+'$')}),width<500);
   await page.waitForURL(route(locale,'objects/page/'+last+'/#all-jewelry'));
   assert.equal(await cards(page).count(),published.length-(last-1)*size);
   assert.equal(await nativeTop.locator('a[rel=next]').count(),0);
   await page.reload();await page.locator(list+'[data-current-page="'+last+'"]').waitFor();
   await page.locator('select[name="type"]').selectOption('pierced-earrings');
   await page.locator('[data-static-catalog-pages=top]').waitFor({state:'hidden'});
   const matched=published.filter(p=>p.productType.includes('pierced-earrings'));
   assert.equal(await page.locator(list).getAttribute('data-total-results'),String(matched.length));
   assert.equal(await page.locator(list).getAttribute('data-current-page'),'1');
   assert.equal(new URL(page.url()).searchParams.has('page'),false);
   assert.ok((await ids(cards(page))).every(id=>matched.some(p=>p.id===id)));
   await page.locator('#price-sort').selectOption('price-asc');
   await page.waitForFunction(()=>new URL(location.href).searchParams.get('sort')==='price-asc');
   const all=orderSelection(published).map((product,order)=>({id:product.id,order,
    amount:marketPricesFor(product.id).japan?.amount??null,type:product.productType
   })).filter(row=>row.type.includes('pierced-earrings')).sort((a,b)=>compareJapanPrices(a,b,'price-asc'));
   assert.deepEqual(await ids(cards(page)),all.slice(0,size).map(n=>n.id));
   const language=page.locator('.language-switch');
   const otherLocale=locale==='ja'?'en':'ja';
   const translatedUrl=()=>route(otherLocale,'objects/'+new URL(page.url()).search+'#all-jewelry');
   if(width===1440){
    await activate(language,false,{button:'right'});
    assert.equal(await language.evaluate(link=>link.href),translatedUrl(),'Language link preserves the current search and anchor when copied');
   }
   await activate(page.locator(top('object-results')+' [data-page-next]'),width<500);
   if(width===1440&&engine==='chrome'){
    const [newTab]=await Promise.all([page.context().waitForEvent('page'),activate(language,false,{button:'middle'})]);
    try{
     await newTab.waitForURL(translatedUrl());
     await newTab.locator(list+'[data-current-page="2"]').waitFor();
     assert.deepEqual(await ids(cards(newTab)),all.slice(size,2*size).map(n=>n.id));
    }finally{await newTab.close()}
   }
   await activate(language,width<500);
   await page.locator(list+'[data-current-page="2"]').waitFor();
   assert.equal(new URL(page.url()).searchParams.get('type'),'pierced-earrings');
   assert.equal(new URL(page.url()).searchParams.get('sort'),'price-asc');
   assert.deepEqual(await ids(cards(page)),all.slice(size,2*size).map(n=>n.id));
   await activate(page.locator('#object-filters button[type="reset"]'),width<500);
   await page.locator('[data-static-catalog-pages=top]').waitFor({state:'visible'});
   assert.equal(await cards(page).count(),size);
   assert.equal(await page.locator(list).getAttribute('data-total-results'),String(published.length));
   assert.equal(await page.locator('.comparison-fold').evaluate(n=>n.open),false);
   await activate(page.locator('.comparison-fold summary'),width<500);
   await checkControlSizes(page.locator(top('comparison-results')));
   assert.equal(await page.locator('#comparison-results > tr:visible').count(),size);
   await activate(page.locator(top('comparison-results')+' [data-page-next]'),width<500);
   await page.waitForURL(url=>url.searchParams.get('compare-page')==='2');
   assert.equal(await cards(page).count(),size);
   const dims=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
   assert.ok(dims.scroll<=dims.width+1,JSON.stringify(dims));
   checks.push({locale,width,kind:'catalog',total:published.length});
  }finally{await page.close()}
 }
 for(const locale of ['ja','en']){
  const page=await browser.newPage(viewportFor(390));
  try{
   for(const path of ['materials/glass/','places/tokyo/','crafts/hakone-yosegi/','makers/hamamatsuya/']){
    const response=await page.goto(route(locale,path));assert.equal(response.status(),200,path);
    const grids=await page.locator('[data-paginated-list]').all();
    assert.ok(grids.length,path);
    for(const grid of grids){
     await grid.waitFor();
     const id=await grid.getAttribute('id'),total=await grid.locator(':scope > [data-product-card]').count();
     assert.equal(await grid.locator(':scope > [data-product-card]:visible').count(),Math.min(total,size));
     if(total>size){await activate(page.locator(top(id)+' [data-page-next]'),true);assert.equal(await grid.locator(':scope > [data-product-card]:visible').count(),Math.min(total-size,size));}
     checks.push({locale,kind:path,total});
    }
   }
  }finally{await page.close()}
  const context=await browser.newContext({javaScriptEnabled:false});const pageNoJs=await context.newPage();
  try{await pageNoJs.goto(route(locale));assert.equal(await cards(pageNoJs).count(),size);await pageNoJs.locator('[data-static-catalog-pages=top] a[rel=next]').click();await pageNoJs.waitForURL(route(locale,'objects/page/2/#all-jewelry'));assert.equal(await cards(pageNoJs).count(),size);checks.push({locale,kind:'no-js',total:published.length})}finally{await context.close()}
 }
 console.log(JSON.stringify({engine,checks:checks.length,failures:0,details:checks},null,2));
}finally{await browser.close()}
