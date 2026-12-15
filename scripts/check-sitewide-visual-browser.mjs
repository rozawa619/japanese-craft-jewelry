import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {dirname,extname,resolve,sep} from 'node:path';
import {chromium,expect} from '@playwright/test';

const live = process.env.CHECK_VISUAL_LIVE==='1';
const root = resolve(process.env.CHECK_DIST_DIR || 'dist');
const origin = new URL(process.env.PUBLIC_SITE_URL || 'https://local.sora.test').origin;
const base = process.env.PUBLIC_BASE_PATH || '/';
const reportPath = process.env.CHECK_VISUAL_BROWSER_REPORT || 'artifacts/sitewide-visual/browser.json';
const contentTypes = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.webp':'image/webp','.svg':'image/svg+xml'};
const aiCaption = /^(AI image|AIイメージ)$/;
const frameSelector = 'iframe[src*="google.com/maps"], [data-inline-map-frame]';
const toUrl = (locale,route='') => new URL(base+locale+'/'+route,origin).href;
const responses = new Map();
const blocked = new Set();
const pageErrors = [];
const rows = [];
assert.match(base,/^\/(?:[a-zA-Z0-9._-]+\/)*$/u,'PUBLIC_BASE_PATH must end in /');
assert.ok(!live || process.env.PUBLIC_SITE_URL,'Set PUBLIC_SITE_URL when checking a public site');

async function serve(url) {
  if (live) {
    if (!responses.has(url.href)) {
      responses.set(url.href,(async()=>{
        const response = await fetch(url,{redirect:'manual',signal:AbortSignal.timeout(15000)});
        return {status:response.status,contentType:response.headers.get('content-type') || undefined,body:Buffer.from(await response.arrayBuffer())};
      })());
    }
    return responses.get(url.href);
  }
  const path = decodeURIComponent(url.pathname.slice(base.length));
  const file = resolve(root,path.endsWith('/')||!path?path+'index.html':path);
  if (!file.startsWith(root+sep)) return {status:404};
  try {
    return {status:200,contentType:contentTypes[extname(file)]||'application/octet-stream',body:await readFile(file)};
  } catch (error) {
    if (error.code!=='ENOENT'&&error.code!=='EISDIR') throw error;
    return {status:404};
  }
}

async function setup(browser,width,javaScriptEnabled=true) {
  const context = await browser.newContext({viewport:{width,height:820},isMobile:true,hasTouch:true,javaScriptEnabled,serviceWorkers:'block'});
  await context.route('**/*',async route=>{
    const url = new URL(route.request().url());
    if (url.origin!==origin || !url.pathname.startsWith(base) || route.request().method()!=='GET') {
      blocked.add(route.request().method()+' '+url.origin+url.pathname);
      return route.abort();
    }
    return route.fulfill(await serve(url));
  });
  const page = await context.newPage();
  page.setDefaultTimeout(8500);
  page.on('pageerror',error=>pageErrors.push(page.url()+' '+error.message));
  return {context,page};
}

async function pageChecks(page,locale,width) {
  await expect(page.locator('html')).toHaveAttribute('lang',locale);
  const dimensions = await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth}));
  assert.equal(dimensions.viewport,width,page.url());
  assert.ok(dimensions.document<=width,'Horizontal overflow: '+page.url()+' '+JSON.stringify(dimensions));
  await expect(page.locator(frameSelector)).toHaveCount(0);
}

async function open(page,locale,width,route) {
  const location = toUrl(locale,route);
  const response = await page.goto(location);
  assert.equal(response?.status(),200,location);
  await pageChecks(page,locale,width);
}

async function tap(page,link) {
  const target = new URL(await link.getAttribute('href'),page.url());
  assert.equal(target.origin,origin);
  assert.ok(target.pathname.startsWith(base));
  assert.ok((await link.boundingBox())?.height>=44,target.href+' tap target');
  await link.tap();
  await page.waitForURL(target.href);
  if (target.hash) {
    const focused = page.locator('[id="'+target.hash.slice(1)+'"]:target');
    await expect(focused).toBeVisible();
    await expect.poll(()=>focused.evaluate(element=>{
      const {top,bottom} = element.getBoundingClientRect();
      return top<innerHeight&&bottom>0;
    }),{message:'Anchor enters the viewport: '+target.href}).toBe(true);
  }
  return target;
}

