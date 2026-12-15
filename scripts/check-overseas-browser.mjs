import assert from 'node:assert/strict';
import {mkdir,readFile,stat,writeFile} from 'node:fs/promises';
import {dirname,extname,resolve,sep} from 'node:path';
import {chromium,expect} from '@playwright/test';
import {travelRegions} from '../src/config/travel-areas.ts';
import {cityBuyingGuideFor,cityBuyingGuideIds} from '../src/lib/city-buying-guides.ts';

const root = resolve(process.env.CHECK_DIST_DIR || 'dist');
const origin = process.env.PUBLIC_SITE_URL || 'https://local.sora.test';
const base = process.env.PUBLIC_BASE_PATH || '/';
const live = process.env.CHECK_OVERSEAS_LIVE === '1';
const featureRoutes = ['jewelry/clip-on-earrings/','gifts/japanese-souvenirs/'];
const localeRoutes = [...featureRoutes,...cityBuyingGuideIds.map(id=>'places/'+id+'/')];
const contentTypes = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.mjs':'application/javascript','.webp':'image/webp','.svg':'image/svg+xml'};
const url = path => new URL(base+path,origin).href;
const blocked = [];
const issues = [];
const rows = [];
const regionHubChecks = [];
const responses = new Map();
const allowedBeacon = 'GET https://static.cloudflareinsights.com/beacon.min.js';
if (live) assert.ok(process.env.PUBLIC_SITE_URL&&origin.startsWith('https://'),'Set the public HTTPS host for replay');
const browser = await chromium.launch({channel:process.env.CHECK_BROWSER_CHANNEL || 'msedge'});
const mapFrames = 'iframe[src*="google.com/maps"], [data-inline-map-frame]';
const aiCaption = /^(AI image|AIイメージ)$/;

async function tapAnchor(page, link, hash) {
  const destination = new URL(await link.getAttribute('href'),page.url());
  assert.equal(destination.hash,hash);
  assert.ok((await link.boundingBox())?.height>=44,destination.href+' tap target');
  await link.tap();
  await page.waitForURL(destination.href);
  const target = page.locator('[id="'+hash.slice(1)+'"]:target');
  await target.waitFor({state:'visible'});
  const storeTarget = hash.startsWith('#visit-store-');
  await expect.poll(() => target.evaluate((element,isStore)=>{
    if (isStore) {
      const heading = element.querySelector('h3');
      if (!heading) return false;
      const {top,bottom} = heading.getBoundingClientRect();
      return top>=0&&bottom<=window.innerHeight;
    }
    const { top, bottom } = element.getBoundingClientRect();
    return top >= -2 && top < window.innerHeight / 2 && bottom > 0;
  },storeTarget),{message:'The selected section should scroll into view: '+destination.href,timeout:storeTarget?10000:5000}).toBe(true);
  return target;
}

async function checkImage(image) {
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate(element=>element.complete&&element.naturalWidth>0)).toBe(true);
}

async function chooseFeaturePiece(page) {
  const choices = page.locator('[data-feature-quick-choice]');
  assert.ok(await choices.count()>=2,'The feature must offer a comparison');
  const destinations = await choices.evaluateAll(links => links.map(link => ({
    hash:link.hash,
    id:document.getElementById(link.hash.slice(1))?.getAttribute('data-feature-product'),
  })));
  assert.equal(new Set(destinations.map(({hash})=>hash)).size,destinations.length);
  for (const {hash,id} of destinations) {
    assert.ok(id,hash+' points to a product card');
    assert.equal(hash,'#piece-'+id);
    const choice = page.locator(`[data-feature-quick-choice][href="${hash}"]`);
    const illustration = choice.locator('img');
    const comparisonImage = page.locator(`[id="piece-${id}"] img`).first();
    assert.equal(await illustration.getAttribute('src'),await comparisonImage.getAttribute('src'));
    assert.ok((await illustration.getAttribute('alt'))?.trim());
    assert.match(await choice.locator('figcaption').innerText(),aiCaption);
    await checkImage(illustration);
  }
  const piece = await tapAnchor(page,choices.first(),destinations[0].hash);
  const sources = piece.locator('details');
  assert.equal(await sources.getAttribute('open'),null);
  await sources.locator('summary').tap();
  assert.equal(await sources.getAttribute('open'),'');
  const link = piece.locator('[data-feature-product-link]');
  const productUrl = new URL(await link.getAttribute('href'),page.url());
  assert.ok((await link.boundingBox())?.height>=44,productUrl.href+' tap target');
  await link.tap();
  await page.waitForURL(productUrl.href);
}

