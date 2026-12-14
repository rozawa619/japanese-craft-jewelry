import assert from 'node:assert/strict';
import {readFile,stat,writeFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
import {chromium} from '@playwright/test';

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
          assert.equal(await page.locator('iframe[src*="google.com/maps"]').count(),0,path);
          const links = page.locator('main [data-feature-product-link], main [data-city-guide-product] h3 a');
          assert.ok(await links.count()>0,path);
          if (width===390) {
            const first = links.first();
            const href = await first.getAttribute('href');
            // A small tap target would make comparison harder on mobile.
            assert.ok((await first.boundingBox()).height>=44,path);
            if (path==='en/gifts/japanese-souvenirs/'&&process.env.CHECK_CAPTURE_OVERSEAS) {
              await page.screenshot({path:process.env.CHECK_CAPTURE_OVERSEAS});
            }
            if (route.includes('jewelry/') || route.includes('gifts/')) {
              const details = page.locator('[data-feature-product] details').first();
              await details.locator('summary').click();
              assert.equal(await details.getAttribute('open'),'');
            }
            await first.click();
            assert.equal(new URL(page.url()).pathname,href);
            assert.ok(await page.locator('[data-product-page]').count(),path);
            assert.ok(await page.locator('main [data-purchase-market], main [data-catalog-reference]').count(),path+' retailer destination missing');
            assert.equal(await page.locator('iframe[src*="google.com/maps"]').count(),0,path);
          }
          rows.push({path,width});
        }
      }
    } finally { await context.close(); }
  }

  const {context,page} = await setup(390,false);
  try {
    await page.goto(url('en/jewelry/clip-on-earrings/'));
    await page.locator('[data-feature-product-link]').first().click();
    assert.ok(await page.locator('[data-product-page]').count(),'Links must work without JavaScript');
  } finally { await context.close(); }

  assert.deepEqual(issues,[]);
  assert.deepEqual(blocked,[],'No third-party requests before consent');
  const result = {profile:origin+base,screens:rows.length,offOriginRequests:blocked.length,errors:issues.length,staticLinksWithoutJs:true,rows};
  await writeFile(process.env.CHECK_OVERSEAS_BROWSER_REPORT || 'artifacts/overseas-084/browser.json',JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify({...result,rows:undefined}));
} finally {
  await browser.close();
}
