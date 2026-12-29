import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { assertContact } from './contact-assertions.mjs';
import {measurementFor,measurementPolicy,analyticsOrigin as origin} from './lib/web-analytics-policy.mjs';

// Route every request through memory. Test choices never reach an external server.
const browser = await chromium.launch(process.env.SORA_BROWSER ? {executablePath:process.env.SORA_BROWSER} : {channel:process.env.CHECK_BROWSER_CHANNEL || 'chrome'});
const script = await readFile('src/lib/measurement-client.mjs','utf8');
const slug = 'morphosphere-ultramarine-pansy-pierced-earrings';
const id = 'G-'+'0'.repeat(10);
const reviewed = measurementPolicy({PUBLIC_SITE_URL:origin, PUBLIC_PUBLISH_MODE:'public'},{approved:true, measurementId:id});
const restrict = "default-src 'self'; script-src "+reviewed.scriptSources.join(' ')+"; connect-src "+reviewed.connectSources.join(' ');
const url = origin+'/ja/objects/'+slug+'/';
const html = `<!doctype html><html lang="ja"><title>Test</title><body>
 <aside hidden data-ga-settings data-measurement-id="${id}" data-page="${url}">
 <details><summary>Options</summary><button data-choice="yes">Allow</button><button data-choice="no">Reject</button><p data-ga-status></p></details></aside>
 <section data-product-intro data-object-id="earring" data-object-prefecture="kyoto" data-object-craft="dyeing"></section>
 <form id="object-filters"><input id="catalog-query" type="search"></form>
 <input id="sora-search-input"><a data-purchase-market="japan" data-market-link-id="shop" data-sponsored="false">Shop</a>
 <a data-purchase-market="international" data-market-link-id="partner" data-sponsored="true">Partner</a><script type="module" src="/measurement.mjs"></script></body></html>`;