async function visitFromCityGuide(page, locale, city, width, capture) {
  const expected = cityBuyingGuideFor(city,locale);
  assert.ok(expected?.picks.length,city+' expected store visits');
  const guide = await tapAnchor(page,page.locator('[data-city-guide-jump]'),'#shops-and-pieces');
  const phrase = guide.locator('[data-city-shop-phrase] [lang="ja"]');
  assert.match(await phrase.innerText(),/[\p{Script=Hiragana}\p{Script=Han}]/u);
  const articles = guide.locator('[data-city-guide-product]');
  assert.equal(await articles.count(),expected.picks.length);
  for (const [index,pick] of expected.picks.entries()) {
    const {product,store,visit} = pick;
    const article = articles.nth(index);
    assert.equal(await article.getAttribute('data-city-guide-product'),product.id);
    assert.equal(await article.getAttribute('data-city-guide-store'),store.id);
    assert.equal((await article.locator('[data-city-guide-area]').innerText()).trim(),visit.copy[locale].area);
    assert.ok((await article.locator('img[data-type-choice-image]').getAttribute('alt'))?.trim());
    assert.match(await article.locator('figcaption').innerText(),aiCaption);
    const visitNotes = await article.locator('[data-city-visit] dd').allTextContents();
    assert.equal(visitNotes.length,visit.copy[locale].reservation?3:2);
    assert.ok(visitNotes.every(note=>note.trim()));
    assert.deepEqual(await article.locator('[data-city-reservation]').allTextContents(),visit.copy[locale].reservation?[visit.copy[locale].reservation]:[]);
    const cta = article.locator('[data-city-guide-visit-link]');
    const productUrl = url(locale+'/objects/'+product.slug+'/#visit-store-'+store.id);
    assert.equal(new URL(await cta.getAttribute('href'),page.url()).href,productUrl);
    const links = await article.locator('details li').evaluateAll(items=>items.map(item=>[
      item.querySelector('a[href]')?.href,
      item.querySelector('time[datetime]')?.dateTime,
    ]));
    const expectedLinks = [
      [pick.sourceUrl,pick.checkedOn],
      [visit.sourceUrl,visit.checkedOn],
      ...(visit.sources??[]).map(source=>[source.url,visit.checkedOn]),
    ].map(([target,date])=>JSON.stringify([new URL(target).href,date]));
    assert.deepEqual(links.map(entry=>JSON.stringify(entry)),[...new Set(expectedLinks)]);
  }
  const index = width===320?0:expected.picks.length-1;
  const article = articles.nth(index);
  const {store} = expected.picks[index];
  if (capture) await page.screenshot({path:capture});
  await checkImage(article.locator('img[data-type-choice-image]'));
  const sources = article.locator('details');
  assert.equal(await sources.getAttribute('open'),null);
  await sources.locator('summary').tap();
  assert.equal(await sources.getAttribute('open'),'');
  assert.ok(await sources.locator('a[href^="https://"]').first().isVisible());
  const stop = await tapAnchor(page,article.locator('[data-city-guide-visit-link]'),'#visit-store-'+store.id);
  assert.equal(await stop.getAttribute('data-store-id'),store.id);
  assert.equal(await stop.locator('xpath=ancestor::*[@data-visit-status][1]').getAttribute('data-visit-status'),'confirmed-stores');
  assert.ok(await stop.locator('[data-store-official-url]').count());
  assert.equal(await stop.locator(mapFrames).count(),0,'Maps still require consent');
  return {stores:expected.picks.length,openedStore:store.id};
}

