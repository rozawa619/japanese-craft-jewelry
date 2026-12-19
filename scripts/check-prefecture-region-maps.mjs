import './lib/site-data-ready.mjs';
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {chromium,devices,webkit} from '@playwright/test';

const readJson=async file=>JSON.parse(await readFile(file,'utf8'));
const regions={...await readJson('src/data/prefecture-regions-east.json'),...await readJson('src/data/prefecture-regions-west.json')};
const catalog=(await readJson('src/data/catalog.json')).products.filter(product=>product.publishStatus==='published');
const expansion=(await readJson('docs/research/empty-area-jewelry-2026-12-09.json')).products;
const holds=await readJson('src/data/product-image-holds.json');
const images=await readJson('src/data/editorial-images.json');
const locations=await readJson('src/data/prefecture-map-locations.json');
const storesByProduct=new Map((await readJson('src/data/visits.json')).products.map(visit=>[visit.productId,visit.storeIds]));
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
 for(const [index,row] of shapes.entries()){
  assert.ok(row.href==='#region-'+row.id&&row.paths>0,prefecture+' / '+row.id);
  assert.ok(row.text?.startsWith((index+1)+'. '),'The accessible map name includes its visible number: '+prefecture+' / '+row.id);
 }
 const overview=map.locator('[data-prefecture-map-overview]');
 const listed=links.filter(link=>link.count>0);
 assert.equal(await overview.locator('a[href="#prefecture-jewelry"]').count(),1);
 assert.match(await overview.innerText(),new RegExp(locale==='ja'?`${links.length}エリア中${listed.length}エリア`:`${listed.length} of ${links.length} areas`));
 for(const link of links.filter(link=>!link.count)){
  const alternatives=await result(page,link.id).locator('.listed-alternatives a').evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href')));
  assert.deepEqual(alternatives,listed.map(item=>item.href));
  assert.equal(await result(page,link.id).locator('a[href="#prefecture-jewelry"]').count(),1);
 }
 const piecesByArea=await map.locator('[data-prefecture-region-result]').evaluateAll(rows=>Object.fromEntries(rows.map(node=>[
  node.getAttribute('data-prefecture-region-result'),Array.from(node.querySelectorAll('[data-prefecture-region-product]'),link=>link.dataset.prefectureRegionProduct),
 ])));
 const [locals,retailers]=await Promise.all(['regional','retailer'].map(id=>page.locator('#'+id+'-jewelry-grid [data-product-id]').evaluateAll(cards=>cards.map(card=>card.dataset.productId))));
 const localIds=new Set(locals);
 const all=[...locals,...retailers];
 assert.deepEqual([...locals].sort(),catalog.filter(product=>product.prefectureIds.includes(prefecture)).map(product=>product.id).sort(),prefecture+' local product grid');
 assert.equal(new Set(all).size,all.length,prefecture+' duplicate prefecture listing');
 const productById=new Map(catalog.filter(product=>all.includes(product.id)).map(product=>[product.id,product]));
 const mapped=new Set();
 for(const [index,link] of links.entries()){
  const codes=regions[prefecture].regions[index].municipalityCodes;
  const expectedPieces=all.filter(id=>{
   const maker=localIds.has(id)&&codes.includes(locations.makers[productById.get(id).makerId]);
   const shop=(storesByProduct.get(id)||[]).some(store=>codes.includes(locations.stores[store]));
   return maker||shop;
  });
  const actual=piecesByArea[link.id];
  assert.deepEqual(actual,expectedPieces,prefecture+' / '+link.id);
  assert.equal(link.count,actual.length,prefecture+' / '+link.id);
  for(const id of actual)mapped.add(id);
 }
 for(const [field,expectedCount] of Object.entries({total:all.length,mapped:mapped.size,unmapped:all.length-mapped.size})){
  const counter=overview.locator('[data-prefecture-'+field+']');
  assert.equal(Number(await counter.getAttribute('data-prefecture-'+field)),expectedCount);
  assert.match(await counter.innerText(),new RegExp('^'+expectedCount+(locale==='ja'?'点$':' pieces?$')));
 }
 assert.equal(await page.locator('[data-prefecture-wide-results]').isVisible(),true);
 assert.equal(await page.locator('[data-prefecture-region-result]:visible').count(),0);
 assert.equal(await verifyFrames(page),all.length);
 assert.equal(await map.locator('iframe').count(),0);
 const viewport=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
 assert.ok(viewport.scroll<=viewport.width+1,prefecture+' overflow '+JSON.stringify(viewport));
 return {regions:expected.length,empty:links.filter(link=>!link.count).length,total:all.length,mapped:mapped.size,unmapped:all.length-mapped.size,minimumLinkHeight:Math.min(...links.map(link=>link.height))};
}

