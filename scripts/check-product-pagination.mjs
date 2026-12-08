import assert from 'node:assert/strict';
import {chromium,devices,webkit} from '@playwright/test';
import {readFileSync} from 'node:fs';
const catalog=JSON.parse(readFileSync('src/data/catalog.json','utf8'));
const published=catalog.products.filter(p=>p.publishStatus==='published');
const origin=process.env.CHECK_BASE_URL||'http://127.0.0.1:4328';
const base=process.env.PUBLIC_BASE_PATH||'/japanese-craft-jewelry/';
const engine=process.env.CHECK_PAGINATION_ENGINE||'chrome';
assert.ok(['chrome','webkit'].includes(engine));
const browser=await (engine==='webkit'?webkit.launch():chromium.launch({channel:'chrome',headless:true}));
const viewportFor=width=>({...width<500?devices['iPhone 15']:{},viewport:{width,height:844},reducedMotion:'reduce'});
const activate=(target,touch)=>touch?target.tap():target.click();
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
   assert.equal(await page.locator(list+' > [data-product-card]').count(),published.length);
   const initial=await ids(cards(page));
   await checkControlSizes(page.locator(top('object-results')));
   await checkControlSizes(page.locator(bottom('object-results')));
   assert.equal(await page.locator(top('object-results')+' [data-page-prev]').isDisabled(),true);
   assert.equal(await page.locator(bottom('object-results')+' [data-page-next]').isVisible(),true);
   await activate(page.locator(bottom('object-results')+' [data-page-next]'),width<500);
   assert.equal(new URL(page.url()).searchParams.get('page'),'2');
   assert.equal(await cards(page).count(),size);
   assert.equal((await ids(cards(page))).some(id=>initial.includes(id)),false);
   await page.goBack();await page.locator(list+'[data-current-page="1"]').waitFor();
   assert.deepEqual(await ids(cards(page)),initial);
   await page.goForward();await page.locator(list+'[data-current-page="2"]').waitFor();
   const last=Math.ceil(published.length/size);
   await page.locator(top('object-results')+' [data-page-jump]').selectOption(String(last));
   assert.equal(await cards(page).count(),published.length-(last-1)*size);
   assert.equal(await page.locator(top('object-results')+' [data-page-next]').isDisabled(),true);
   await page.reload();await page.locator(list+'[data-current-page="'+last+'"]').waitFor();
   assert.equal(await cards(page).count(),published.length-(last-1)*size);
   await page.locator('select[name="type"]').selectOption('pierced-earrings');
   const matched=published.filter(p=>p.productType.includes('pierced-earrings'));
   assert.equal(await page.locator(list).getAttribute('data-total-results'),String(matched.length));
   assert.equal(await page.locator(list).getAttribute('data-current-page'),'1');
   assert.equal(new URL(page.url()).searchParams.has('page'),false);
   assert.ok((await ids(cards(page))).every(id=>matched.some(p=>p.id===id)));
   await page.locator('#price-sort').selectOption('price-asc');
   const all=await page.locator(list+' > [data-product-card]').evaluateAll(nodes=>nodes.filter(n=>n.dataset.type.split(' ').includes('pierced-earrings')).map(n=>({id:n.dataset.productId,price:n.dataset.japanPrice===undefined?Infinity:Number(n.dataset.japanPrice)})));
   assert.deepEqual(await ids(cards(page)),all.slice(0,size).map(n=>n.id));
   assert.ok(all.every((n,i)=>i===0||n.price>=all[i-1].price));
   await page.locator(top('object-results')+' [data-page-next]').click();
   await page.locator('.language-switch').click();
   await page.locator(list+'[data-current-page="2"]').waitFor();
   assert.equal(new URL(page.url()).searchParams.get('type'),'pierced-earrings');
   assert.equal(new URL(page.url()).searchParams.get('sort'),'price-asc');
   assert.deepEqual(await ids(cards(page)),all.slice(size,2*size).map(n=>n.id));
   await page.locator('#object-filters button[type="reset"]').click();
   assert.equal(await cards(page).count(),size);
   assert.equal(await page.locator(list).getAttribute('data-total-results'),String(published.length));
   assert.equal(await page.locator('.comparison-fold').evaluate(n=>n.open),false);
   await activate(page.locator('.comparison-fold summary'),width<500);
   await checkControlSizes(page.locator(top('comparison-results')));
   assert.equal(await page.locator('#comparison-results > tr:visible').count(),size);
   await page.locator(top('comparison-results')+' [data-page-next]').click();
   assert.equal(new URL(page.url()).searchParams.get('compare-page'),'2');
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
     if(total>size){await page.locator(top(id)+' [data-page-next]').click();assert.equal(await grid.locator(':scope > [data-product-card]:visible').count(),Math.min(total-size,size));}
     checks.push({locale,kind:path,total});
    }
   }
  }finally{await page.close()}
  const context=await browser.newContext({javaScriptEnabled:false});const pageNoJs=await context.newPage();
  try{await pageNoJs.goto(route(locale));assert.equal(await cards(pageNoJs).count(),published.length);assert.equal(await pageNoJs.locator(top('object-results')).isVisible(),false);checks.push({locale,kind:'no-js',total:published.length})}finally{await context.close()}
 }
 console.log(JSON.stringify({engine,checks:checks.length,failures:0,details:checks},null,2));
}finally{await browser.close()}