async function visitGuideFromRegionHub(page, locale, width) {
  const path = locale+'/places/';
  assert.equal((await page.goto(url(path))).status(),200);
  const hub = page.locator('details.region-shop-guides');
  assert.equal(await hub.getAttribute('open'),null);
  const summary = hub.locator('summary');
  assert.ok((await summary.boundingBox())?.height>=44,locale+' region hub tap target');
  await summary.tap();
  assert.equal(await hub.getAttribute('open'),'');
  const links = hub.locator('a[data-region-shop-guide]');
  const destinations = await links.evaluateAll(items=>items.map(link=>link.href));
  const expected = cityBuyingGuideIds.map(city=>url(locale+'/places/'+city+'/#shops-and-pieces'));
  assert.deepEqual(destinations.toSorted(),expected.toSorted(),locale+' shop links on the regional hub');
  const groups = await hub.locator('[data-shop-guide-group]').evaluateAll(sections=>sections.map(section=>({
    id:section.getAttribute('data-shop-guide-group'),
    prefectures:[...section.querySelectorAll('[data-region-shop-guide]')].map(link=>link.getAttribute('data-region-shop-guide')),
  })));
  const expectedGroups = travelRegions.map(region=>({
    id:region.id,prefectures:region.prefectures.filter(id=>cityBuyingGuideIds.includes(id)),
  })).filter(region=>region.prefectures.length);
  assert.deepEqual(groups,expectedGroups,locale+' shop guides use the same travel groupings as the destination finder');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth),locale+' open guide index fits the mobile viewport');
  await tapAnchor(page,width===320?links.first():links.last(),'#shops-and-pieces');
  return {path,width,guides:destinations.length,groups:groups.length};
}

async function replayPublic(requested) {
  const response = await fetch(requested,{redirect:'error',headers:{'cache-control':'no-cache'},signal:AbortSignal.timeout(15000)});
  return {status:response.status,contentType:response.headers.get('content-type')||'application/octet-stream',body:Buffer.from(await response.arrayBuffer())};
}

