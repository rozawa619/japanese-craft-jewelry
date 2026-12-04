import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {chromium,devices,webkit} from '@playwright/test';

const readJson=async file=>JSON.parse(await readFile(file,'utf8'));
const regions={...await readJson('src/data/prefecture-regions-east.json'),...await readJson('src/data/prefecture-regions-west.json')};
const origin=new URL(process.env.CHECK_BASE_URL||'http://127.0.0.1:4328').origin;
const prefix='/'+(process.env.PUBLIC_BASE_PATH??'/japanese-craft-jewelry/').split('/').filter(Boolean).join('/')+'/';
const base=origin+(prefix==='//'?'/':prefix);
const reportPath=process.env.CHECK_PREFECTURE_MAP_REPORT_PATH||'artifacts/checks/prefecture-region-maps.json';
const output=dirname(reportPath);
const engine=process.env.CHECK_PREFECTURE_MAP_ENGINE||'chrome';
assert.ok(['chrome','webkit'].includes(engine));
const browser=await (engine==='webkit'?webkit.launch():chromium.launch({channel:'chrome'}));
const report={origin,engine,startedAt:new Date().toISOString(),checks:[],screenshots:[],failures:[]};
await mkdir(output,{recursive:true});
const directory=(page,id)=>page.locator('[data-prefecture-region-link="'+id+'"]');
const shape=(page,id)=>page.locator('[data-prefecture-map-shape="'+id+'"]');
const result=(page,id)=>page.locator('[data-prefecture-region-result="'+id+'"]');
const oshonai='oriori-benibana-crimson-silk-pierced-earrings';
const route=(locale,place,hash='')=>base+locale+'/places/'+place+'/'+hash;

async function check(name,run){
 try{report.checks.push({name,...await run()});}
 catch(error){report.failures.push({name,message:error.stack||String(error)});}
}

async function withPage(width,run,{javaScriptEnabled=true}={}){
 const touch=width<500;
 const profile=touch?devices['iPhone 15']:{};
 const context=await browser.newContext({...profile,viewport:{width,height:width>=1000?950:844},javaScriptEnabled,reducedMotion:'reduce'});
 const external=[],errors=[];
 await context.route('**/*',async request=>{
  const url=request.request().url();
  if(url.startsWith('data:')||new URL(url).origin===origin)await request.continue();
  else {external.push(url);await request.abort();}
 });
 try{
  const page=await context.newPage();
  page.setDefaultTimeout(9000);
  page.on('pageerror',error=>errors.push(error.message));
  const details=await run(page,touch);
  assert.deepEqual(external,[],'The prefecture map needs no external requests');
  assert.deepEqual(errors,[],'Unexpected browser errors');
  return details;
 }finally{await context.close();}
}

async function open(page,url){
 const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:20000});
 assert.equal(response?.status(),200,url);
}