async function illustration(container) {
  const img = container.locator('img').first();
  await expect(img).toHaveAttribute('alt',/\S/u);
  await expect(container.locator('figcaption').first()).toHaveText(aiCaption);
  await img.scrollIntoViewIfNeeded();
  await expect.poll(()=>img.evaluate(image=>image.complete&&image.naturalWidth>0)).toBe(true);
  await img.evaluate(image=>image.decode());
  return img.getAttribute('src');
}

async function filterThroughPhoto(page,entry,filter,value) {
  const src = await illustration(entry);
  assert.ok(src);
  const destination = await tap(page,entry);
  assert.equal(destination.hash,'#all-jewelry');
  assert.equal(destination.searchParams.get(filter),value);
  await expect(page.locator('#object-filters select[name="'+filter+'"]')).toHaveValue(value);
  const visible = page.locator('#object-results [data-product-card]:visible');
  await expect(visible.first()).toBeVisible();
  const values = await visible.evaluateAll((cards,attribute)=>cards.map(card=>card.getAttribute(attribute)?.split(' ')),'data-'+filter);
  assert.ok(values.every(items=>items?.includes(value)),destination.href);
  return visible.first();
}

async function collectionPhoto(page) {
  const photo = page.locator('[data-collection-photo-product]');
  const id = await photo.getAttribute('data-collection-photo-product');
  assert.match(id??'',/^[a-z0-9-]+$/u);
  const src = await illustration(photo);
  const card = page.locator('#collection-jewelry-grid, #material-jewelry-grid, #regional-jewelry-grid').locator('[data-product-id="'+id+'"]').first();
  assert.equal(src,await card.locator('.card-art-link img').getAttribute('src'));
  return {photo,id};
}