try {
  async function setup(viewport,javaScriptEnabled=true,reducedMotion='reduce') {
    const context = await browser.newContext({viewport:{width:viewport,height:850},isMobile:viewport<768,hasTouch:viewport<768,javaScriptEnabled,reducedMotion,serviceWorkers:'block'});
    await context.route('**/*',async route => {
      const requested = new URL(route.request().url());
      const method = route.request().method();
      if (requested.origin !== origin || !requested.pathname.startsWith(base) || method !== 'GET') {
        blocked.push(method+' '+requested.href);
        return route.abort();
      }
      if (live) {
        if (!responses.has(requested.href)) responses.set(requested.href,replayPublic(requested));
        try {
          return await route.fulfill(await responses.get(requested.href));
        } catch (error) {
          issues.push(requested.pathname+' '+String(error));
          return route.abort();
        }
      }
      const relative = decodeURIComponent(requested.pathname.slice(base.length));
      const file = resolve(root, relative.endsWith('/') || !relative ? relative+'index.html' : relative);
      if (!file.startsWith(root+sep)) return route.abort();
      try {
        if (!(await stat(file)).isFile()) return route.fulfill({status:404, body:'Not found'});
        const body = await readFile(file);
        return route.fulfill({status:200,contentType:contentTypes[extname(file)]||'application/octet-stream',body});
      } catch (error) {
        if (error.code !== 'ENOENT') throw error;
        return route.fulfill({status:404,body:'Not found'});
      }
    });
    const page = await context.newPage();
    page.setDefaultTimeout(5500);
    page.on('pageerror',error=>issues.push(String(error)));
    return {context,page};
  }

  const widths = live?[320,390]:[320,390,1280];
  const theMatrix = widths.flatMap(width=>['ja','en'].map(locale=>({width,locale})));
  const workers = Number(process.env.CHECK_OVERSEAS_BROWSER_JOBS || 1);
  assert.ok(Number.isInteger(workers)&&workers>=1&&workers<=theMatrix.length,'Use one to '+theMatrix.length+' browser jobs');
  let cursor=0;
  async function checkViewport({width,locale}) {
    const {context,page} = await setup(width);
    try {
      console.log('Checking '+locale+' at '+width+'px');
      if (width<768) {
        regionHubChecks.push(await visitGuideFromRegionHub(page,locale,width));
      }
      for (const route of localeRoutes) {
        const path = locale+'/'+route;
        assert.equal((await page.goto(url(path))).status(),200);
        assert.equal(await page.locator('html').getAttribute('lang'),locale);
        const layout = await page.evaluate(()=>({page:document.documentElement.scrollWidth,viewport:window.innerWidth}));
        assert.equal(layout.viewport,width,path);
        assert.ok(layout.page<=layout.viewport,JSON.stringify({path,...layout}));
        assert.equal(await page.locator(mapFrames).count(),0,path);
        const links = page.locator('main [data-feature-product-link], main [data-city-guide-product] h3 a');
        assert.ok(await links.count()>0,path);
        if (width<768) {
          if (width===390&&path==='en/gifts/japanese-souvenirs/'&&process.env.CHECK_CAPTURE_OVERSEAS) {
            for (const image of await page.locator('[data-feature-quick-choice] img').all()) await checkImage(image);
            await page.evaluate(()=>window.scrollTo(0,0));
            await page.screenshot({path:process.env.CHECK_CAPTURE_OVERSEAS});
          }
          if (route.startsWith('places/')) {
            const city = route.split('/')[1];
            const capture = width===390&&path==='en/places/osaka/'?process.env.CHECK_CAPTURE_TRAVEL_GUIDE:undefined;
            const target = await visitFromCityGuide(page,locale,city,width,capture);
            rows.push({path,width,...target});
          } else {
            await chooseFeaturePiece(page);
            rows.push({path,width});
          }
          assert.ok(await page.locator('[data-product-page]').count(),path);
          assert.ok(await page.locator('main [data-purchase-market], main [data-catalog-reference]').count(),path+' retailer destination missing');
          assert.equal(await page.locator(mapFrames).count(),0,path);
        } else rows.push({path,width});
      }
      console.log('Passed '+locale+' at '+width+'px');
    } finally { await context.close(); }
  }
  const viewportResults=await Promise.allSettled(Array.from({length:workers},async()=>{
    while (cursor<theMatrix.length) await checkViewport(theMatrix[cursor++]);
  }));
  for (const result of viewportResults) if (result.status==='rejected') throw result.reason;

  const {context,page} = await setup(390,false);
  try {
    await page.goto(url('en/jewelry/clip-on-earrings/'));
    await chooseFeaturePiece(page);
    assert.ok(await page.locator('[data-product-page]').count(),'Feature comparison must work without JavaScript');
    const city=cityBuyingGuideIds.at(-1);
    await page.goto(url('en/places/'+city+'/'));
    await visitFromCityGuide(page,'en',city,390);
    assert.ok(await page.locator('[data-product-page]').count(),'City visit links must work without JavaScript');
  } finally { await context.close(); }

  const motion = await setup(390,true,'no-preference');
  try {
    await motion.page.goto(url('ja/places/nara/'));
    await visitFromCityGuide(motion.page,'ja','nara',390);
  } finally { await motion.context.close(); }

  assert.deepEqual(issues,[]);
  const unexpected = blocked.filter(request=>!live||request!==allowedBeacon);
  assert.deepEqual(unexpected,[],'No unapproved third-party requests before consent');
  for (const [requested,response] of responses) assert.equal((await response).status,200,requested);
  const reportOrder=(a,b)=>a.width-b.width||a.path.localeCompare(b.path);
  const result = {mode:live?'public responses':'local build',profile:origin+base,screens:rows.length,offOriginRequests:blocked.length,blockedRequests:[...new Set(blocked)],verifiedPublicResponses:responses.size,errors:issues.length,staticLinksWithoutJs:true,smoothStoreLink:true,regionHubChecks:regionHubChecks.toSorted(reportOrder),rows:rows.toSorted(reportOrder)};
  const reportPath = process.env.CHECK_OVERSEAS_BROWSER_REPORT || 'artifacts/overseas-084/browser.json';
  await mkdir(dirname(reportPath),{recursive:true});
  await writeFile(reportPath,JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({...result,rows:undefined}));
} finally {
  await browser.close();
}
