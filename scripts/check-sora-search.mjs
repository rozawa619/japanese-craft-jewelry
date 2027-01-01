import assert from 'node:assert/strict';
import { mkdir, readFile, realpath, stat, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, devices, expect, webkit } from '@playwright/test';
import { collectSiteData } from './lib/site-data.mjs';

// Test built site files through loopback. Real hosts and analytics are never used.
if (process.argv.includes('--ci') && process.env.GITHUB_ACTIONS !== 'true') {
  console.log('SORA browser check skipped outside GitHub Actions. Omit --ci for local QA.');
  process.exit(0);
}

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const base = process.env.PUBLIC_BASE_PATH || '/';
assert.match(base, /^\/(?:[a-zA-Z0-9_-]+\/)*$/, 'Set PUBLIC_BASE_PATH to the value used for the build');
const dist = await realpath(resolve(root, process.env.CHECK_DIST_DIR || 'dist'));
assert.ok(dist.startsWith(root + sep), 'Test build directory must be in this repository');
const engineSetting = process.env.CHECK_SORA_ENGINE || 'chrome';
assert.ok(['chrome', 'webkit', 'both'].includes(engineSetting), 'Set CHECK_SORA_ENGINE to chrome, webkit or both');
const engines = engineSetting === 'both' ? ['chrome', 'webkit'] : [engineSetting];
const geometryOnly = process.argv.includes('--geometry-only');
const verbose = process.env.CHECK_SORA_VERBOSE === '1';
const profile = base === '/' ? 'root' : 'project-base';
const reportPath = resolve(root, process.env.CHECK_SORA_REPORT_PATH || 'artifacts/checks/sora-search-' + profile + '-' + engineSetting + '.json');
assert.ok(reportPath.startsWith(root + sep) && reportPath.endsWith('.json'), 'Report must be a JSON path in this repository');
const published = collectSiteData(root)['catalog.json'].products.filter(product => product.publishStatus === 'published');
const publishedIds = published.map(product => product.id).sort();
const example = published.find(product => product.id === 'hario-little-tears-clip-on-earrings');
assert.ok(example, 'The search fixture requires the published HARIO Little Tears clip-on earrings');
const mime = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
};
const server = createServer(async (request, response) => {
  const reject = status => { response.writeHead(status); response.end(); };
  if (request.method !== 'GET') return reject(405);
  try {
    const path = decodeURIComponent((request.url || '').split('?')[0]);
    if (!path.startsWith(base) || path.includes('\\') || path.includes('\0') ||
      path.split('/').some(segment => segment.startsWith('.'))) return reject(404);
    const relativePath = path.slice(base.length);
    const candidate = resolve(dist, relativePath, path.endsWith('/') ? 'index.html' : '');
    if (!candidate.startsWith(dist + sep)) return reject(404);
    const actual = await realpath(candidate);
    if (!actual.startsWith(dist + sep) || !(await stat(actual)).isFile()) return reject(404);
    const body = await readFile(actual);
    response.writeHead(200, { 'Content-Type': mime[extname(actual)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    response.end(body);
  } catch (error) {
    reject(error.code === 'ENOENT' || error.code === 'ENOTDIR' || error instanceof URIError ? 404 : 500);
  }
});
await new Promise((ready, fail) => {
  server.once('error', fail);
  server.listen(0, '127.0.0.1', ready);
});
const origin = 'http://127.0.0.1:' + server.address().port;
const route = (locale, path = 'sora/') => new URL(base + locale + '/' + path, origin).href;
const report = {
  startedAt: new Date().toISOString(), profile, base, engines, geometryOnly, publishedProducts: publishedIds.length,
  physicalDevice: false, externalAttempts: [], pageErrors: [], geometry: [], journeys: [], failures: [],
};
const searchControl = '#sora-search-input';
const searchResult = '[data-sora-search-product]';
const visibleResults = '#sora-search-list > li:not([hidden]):visible';
const clearControl = '[data-sora-search-clear]';
const widths = [320, 360, 390, 430, 600, 720, 721, 768, 1440];
const viewports = [...widths.map(width => ({ width, height: 844 })), { width: 844, height: 390 }];

async function check(rows, details, action) {
  const row = { ...details };
  if (verbose) console.log('CHECK ' + row.name);
  try {
    await action(row);
    row.status = 'passed';
  } catch (error) {
    row.status = 'failed';
    row.message = error instanceof Error ? error.message : String(error);
    report.failures.push(row);
    console.error('FAIL ' + details.name + ': ' + row.message);
  }
  rows.push(row);
}

async function withPage(browser, locale, viewport, name, action, { javascript = true, touch = true, timeout = 45000 } = {}) {
  const context = await browser.newContext({
    ...(touch ? devices['iPhone 15'] : {}), viewport, locale: locale === 'ja' ? 'ja-JP' : 'en-US',
    javaScriptEnabled: javascript, reducedMotion: 'reduce', serviceWorkers: 'block',
  });
  try {
    await context.route('**/*', async intercepted => {
      const request = intercepted.request();
      if (new URL(request.url()).origin === origin) return intercepted.continue();
      report.externalAttempts.push({ name, origin: new URL(request.url()).origin, resourceType: request.resourceType() });
      await intercepted.abort('blockedbyclient');
    });
    const page = await context.newPage();
    page.setDefaultTimeout(6000);
    page.setDefaultNavigationTimeout(12000);
    page.on('pageerror', error => report.pageErrors.push({ name, message: error.message }));
    let timer;
    try {
      const deadline = new Promise((_, fail) => {
        timer = setTimeout(() => fail(new Error('Case did not finish within ' + timeout + 'ms')), timeout);
      });
      await Promise.race([action(page), deadline]);
    } finally {
      clearTimeout(timer);
    }
  } finally {
    await context.close();
  }
}

async function openPage(page, url) {
  const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 12000 });
  assert.equal(response?.status(), 200, url);
}

async function tap(control) {
  await control.scrollIntoViewIfNeeded();
  // WebKit may still be applying an automatic scroll when the next pointer action starts.
  await control.evaluate(async element => {
    let previous = '', stable = 0;
    const deadline = performance.now() + 4000;
    while (performance.now() < deadline) {
      await new Promise(requestAnimationFrame);
      const { x, y, width, height } = element.getBoundingClientRect();
      const position = [x, y, width, height].join(',');
      const target = document.elementFromPoint(x + width / 2, y + height / 2);
      stable = position === previous && element.contains(target) ? stable + 1 : 0;
      if (stable === 2) return;
      previous = position;
    }
    throw new Error('Tap target did not settle into a usable position');
  });
  await control.tap();
}

async function measure(page, row) {
  await openPage(page, route(row.locale, 'sora/#find-jewelry'));
  const input = page.locator(searchControl);
  await input.waitFor({ state: 'visible' });
  await page.waitForFunction(() => document.fonts.status === 'loaded', undefined, { timeout: 6000 });
  const trips = await page.locator('.profile-video-grid [data-trip-area]').evaluateAll(links =>
    links.map(a => {
      const box = a.getBoundingClientRect();
      const item = a.closest('li').getBoundingClientRect();
      const card = a.closest('li').querySelector('[data-sora-video-product]').getBoundingClientRect();
      return box.top >= card.bottom - 1 && box.bottom <= item.bottom + 1 &&
        box.left >= item.left - 1 && box.right <= item.right + 1 && box.height >= 40;
    }));
  assert.ok(trips.length && trips.every(Boolean), 'Each travel link needs its own target below the video card');
  row.videoTravelLinks = trips.length;
  const sizes = await input.evaluate(element => {
    const button = document.querySelector('[data-sora-search-clear]');
    const rect = node => {
      const { left, right, top, bottom, width, height } = node.getBoundingClientRect();
      return { left, right, top, bottom, width, height };
    };
    const input = rect(element);
    const style = getComputedStyle(element);
    const inputInsets = [style.paddingLeft, style.paddingRight, style.borderLeftWidth, style.borderRightWidth]
      .reduce((sum, value) => sum + Number.parseFloat(value), 0);
    return {
      input, clear: rect(button), usableTextWidth: input.width - inputInsets, inputFontSize: parseFloat(style.fontSize),
      viewportWidth: document.documentElement.clientWidth, documentWidth: document.documentElement.scrollWidth,
    };
  });
  Object.assign(row, sizes);
  const { input: field, clear, usableTextWidth, viewportWidth, documentWidth, inputFontSize } = sizes;
  const errors = [];
  if (field.width < 120 || usableTextWidth < 90) errors.push('input ' + field.width + 'px, visible text ' + usableTextWidth + 'px');
  if (field.height < 44 || clear.width < 44 || clear.height < 44) errors.push('touch area smaller than 44px');
  if (inputFontSize < 16) errors.push('search input text smaller than 16px');
  if (field.right > clear.left + 0.5) errors.push('input and clear overlap');
  if (field.left < 0 || clear.right > viewportWidth + 0.5) errors.push('controls exceed viewport');
  if (documentWidth > viewportWidth) errors.push('horizontal overflow ' + (documentWidth - viewportWidth) + 'px');
  assert.equal(errors.length, 0, errors.join(', '));
}

async function checkJourney(page, locale, row) {
  const progress = step => { if (verbose) console.log('  ' + step); };
  const rootUrl = new URL(base, origin).href;
  const soraVideoUrl = route(locale, 'sora/#video-jewelry');
  const finderUrl = route(locale, 'sora/#find-jewelry');
  // The old profile link encoded its fragment as part of the medium.
  const encoded = route(locale, 'sora/?utm_source=instagram&utm_medium=social%23video-jewelry');
  await openPage(page, route(locale, ''));
  await tap(page.locator('.hero-search-link'));
  await page.waitForURL(route(locale, 'objects/'));
  await expect(page.locator('#catalog-query')).toBeInViewport({ ratio: 1 });
  await openPage(page, encoded + '#find-jewelry');
  await expect(page.locator(searchControl)).toBeVisible();
  assert.equal(page.url(), encoded + '#find-jewelry');
  await openPage(page, encoded + '&utm_medium=social');
  await expect(page.locator(searchControl)).toBeVisible();
  assert.equal(new URL(page.url()).hash, '');
  await openPage(page, encoded);
  await page.waitForURL(encoded + '#video-jewelry');
  await tap(page.locator('[data-sora-video-language]'));
  const peer = locale === 'ja' ? 'en' : 'ja';
  await page.waitForURL(route(peer,'sora/#video-jewelry'));
  const motif = page.locator('[data-sora-motif="nakajima-tsuyayaka-red-urushi-ladybug-studs"]');
  await tap(motif);
  await page.waitForURL(route(peer, 'objects/nakajima-tsuyayaka-red-urushi-ladybug-studs/'));
  await expect(page.locator('h1')).toBeVisible();
  await openPage(page, rootUrl);
  const entry = page.locator('[data-entry-image]');
  await expect(entry.locator('figcaption')).toContainText('AI着用イメージ');
  await expect(entry.locator('figcaption')).toContainText('AI styling image');
  await entry.locator('img').evaluate(img => img.decode());
  await tap(page.locator('.entry-video-links a[lang="' + locale + '"]'));
  await page.waitForURL(soraVideoUrl);
  const video = page.locator('[data-sora-video-product]');
  const videoIds = await video.evaluateAll(links => links.map(link => link.dataset.soraVideoProduct));
  assert.ok(videoIds.length > 0 && videoIds.length < publishedIds.length);
  assert.equal(new Set(videoIds).size, videoIds.length, 'Video product links must be unique');
  for (const id of videoIds) assert.ok(publishedIds.includes(id), 'Video piece must be published: ' + id);
  row.videoProducts = videoIds.length;
  const firstVideo = await video.first().evaluate(link => link.href);
  await tap(video.first());
  await page.waitForURL(firstVideo);
  await expect(page.locator('h1')).toBeVisible();
  await page.goBack({ waitUntil: 'domcontentloaded' });
  await page.waitForURL(soraVideoUrl);
  await tap(page.locator('[data-sora-search-from-videos]'));
  await page.waitForURL(finderUrl);
  progress('Opened the video link and search section');

  const input = page.locator(searchControl);
  const clear = page.locator(clearControl);
  const count = page.locator('[data-sora-search-count]');
  const matching = page.locator(visibleResults);
  await tap(input);
  await expect(input).toBeFocused();
  const query = locale === 'ja' ? 'リトルティアーズ' : 'HARIO Little Tears';
  if (locale === 'ja') await page.keyboard.insertText(query);
  else await page.keyboard.type(query);
  await expect(input).toHaveValue(query);
  await expect(matching).toHaveCount(1);
  await expect(count).toContainText(locale === 'ja' ? '1点中 1点' : '1 of 1');
  const matchingLink = matching.locator(searchResult);
  await expect(matchingLink).toHaveAttribute('data-sora-search-product', example.id);
  await tap(matchingLink);
  await page.waitForURL(route(locale, 'objects/' + example.slug + '/'));
  await expect(page.locator('h1')).toBeVisible();
  await page.goBack({ waitUntil: 'domcontentloaded' });
  await page.waitForURL(finderUrl);
  progress('Found the product by typing and went to details and back');

  await tap(input);
  await page.keyboard.press('ControlOrMeta+a');
  await page.keyboard.type('zzzinvalidsora064');
  await expect(page.locator('[data-sora-search-empty]')).toBeVisible();
  await expect(matching).toHaveCount(0);
  if (locale === 'ja') await tap(clear);
  else {
    await page.keyboard.press('Tab');
    await expect(clear).toBeFocused();
    await page.keyboard.press('Enter');
  }
  await expect(input).toHaveValue('');
  await expect(input).toBeFocused();
  await expect(matching).toHaveCount(24);
  const more = page.locator('[data-sora-search-more]');
  await tap(more);
  await expect(matching).toHaveCount(Math.min(48, publishedIds.length));
  await expect(matching.nth(24).locator(searchResult)).toBeFocused();
  progress('Checked zero results, clearing and showing more pieces');

  const other = locale === 'ja' ? 'en' : 'ja';
  await tap(page.locator('a.language-switch'));
  await page.waitForURL(route(other, 'sora/#find-jewelry'));
  await expect(page.locator('html')).toHaveAttribute('lang', other);
  await expect(input).toBeVisible();
  row.searchProduct = example.id;
}

async function checkWithoutJavaScript(page, locale, row) {
  await openPage(page, route(locale, 'sora/#find-jewelry'));
  await expect(page.locator(searchControl)).toBeHidden();
  const list = page.locator('[data-sora-search-details]');
  // Native Playwright taps also work with page JavaScript disabled.
  await list.locator('summary').tap();
  const links = list.locator(searchResult);
  await expect(links.first()).toBeVisible();
  const items = await links.evaluateAll(nodes => nodes.map(link => ({ id: link.dataset.soraSearchProduct, href: link.href })));
  assert.deepEqual(items.map(item => item.id).sort(), publishedIds);
  assert.ok(items.every(item => item.href.startsWith(route(locale, 'objects/'))), 'All static links must use the local language and base path');
  await links.first().tap();
  await page.waitForURL(items[0].href);
  await expect(page.locator('h1')).toBeVisible();
  row.staticProductLinks = items.length;
}

async function checkCatalogSearch(page, locale, row) {
  const catalogUrl = route(locale, 'objects/#all-jewelry');
  const indexRequests = [];
  row.stage = 'open';
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.pathname.endsWith('/search-index.js')) indexRequests.push(url);
  });
  await openPage(page, catalogUrl);
  const input = page.locator('#catalog-query');
  const submit = page.locator('#object-filters button[type="submit"]');
  const resultsJump = page.locator('#catalog-results-link');
  const visibleCards = page.locator('#object-results > [data-product-card]:visible');
  await expect(input).toBeVisible();
  const inputArea = await input.boundingBox(), submitArea = await submit.boundingBox();
  assert.ok(inputArea && inputArea.height >= 44 && submitArea && submitArea.height >= 44);
  assert.equal(indexRequests.length, 0, 'Loading the list does not request the search index');

  const query = locale === 'ja' ? 'HARIO NETSHOP リトルティアーズ' : 'ハリオランプワークファクトリー Little Tears';
  await input.fill(query);
  row.stage = 'submit';
  await submit.click();
  await expect(page.locator('#result-count')).toHaveText(locale === 'ja' ? '1点' : '1 piece');
  await expect(visibleCards).toHaveCount(1);
  await expect(page.locator('#catalog-search-status')).toHaveText(locale === 'ja' ? '1点' : '1 piece');
  await expect(resultsJump).toBeVisible();
  await expect(resultsJump).toHaveAttribute('href', '#object-results');
  await expect(visibleCards.first()).toHaveAttribute('data-product-id', example.id);
  assert.equal(new URL(page.url()).searchParams.get('q'), query);
  assert.equal(indexRequests.length, 1);
  assert.equal(indexRequests[0].search, '', 'The search phrase stays in the browser');

  const prefecture = page.locator('#object-filters select[name="prefecture"]');
  row.stage = 'filters';
  await prefecture.selectOption('kyoto');
  await expect(page.locator('#empty-state')).toBeVisible();
  await expect(visibleCards).toHaveCount(0);
  await expect(resultsJump).toBeHidden();
  await prefecture.selectOption('tokyo');
  await expect(visibleCards.first()).toHaveAttribute('data-product-id', example.id);
  row.stage = 'reload';
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(input).toHaveValue(query);
  await expect(prefecture).toHaveValue('tokyo');
  await expect(visibleCards).toHaveCount(1);

  const translated = locale === 'ja' ? 'en' : 'ja';
  row.stage = 'language';
  await page.locator('a.language-switch').click();
  await expect(page.locator('html')).toHaveAttribute('lang', translated);
  await expect(input).toHaveValue(query);
  await expect(visibleCards.first()).toHaveAttribute('data-product-id', example.id);
  row.stage = 'reset';
  await page.locator('#object-filters button[type="reset"]').click();
  await expect(input).toHaveValue('');
  await expect(prefecture).toHaveValue('');
  await expect(page.locator('#result-count')).toContainText(String(publishedIds.length));
  assert.equal(new URL(page.url()).search, '');
  await expect(resultsJump).toBeHidden();
  await prefecture.selectOption('tokyo');
  await expect(resultsJump).toBeVisible();
  await tap(resultsJump);
  await expect(visibleCards.first()).toBeInViewport();
  await tap(visibleCards.first().locator('[data-card-detail]'));
  await expect(page.locator('[data-piece-detail-jump]')).toBeInViewport();
  const choices = page.locator('[data-choice-product]');
  assert.ok(await choices.count() >= 2);
  for (const choice of await choices.all()) {
    const figure = choice.locator('figure[data-type-choice-product]');
    await expect(figure).toHaveAttribute('data-type-choice-product', await choice.getAttribute('data-choice-product'));
    await expect(figure.locator('figcaption')).toHaveText(/\S/u);
    await figure.locator('img').scrollIntoViewIfNeeded();
    await figure.locator('img').evaluate(img => img.decode());
  }
  row.searchProduct = example.id;
  delete row.stage;
}