async function verifyFrames(page){
 const frames=await page.locator('[data-prefecture-wide-results] [data-product-card]').evaluateAll(cards=>cards.map(card=>{
  const img=card.querySelector('[data-uniform-frame] img');
  if(!img)return {id:card.dataset.productId};
  const {width,height}=img.getBoundingClientRect();
  const {aspectRatio,objectFit}=getComputedStyle(img);
  return {id:card.dataset.productId,width,height,aspectRatio,objectFit};
 }));
 assert.ok(frames.length>0);
 assert.ok(frames.some(frame=>frame.width>0));
 for(const frame of frames){
  assert.equal(frame.aspectRatio,'3 / 2',frame.id);
  assert.equal(frame.objectFit,'contain',frame.id);
  if(frame.width)assert.ok(Math.abs(frame.width/1.5-frame.height)<=1,JSON.stringify(frame));
 }
 return frames.length;
}

async function expectRegion(page,id,{checkScroll=true}={}){
 // Fragment navigation can complete while unrelated images are still loading.
 await page.waitForFunction(hash=>location.hash===hash,'#region-'+id,{timeout:9000});
 const panel=result(page,id);
 await panel.waitFor({state:'visible'});
 assert.equal(await page.locator('[data-prefecture-region-result]:visible').count(),1);
 assert.equal(await page.locator('[data-prefecture-wide-results]').isVisible(),false);
 assert.equal(await page.locator('[data-prefecture-wide-results] [data-product-id]:visible').count(),0);
 assert.equal(await panel.locator('[data-prefecture-region-product]:visible').count(),Number(await directory(page,id).getAttribute('data-piece-count')));
 if(checkScroll){
  const pos=await panel.evaluate(node=>node.getBoundingClientRect().top);
  assert.ok(pos>=-2&&pos<innerPanelThreshold,'Region should scroll into view: '+pos);
 }
}

const innerPanelThreshold=550;
const touchOrClick=(locator,touch)=>touch?locator.tap():locator.click();

async function verifyEveryArea(page){
 const states=await page.locator('[data-prefecture-region-link]').evaluateAll(async links=>{
  const rows=[];
  for(const link of links){
   link.click();
   await new Promise(resolve=>requestAnimationFrame(resolve));
   const panels=Array.from(document.querySelectorAll('[data-prefecture-region-result]')).filter(panel=>panel.getClientRects().length);
   const products=panels.flatMap(panel=>Array.from(panel.querySelectorAll('[data-prefecture-region-product]')));
   const thumbnails=products.map(product=>{
    const image=product.querySelector('[data-type-choice-image]');
    const {width,height}=image.getBoundingClientRect();
    return {id:product.dataset.prefectureRegionProduct,kind:product.dataset.areaImageKind,
     src:image.getAttribute('src'),caption:image.closest('figure').querySelector('figcaption').textContent.trim(),lang:document.documentElement.lang,
     asset:image.closest('[data-type-choice-asset]').dataset.typeChoiceAsset,width,height};
   });
   rows.push({
    expected:link.dataset.prefectureRegionLink,expectedCount:Number(link.dataset.pieceCount),
    actual:panels.map(panel=>panel.dataset.prefectureRegionResult),
    count:products.filter(product=>product.getClientRects().length).length,
    thumbnails,
    fullVisible:Boolean(document.querySelector('[data-prefecture-wide-results]').getClientRects().length),
   });
  }
  return rows;
 });
 for(const state of states){
  assert.deepEqual(state.actual,[state.expected]);
  assert.equal(state.count,state.expectedCount,state.expected);
  for(const photo of state.thumbnails){
   assert.ok(photo.width>=80&&Math.abs(photo.width-photo.height)<=1,state.expected+' thumbnail size for '+photo.id);
   if(images[photo.id]){
    assert.equal(photo.kind,'styling',state.expected+' should show the wearing image for '+photo.id);
    const original=images[photo.id];
    const held=holds[photo.id]?.includes(original.path);
    assert.equal(photo.asset,held?'sora-review':original.assetId);
    assert.equal(new URL(photo.src,base).href,new URL(held?'image-review.png':original.path,base).href);
    if(held)assert.equal(photo.caption,photo.lang==='ja'?'画像確認中':'Image under review');
   }
  }
  assert.equal(state.fullVisible,false,state.expected);
 }
 await page.locator('[data-prefecture-region-result]:visible a[href="#prefecture-jewelry"]').click();
 await page.waitForURL(url=>url.hash==='#prefecture-jewelry');
 assert.equal(await page.locator('[data-prefecture-wide-results]').isVisible(),true);
 assert.equal(await page.locator('[data-prefecture-region-result]:visible').count(),0);
 return states.length;
}