async function verifyPage(page,locale,prefecture){
 await open(page,route(locale,prefecture));
 // A cold WebKit navigation can deliver the HTML before its stylesheets.
 await page.waitForFunction(()=>Array.from(document.querySelectorAll('link[rel~="stylesheet"]')).every(link=>link.sheet));
 const map=page.locator('[data-prefecture-map]');
 assert.equal(await map.getAttribute('data-prefecture-map'),prefecture);
 const expected=regions[prefecture].regions.map(region=>region.id);
 const links=await map.locator('[data-prefecture-region-link]').evaluateAll(rows=>rows.map(a=>({
  id:a.getAttribute('data-prefecture-region-link'),href:a.getAttribute('href'),height:a.getBoundingClientRect().height,
  count:Number(a.getAttribute('data-piece-count')),
 })));
 assert.deepEqual(links.map(link=>link.id),expected);
 for(const link of links){
  assert.equal(link.href,'#region-'+link.id);
  assert.ok(link.height>=44,prefecture+' / '+link.id+' touch height: '+link.height);
 }
 const shapes=await map.locator('[data-prefecture-map-shape]').evaluateAll(rows=>rows.map(a=>({
  id:a.getAttribute('data-prefecture-map-shape'),href:a.getAttribute('href'),paths:a.querySelectorAll('path').length,text:a.getAttribute('aria-label'),
 })));
 assert.deepEqual(shapes.map(row=>row.id),expected);
 assert.ok(shapes.every(row=>row.href==='#region-'+row.id&&row.paths>0&&row.text?.trim()));
 const overview=map.locator('[data-prefecture-map-overview]');
 const listed=links.filter(link=>link.count>0);
 assert.equal(await overview.locator('a[href="#prefecture-jewelry"]').count(),1);
 assert.match(await overview.innerText(),new RegExp(locale==='ja'?`${links.length}エリア中${listed.length}エリア`:`${listed.length} of ${links.length} areas`));
 for(const link of links.filter(link=>!link.count)){
  const alternatives=await result(page,link.id).locator('.listed-alternatives a').evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href')));
  assert.deepEqual(alternatives,listed.map(item=>item.href));
  assert.equal(await result(page,link.id).locator('a[href="#prefecture-jewelry"]').count(),1);
 }
 const countById=await map.locator('[data-prefecture-region-result]').evaluateAll(rows=>Object.fromEntries(rows.map(node=>[
  node.getAttribute('data-prefecture-region-result'),node.querySelectorAll('[data-prefecture-region-product]').length,
 ])));
 for(const link of links)assert.equal(link.count,countById[link.id],prefecture+' / '+link.id);
 assert.equal(await map.locator('iframe').count(),0);
 const viewport=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
 assert.ok(viewport.scroll<=viewport.width+1,prefecture+' overflow '+JSON.stringify(viewport));
 return {regions:expected.length,empty:links.filter(link=>!link.count).length,minimumLinkHeight:Math.min(...links.map(link=>link.height))};
}

async function expectRegion(page,id){
 await page.waitForURL(url=>url.hash==='#region-'+id);
 const panel=result(page,id);
 await panel.waitFor({state:'visible'});
 assert.equal(await page.locator('[data-prefecture-region-result]:visible').count(),1);
 const pos=await panel.evaluate(node=>node.getBoundingClientRect().top);
 assert.ok(pos>=-2&&pos<innerPanelThreshold,'Region should scroll into view: '+pos);
}

const innerPanelThreshold=550;
const touchOrClick=(locator,touch)=>touch?locator.tap():locator.click();