try {
  const ctx = await browser.newContext({viewport:{width:375,height:812}, serviceWorkers:'block'});
  const requests = [];
  const violations = [];
  await ctx.route('**/*', async route=>{
    const target = new URL(route.request().url());
    if (target.hostname === 'www.googletagmanager.com' && target.pathname==='/gtag/js') {
      requests.push(target.pathname);
      return route.fulfill({contentType:'text/javascript',body:''});
    }
    if (target.origin !== origin) {violations.push(target.hostname);return route.abort();}
    if (target.pathname === '/measurement.mjs') return route.fulfill({contentType:'text/javascript',body:script});
    return route.fulfill({contentType:'text/html',headers:{'Content-Security-Policy':restrict},body:html});
  });
  const page=await ctx.newPage();
  page.setDefaultTimeout(5000);
  await page.goto(url+'?utm_source=tiktok&utm_medium=social&q=private#private');
  assert.equal(await page.locator('details').isVisible(),true);
  assert.equal(await page.locator('[data-choice=no]').isVisible(),false);
  await page.click('summary');
  assert.equal(await page.locator('[data-choice=yes]').isVisible(),true);
  assert.equal(requests.length,0);
  await page.click('[data-choice=no]');
  const search=page.locator('#catalog-query');
  const submit=()=>page.locator('#object-filters').evaluate(form=>form.dispatchEvent(new Event('submit',{bubbles:true})));
  await search.fill('private');
  await submit();
  assert.equal(requests.length,0);
  await page.click('summary');
  const sent=page.waitForResponse(r=>r.url().startsWith('https://www.googletagmanager.com/gtag/js'));
  await page.click('[data-choice=yes]');
  await sent;
  await search.fill('  ');
  await submit();
  await search.fill('private');
  await submit();
  await page.fill('#sora-search-input','private');
  await page.click('a[data-sponsored=false]');
  await page.click('a[data-sponsored=true]');
  await page.evaluate(()=>window.dispatchEvent(new Event('pageshow')));
  const entries=await page.evaluate(()=>window.dataLayer.map(args=>[...args]));
  assert.equal(requests.length,1);
  assert.equal(JSON.stringify(entries).includes('private'),false);
  assert.equal(entries[0][2].analytics_storage,'denied');
  assert.equal(entries[1][2].ad_storage,'denied');
  assert.equal(entries[1][2].analytics_storage,'granted');
  const config=entries.find(([name])=>name==='config')[2];
  assert.equal(entries[2][0],'set');
  assert.equal(entries[3][0],'js');
  assert.deepEqual(entries[2][1],config);
  assert.equal(config.cookie_domain,'none');
  assert.equal(config.cookie_expires,30 * 86400);
  assert.equal(config.cookie_update,false);
  assert.equal(config.allow_google_signals,false);
  assert.equal(config.allow_ad_personalization_signals,false);
  assert.equal(config.page_referrer,'');
  assert.ok(entries.filter(([name])=>name==='event').every(entry=>entry[2].site_language==='ja'));
  assert.equal(config.send_page_view,false);
  assert.equal(config.page_location,url);
  assert.equal(config.campaign_source,'tiktok');
  assert.deepEqual(entries.filter(([name])=>name==='event').map(row=>row[1]),['page_view','product_view','catalog_search','catalog_search','retailer_click','affiliate_click']);
  for (const event of entries.filter(row=>row[1]==='catalog_search')) assert.deepEqual(event[2],{site_language:'ja'});
  assert.equal(entries.find(row=>row[1]==='product_view')[2].product_id,'earring');
  const second=await ctx.newPage();
  await second.goto(url);
  assert.equal(requests.length,2);
  await page.click('summary');
  await Promise.all([page.waitForEvent('load'),second.waitForEvent('load'),page.click('[data-choice=no]')]);
  for(const tab of [page,second]) assert.equal(await tab.locator('script[src*="googletagmanager"]').count(),0);
  assert.equal(requests.length,2);
  assert.deepEqual(violations,[]);
  await ctx.close();
  console.log('PASS isolated consent and event simulation. No external requests forwarded.');

  const productionId = measurementFor(process.env);
  const off = await browser.newContext({viewport:{width:360,height:800},serviceWorkers:'block'});
  const unexpected = [];
  await off.route('**/*',async route=>{
    const target = new URL(route.request().url());
    if(target.origin!==origin) {unexpected.push(target.hostname);return route.abort();}
    const path = target.pathname;
    if(!/^\/[A-Za-z0-9._\/-]*$/.test(path)||path.includes('..')) return route.abort();
    const file='dist'+path+(path.endsWith('/')?'index.html':'');
    return route.fulfill({path:file}).catch(()=>route.abort());
  });
  const mobile=await off.newPage();
  mobile.setDefaultTimeout(5000);
  for(const lang of ['ja','en']) {
    for(const route of ['','privacy/','about/','contact/','objects/'+slug+'/']) {
      await mobile.goto(origin+'/'+lang+'/'+route);
      const settings=mobile.locator('[data-ga-settings]');
      assert.equal(await settings.count(),productionId ? 1 : 0);
      assert.equal(await mobile.locator('script[src*="googletagmanager"],iframe').count(),0);
      if(productionId){
        await settings.waitFor({state:'visible'});
        assert.equal(await settings.getAttribute('data-measurement-id'),productionId);
        assert.equal(await settings.getAttribute('data-page'),mobile.url());
        assert.equal(await settings.locator('[data-choice]').count(),2);
        assert.equal(await settings.locator('details').getAttribute('open'),null);
        await mobile.locator('[data-analytics-open]').click();
        assert.equal(await settings.locator('[data-choice=no]').isVisible(),true);
      }
      assert.ok(await mobile.locator('footer a[href$="/'+lang+'/contact/"]').isVisible());
      assert.equal(await mobile.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,lang+route);
      if (route==='contact/') await assertContact(mobile,lang);
      if (route==='privacy/') assert.equal(await mobile.locator('main a[href$="contact/"]').count(),1);
    }
  }
  if(productionId){
    let missing=0;
    await mobile.route(/\/_astro\/Base\.[^/]+\.css$/,route=>{missing++;return route.abort();});
    for(const lang of ['ja','en']){
      await mobile.goto(origin+'/'+lang+'/objects/'+slug+'/');
      const panel=mobile.locator('[data-ga-settings]');
      await panel.waitFor({state:'visible'});
      assert.ok(await mobile.locator('.card-art-link h3 a').count()>0);
      await panel.locator('summary').click();
      await panel.locator('[data-choice=no]').click();
      assert.equal(await mobile.locator('script[src*="googletagmanager"]').count(),0);
      assert.ok(await mobile.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    }
    assert.equal(missing,2);
    console.log('PASS product card links remain scoped without the shared stylesheet, JA/EN.');
  }
  assert.deepEqual(unexpected,[]);
  console.log('PASS custom-domain build at 360px, JA/EN x 5, Contact, no off-site requests.');
} finally { await browser.close(); }