try {
  for (const engine of engines) {
    const browser = await (engine === 'webkit' ? webkit.launch() : chromium.launch(process.env.SORA_BROWSER ? {executablePath:process.env.SORA_BROWSER} : { channel: 'chrome' }));
    try {
      for (const locale of ['ja', 'en']) {
        for (const viewport of viewports) {
          const name = engine + ' ' + locale + ' ' + viewport.width + 'x' + viewport.height;
          await check(report.geometry, { name, engine, locale, ...viewport }, row =>
            withPage(browser, locale, viewport, name, page => measure(page, row), { touch: viewport.width < 800 || viewport.height < 500, timeout: 18000 }));
        }
        if (geometryOnly) continue;
        const viewport = { width: 390, height: 844 };
        const name = engine + ' ' + locale;
        await check(report.journeys, { name: name + ' touch and keyboard journey', engine, locale }, row =>
          withPage(browser, locale, viewport, row.name, page => checkJourney(page, locale, row)));
        await check(report.journeys, { name: name + ' static product links', engine, locale }, row =>
          withPage(browser, locale, viewport, row.name, page => checkWithoutJavaScript(page, locale, row), { javascript: false }));
        await check(report.journeys, { name: name + ' catalog search and filters', engine, locale }, row =>
          withPage(browser, locale, viewport, row.name, page => checkCatalogSearch(page, locale, row)));
      }
    } finally {
      await browser.close();
    }
  }
} catch (error) {
  report.failures.push({ name: 'Browser harness', message: error.message });
  console.error('FAIL Browser harness: ' + error.message);
} finally {
  server.closeAllConnections();
  await new Promise(done => server.close(done));
}
if (report.externalAttempts.length > 0) report.failures.push({ name: 'Blocked unexpected external attempts' });
if (report.pageErrors.length > 0) report.failures.push({ name: 'Unexpected JavaScript errors' });
report.completedAt = new Date().toISOString();
report.status = report.failures.length > 0 ? 'failed' : 'passed';
await mkdir(dirname(reportPath), { recursive: true });
await writeFile(reportPath, JSON.stringify(report, null, 2) + '\n');
console.log(report.status.toUpperCase() + ' SORA search: ' + report.geometry.length + ' widths and ' + report.journeys.length +
  ' journeys for ' + profile + ', ' + report.failures.length + ' failures, ' + report.externalAttempts.length + ' external attempts');
if (report.failures.length > 0) process.exitCode = 1;