async function visitDetails(page,hasStore) {
  const section = page.locator('[data-visit-guide]');
  await expect(section).toHaveAttribute('data-visit-status',hasStore?'confirmed-stores':'unconfirmed-store');
  if (hasStore) {
    await expect(section.locator('[data-store-id] [data-store-official-url]').first()).toHaveAttribute('href',/^https:\/\//u);
    await expect(section.locator('[data-store-id] [data-map-action="directions"]').first()).toHaveAttribute('href',/^https:\/\/www\.google\.com\/maps\//u);
    await expect(section.locator('[data-store-fallback]')).toHaveCount(0);
  } else {
    await expect(section.locator('[data-store-fallback]')).toHaveText(/\S/u);
    await expect(section.locator('[data-store-id]')).toHaveCount(0);
  }
  const sources = section.locator('details[data-source-disclosure]');
  await expect(sources).not.toHaveAttribute('open','');
  await sources.locator('summary').tap();
  await expect(sources).toHaveAttribute('open','');
  await expect(sources.locator('.source-list time[datetime]').first()).toHaveAttribute('datetime',/^\d{4}-\d{2}-\d{2}$/u);
  if (hasStore) await expect(sources.locator('[data-store-information-checked] time').first()).toBeVisible();
  await expect(page.locator(frameSelector)).toHaveCount(0);
}

async function pieceShortcuts(page,hasStore) {
  const id = await page.locator('[data-object-id]').getAttribute('data-object-id');
  assert.ok(id);
  const detail = page.locator('[data-piece-detail-jump]');
  if (await detail.locator('img').count()) await illustration(detail);
  assert.equal((await tap(page,detail)).hash,'#why-this-piece');
  const visit = await tap(page,page.locator('[data-piece-visit-jump]'));
  assert.equal(visit.hash,'#official-and-visit-'+id);
  await visitDetails(page,hasStore);
}

const browser = await chromium.launch({channel:process.env.CHECK_BROWSER_CHANNEL || 'msedge'});
try {
  for (const width of [320,390]) {
    const {context,page} = await setup(browser,width);
    try {
      for (const locale of ['ja','en']) {
        console.log('Checking '+locale+' at '+width+'px');
        await open(page,locale,width);
        await filterThroughPhoto(page,page.locator('[data-home-material-choice="glass"]'),'material','glass');
        await pageChecks(page,locale,width);
        rows.push({locale,width,flow:'home material photo → filtered catalog'});

        await open(page,locale,width,'objects/');
        const card = await filterThroughPhoto(page,page.locator('[data-catalog-type-link="clip-on-earrings"]'),'type','clip-on-earrings');
        const cardId = await card.getAttribute('data-product-id');
        const product = card.locator('.card-art-link');
        await illustration(product);
        const frames = await page.locator('#object-results [data-product-card]:visible .card-art-link img').evaluateAll(images=>
          images.map(image=>({fit:getComputedStyle(image).objectFit,ratio:image.clientWidth/image.clientHeight})));
        assert.ok(frames.length>0);
        assert.ok(frames.every(frame=>frame.fit==='contain'&&Math.abs(frame.ratio-frames[0].ratio)<0.03),JSON.stringify(frames));
        await tap(page,product.locator('[data-card-detail]'));
        await expect(page.locator('[data-object-id]')).toHaveAttribute('data-object-id',cardId);
        await pageChecks(page,locale,width);
        rows.push({locale,width,flow:'catalog type photo → filtered cards → product'});

        await open(page,locale,width,'places/');
        assert.equal((await tap(page,page.locator('.destination-jump'))).hash,'#travel-finder');
        await page.locator('[data-travel-region]').selectOption('metropolitan');
        await page.locator('[data-travel-prefecture]').selectOption('kanagawa');
        await page.locator('[data-travel-area]').selectOption('hakone');
        assert.equal(new URL(page.url()).searchParams.get('travel-area'),'hakone');
        const location = await tap(page,page.locator('[data-travel-destination]'));
        assert.equal(location.hash,'#area-hakone');
        await expect(page.locator('#area-hakone [data-travel-area-product]').first()).toBeVisible();
        await pageChecks(page,locale,width);
        rows.push({locale,width,flow:'trip finder → Kanagawa → Hakone listings'});

        for (const prefecture of ['kanagawa','kyoto']) {
          await open(page,locale,width,'places/'+prefecture+'/');
          const {id} = await collectionPhoto(page);
          assert.equal((await tap(page,page.locator('[data-collection-photo-action]'))).hash,'#prefecture-map');
          const area = page.locator('[data-prefecture-region-link]:not([data-piece-count="0"])').first();
          const selected = await tap(page,area);
          await expect(page.locator('[data-prefecture-region-result]:target [data-prefecture-region-product]').first()).toBeVisible();
          assert.match(selected.hash,/^#region-/u);
          await pageChecks(page,locale,width);
          const detail = await tap(page,page.locator('[data-collection-photo-visit]'));
          assert.equal(detail.hash,'#official-and-visit-'+id);
          await expect(page.locator('[data-object-id]')).toHaveAttribute('data-object-id',id);
          await visitDetails(page,true);
          await pageChecks(page,locale,width);
          rows.push({locale,width,flow:prefecture+' photo header → regional map and verified visit'});
        }

        for (const route of ['makers/hamamatsuya/','crafts/hakone-yosegi/','materials/glass/']) {
          await open(page,locale,width,route);
          const {photo,id} = await collectionPhoto(page);
          const list = await tap(page,page.locator('[data-collection-photo-action]'));
          assert.equal(list.hash,route.startsWith('materials/')?'#material-products':'#collection-pieces');
          await tap(page,photo);
          await expect(page.locator('[data-object-id]')).toHaveAttribute('data-object-id',id);
          await pageChecks(page,locale,width);
          rows.push({locale,width,flow:route+' representative photo → exact product'});
        }

        for (const [slug,hasStore] of [['hamamatsuya-surgical-stainless-pierced-earrings',true],['egaho-gathered-kurume-kasuri-ear-jewelry',false]]) {
          await open(page,locale,width,'objects/'+slug+'/');
          await pieceShortcuts(page,hasStore);
          await pageChecks(page,locale,width);
          rows.push({locale,width,flow:'product shortcuts → '+(hasStore?'confirmed store and dated sources':'honest visit fallback and dated sources')});
        }
      }
    } finally { await context.close(); }
  }

  const {context,page} = await setup(browser,390,false);
  try {
    await open(page,'en',390,'places/kanagawa/');
    const {id} = await collectionPhoto(page);
    assert.equal((await tap(page,page.locator('[data-collection-photo-visit]'))).hash,'#official-and-visit-'+id);
    await visitDetails(page,true);
    rows.push({locale:'en',width:390,flow:'no JavaScript → prefecture visit anchor and native sources'});
  } finally { await context.close(); }

  assert.deepEqual(pageErrors,[]);
  const blockedRequests = [...blocked].sort();
  const allowedBeacon = /^GET https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js$/u;
  assert.deepEqual(blockedRequests.filter(request=>!live||!allowedBeacon.test(request)),[],'Unexpected blocked requests before consent');
  const report = {mode:live?'public responses':'local build',profile:origin+base,checks:rows.length,blockedRequests,pageErrors,rows};
  await mkdir(dirname(reportPath),{recursive:true});
  await writeFile(reportPath,JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify({...report,rows:undefined}));
} finally {
  await browser.close();
}