try{
 if(process.env.CHECK_PREFECTURE_MAP_SAMPLES_ONLY!=='1'){
  for(const locale of ['ja','en']){
   await withPage(390,async page=>{
    for(const prefecture of Object.keys(regions))await check(locale+' directory, counts and filtering '+prefecture,async()=>{
     const details=await verifyPage(page,locale,prefecture);
     return {...details,selections:await verifyEveryArea(page)};
    });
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
 for(const width of [320,390,1440])for(const locale of ['ja','en']){
  await check(locale+' Osaka '+width+' city selection and prefecture grid',()=>withPage(width,async(page,touch)=>{
   const totals=await verifyPage(page,locale,'osaka');
   const added=expansion.filter(row=>row.prefectureId==='osaka').length;
   assert.deepEqual([totals.total,totals.mapped,totals.unmapped],[10+added,7+added,3]);
   const grid=page.locator('#regional-jewelry-grid');
   assert.equal(await grid.locator('[data-product-card]:visible').count(),8);
   await touchOrClick(directory(page,'osaka-city'),touch);
   await expectRegion(page,'osaka-city');
   assert.equal(await result(page,'osaka-city').locator('[data-prefecture-region-product]:visible').count(),5);
   const cityPhoto=result(page,'osaka-city').locator('[data-prefecture-region-product] img').first();
   await cityPhoto.scrollIntoViewIfNeeded();
   await page.waitForFunction(img=>img.complete&&img.naturalWidth>0,await cityPhoto.elementHandle());
   await touchOrClick(directory(page,'senboku'),touch);
   await expectRegion(page,'senboku');
   assert.equal(await result(page,'senboku').locator('[data-prefecture-region-product]:visible').count(),2);
   await touchOrClick(directory(page,'sennan'),touch);
   await expectRegion(page,'sennan');
   const sennanPhoto=result(page,'sennan').locator('[data-prefecture-region-product] img');
   await sennanPhoto.scrollIntoViewIfNeeded();
   await page.waitForFunction(img=>img.complete&&img.naturalWidth>0,await sennanPhoto.elementHandle());
   assert.equal(await sennanPhoto.locator('..').getAttribute('data-type-choice-asset'),images['hisako-hara-kishiwada-tombodama-necklace-hh2110'].assetId);
   await page.goBack();
   await expectRegion(page,'senboku',{checkScroll:false});
   await page.goBack();
   await expectRegion(page,'osaka-city',{checkScroll:false});
   await touchOrClick(result(page,'osaka-city').locator('a[href="#prefecture-jewelry"]'),touch);
   await page.waitForURL(url=>url.hash==='#prefecture-jewelry');
   assert.equal(await grid.locator('[data-product-card]:visible').count(),8);
   const image=grid.locator('[data-product-id="fujimura-tombodama-dangle-clip-ons"] img');
   await image.scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>document.querySelector('[data-product-id="fujimura-tombodama-dangle-clip-ons"] img')?.naturalHeight>0);
   const portrait=await image.evaluate(img=>({natural:[img.naturalWidth,img.naturalHeight],rendered:[img.width,img.height]}));
   assert.ok(portrait.natural[1]>portrait.natural[0],'Regression sample should use portrait media');
   if(width!==320){
    const screenshot=join(output,locale+'-osaka-grid-'+width+'.png');
    await grid.screenshot({path:screenshot,animations:'disabled'});
    report.screenshots.push(screenshot);
   }
   const pager=page.locator('[data-pager-target="regional-jewelry-grid"][data-pager-position="top"]');
   await pager.locator('select').selectOption('2');
   await page.waitForURL(url=>url.searchParams.get('page')==='2');
   assert.equal(await grid.locator('[data-product-card]:visible').count(),totals.total-8);
   assert.equal(await verifyFrames(page),totals.total);
   await touchOrClick(directory(page,'osaka-city'),touch);
   await expectRegion(page,'osaka-city');
   await touchOrClick(result(page,'osaka-city').locator('a[href="#prefecture-jewelry"]'),touch);
   await page.waitForURL(url=>url.hash==='#prefecture-jewelry'&&url.searchParams.get('page')==='2');
   assert.equal(await grid.locator('[data-product-card]:visible').count(),totals.total-8);
   return {width,...totals,portrait};
  }));
 }
 for(const [locale,prefecture,width] of [['ja','yamagata',390],['en','yamagata',1440],['en','tokyo',390],['ja','okinawa',390],['ja','osaka',390]]){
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
