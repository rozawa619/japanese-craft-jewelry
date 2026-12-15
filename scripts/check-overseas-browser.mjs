import assert from 'node:assert/strict';
import {readFile,stat,writeFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
import {chromium,expect} from '@playwright/test';

const root = resolve(process.env.CHECK_DIST_DIR || 'dist');
const origin = process.env.PUBLIC_SITE_URL || 'https://local.sora.test';
const base = process.env.PUBLIC_BASE_PATH || '/';
const localeRoutes = ['jewelry/clip-on-earrings/','gifts/japanese-souvenirs/','places/kyoto/','places/tokyo/','places/osaka/'];
const contentTypes = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.webp':'image/webp','.svg':'image/svg+xml'};
const url = path => new URL(base+path,origin).href;
const blocked = [];
const issues = [];
const rows = [];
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
  await expect.poll(() => target.evaluate(element => {
    const { top, bottom } = element.getBoundingClientRect();
    return top >= -2 && top < window.innerHeight / 2 && bottom > 0;
  }),{message:'The selected section should scroll into view: '+destination.href}).toBe(true);
  return target;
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
    await illustration.evaluate(img => img.decode());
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

async function visitFromCityGuide(page, capture) {
  const guide = await tapAnchor(page,page.locator('[data-city-guide-jump]'),'#shops-and-pieces');
  const phrase = guide.locator('[data-city-shop-phrase] [lang="ja"]');
  assert.match(await phrase.innerText(),/[\p{Script=Hiragana}\p{Script=Han}]/u);
  const article = guide.locator('[data-city-guide-product]').first();
  assert.ok((await article.locator('[data-city-guide-area]').innerText()).trim());
  const thumbnail = article.locator('img[data-type-choice-image]');
  assert.ok((await thumbnail.getAttribute('alt'))?.trim());
  assert.match(await article.locator('figcaption').innerText(),aiCaption);
  await thumbnail.evaluate(img => img.decode());
  const visitNotes = await article.locator('[data-city-visit] dd').allTextContents();
  assert.equal(visitNotes.length,2);
  assert.ok(visitNotes.every(note=>note.trim()));
  if (capture) await page.screenshot({path:capture});
  const sources = article.locator('details');
  assert.equal(await sources.getAttribute('open'),null);
  await sources.locator('summary').tap();
  assert.equal(await sources.getAttribute('open'),'');
  assert.equal(await sources.locator('a[href^="https://"]').count(),2);
  assert.equal(await sources.locator('time[datetime]').count(),2);
  const productId = await article.getAttribute('data-city-guide-product');
  assert.ok(productId);
  const stop = await tapAnchor(page,article.locator('[data-city-guide-visit-link]'),'#official-and-visit-'+productId);
  assert.equal(await stop.getAttribute('data-visit-status'),'confirmed-stores');
  assert.ok(await stop.locator('[data-store-id] [data-store-official-url]').count());
  assert.equal(await stop.locator(mapFrames).count(),0,'Maps still require consent');
}

try {
  async function setup(viewport,javaScriptEnabled=true) {
    const context = await browser.newContext({viewport:{width:viewport,height:850},isMobile:viewport<768,hasTouch:viewport<768,javaScriptEnabled});
    await context.route('**/*',async route => {
      const requested = new URL(route.request().url());
      if (requested.origin !== origin || !requested.pathname.startsWith(base)) {
        blocked.push(requested.href);
        return route.abort();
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

  for (const width of [320,390,1280]) {
    const {context,page} = await setup(width);
    try {
      for (const locale of ['ja','en']) {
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
          if (width===390) {
            if (path==='en/gifts/japanese-souvenirs/'&&process.env.CHECK_CAPTURE_OVERSEAS) {
              await page.locator('[data-feature-quick-choice] img').evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
              await page.screenshot({path:process.env.CHECK_CAPTURE_OVERSEAS});
            }
            if (route.startsWith('places/')) {
              await visitFromCityGuide(page,path==='en/places/osaka/'?process.env.CHECK_CAPTURE_TRAVEL_GUIDE:undefined);
            } else {
              await chooseFeaturePiece(page);
            }
            assert.ok(await page.locator('[data-product-page]').count(),path);
            assert.ok(await page.locator('main [data-purchase-market], main [data-catalog-reference]').count(),path+' retailer destination missing');
            assert.equal(await page.locator(mapFrames).count(),0,path);
          }
          rows.push({path,width});
        }
      }
    } finally { await context.close(); }
  }

  const {context,page} = await setup(390,false);
  try {
    await page.goto(url('en/jewelry/clip-on-earrings/'));
    await chooseFeaturePiece(page);
    assert.ok(await page.locator('[data-product-page]').count(),'Feature comparison must work without JavaScript');
    await page.goto(url('en/places/osaka/'));
    await visitFromCityGuide(page);
    assert.ok(await page.locator('[data-product-page]').count(),'City visit links must work without JavaScript');
  } finally { await context.close(); }

  assert.deepEqual(issues,[]);
  assert.deepEqual(blocked,[],'No third-party requests before consent');
  const result = {profile:origin+base,screens:rows.length,offOriginRequests:blocked.length,errors:issues.length,staticLinksWithoutJs:true,rows};
  await writeFile(process.env.CHECK_OVERSEAS_BROWSER_REPORT || 'artifacts/overseas-084/browser.json',JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({...result,rows:undefined}));
} finally {
  await browser.close();
}