try{
 if(process.env.CHECK_PREFECTURE_MAP_SAMPLES_ONLY!=='1'){
  for(const locale of ['ja','en']){
   await withPage(390,async page=>{
    for(const prefecture of Object.keys(regions))await check(locale+' directory and geometry '+prefecture,()=>verifyPage(page,locale,prefecture));
   });
  }
 }
 for(const width of [320,390,1440]){
  for(const locale of ['ja','en']){
   await check(locale+' Yamagata '+width+' shape and directory selection',()=>withPage(width,async(page,touch)=>{
    await verifyPage(page,locale,'yamagata');
    assert.ok(Number(await directory(page,'shonai').getAttribute('data-piece-count'))>=1);
    const marker=shape(page,'shonai').locator('circle');
    await touchOrClick(marker,touch);
    await expectRegion(page,'shonai');
    const product=result(page,'shonai').locator('[data-prefecture-region-product="'+oshonai+'"]');
    assert.match(await product.innerText(),locale==='ja'?/作り手の所在地/:/Maker based here/);
    await touchOrClick(product,touch);
    await page.waitForURL(url=>url.pathname.endsWith('/'+locale+'/objects/'+oshonai+'/'));
    assert.ok(await page.locator('[data-product-page]').isVisible());
    await page.goBack({waitUntil:'domcontentloaded'});
    await expectRegion(page,'shonai');
    const unlisted=page.locator('[data-prefecture-region-link][data-piece-count="0"]').first();
    if(await unlisted.count()){
     const id=await unlisted.getAttribute('data-prefecture-region-link');
     await touchOrClick(unlisted,touch);
     await expectRegion(page,id);
     assert.equal(await result(page,id).locator('[data-prefecture-region-product]').count(),0);
     await touchOrClick(result(page,id).locator('a[href="#prefecture-jewelry"]'),touch);
     await page.waitForURL(url=>url.hash==='#prefecture-jewelry');
    }
    return {width,locale,touch};
   }));
  }
 }
 await check('Empty-area navigation with JavaScript disabled',()=>withPage(390,async page=>{
  await verifyPage(page,'ja','hokkaido');
  const empty=page.locator('[data-prefecture-region-link][data-piece-count="0"]').first();
  if(!await empty.count())return {skipped:'All Hokkaido areas now have listings'};
  const id=await empty.getAttribute('data-prefecture-region-link');
  await empty.tap();
  await expectRegion(page,id);
  const alternative=result(page,id).locator('.listed-alternatives a').first();
  const target=await alternative.getAttribute('href');
  await alternative.tap();
  await expectRegion(page,target.slice('#region-'.length));
  return {emptyArea:id,alternative:target};
 },{javaScriptEnabled:false}));
 await check('No JavaScript and direct fragment on Yamagata',()=>withPage(390,async page=>{
  await open(page,route('ja','yamagata','#region-shonai'));
  await expectRegion(page,'shonai');
  await directory(page,'okitama').focus();
  await page.keyboard.press('Enter');
  await expectRegion(page,'okitama');
  assert.match(await result(page,'okitama').locator('[data-prefecture-region-product="'+oshonai+'"]').innerText(),/訪問先/);
 },{javaScriptEnabled:false}));
 await check('Language switch preserves selected region',()=>withPage(390,async page=>{
  await open(page,route('ja','yamagata','#region-shonai'));
  await page.locator('.language-switch').first().tap();
  await page.waitForURL(url=>url.pathname.endsWith('/en/places/yamagata/'));
  await expectRegion(page,'shonai');
 }));
 await check('Kagoshima offshore inset links to its numbered region',()=>withPage(390,async page=>{
  await open(page,route('ja','kagoshima'));
  const inset=page.locator('[data-prefecture-inset-link="mishima-toshima"]');
  assert.equal(await inset.evaluate(node=>node.parentElement.getAttribute('href')),'#region-kagoshima-city-area');
  await inset.tap();
  await expectRegion(page,'kagoshima-city-area');
 }));
 for(const area of ['hakone','kamakura'])await check('Existing Kanagawa '+area+' destination still works',()=>withPage(390,async page=>{
  await open(page,route('ja','kanagawa','#area-'+area));
  const product=page.locator('[data-travel-area-group="'+area+'"] [data-travel-area-product]').first();
  await product.tap();
  await page.waitForURL(url=>url.pathname.includes('/ja/objects/'));
  assert.ok(await page.locator('[data-product-page]').isVisible());
 }));
 for(const [locale,prefecture,width] of [['ja','yamagata',390],['en','yamagata',1440],['en','tokyo',390],['ja','okinawa',390]]){
  await check(locale+' '+prefecture+' '+width+' map screenshot',()=>withPage(width,async page=>{
   await open(page,route(locale,prefecture));
   const screenshot=join(output,locale+'-'+prefecture+'-'+width+'.png');
   await page.locator('[data-prefecture-map]').screenshot({path:screenshot,animations:'disabled'});
   report.screenshots.push(screenshot);
  }));
 }
}finally{
 await browser.close();
 report.status=report.failures.length?'failed':'passed';
 report.completedAt=new Date().toISOString();
 await writeFile(reportPath,JSON.stringify(report,null,2)+'\n');
}
console.log({status:report.status,checks:report.checks.length,failures:report.failures.length,report:reportPath});
for(const failure of report.failures)console.error(failure.name+'\n'+failure.message);
if(report.failures.length)process.exitCode=1;
