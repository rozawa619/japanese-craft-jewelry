import test from 'node:test';
import assert from 'node:assert/strict';
import { checkPublicRedirects } from '../scripts/check-public-https.mjs';

test('both sites must redirect once to their own HTTPS path and encoded query', async () => {
  const calls: string[] = [];
  const results = await checkPublicRedirects(async (url: URL) => {
    calls.push(url.href);
    return url.protocol === 'http:' ? { status: 301, location: [url.href.replace('http:', 'https:')] }
      : { status: 200, location: [] };
  });
  assert.equal(new Set(calls).size, 16);
  assert.equal(results.length, 8);
  assert.ok(results.every(row => row.passed));
  assert.ok(calls.includes('http://rozawa619.github.io/japanese-craft-jewelry/ja/sora/?transport-check=079&value=a%2Bb'));
});

test('wrong host, dropped query, ambiguous headers, temporary redirects and HTTPS errors fail closed', async () => {
  const rows = await checkPublicRedirects(async (url: URL) => {
    assert.ok(['soracraftjewelry.com', 'rozawa619.github.io'].includes(url.hostname));
    const target = url.href.replace('http:', 'https:');
    if (url.protocol === 'https:') {
      if (url.pathname.includes('objects')) throw new Error('unavailable');
      return { status: url.pathname.includes('privacy') ? 302 : 200, location: [] };
    }
    if (url.search) return { status: 301, location: [target.split('?')[0]] };
    if (url.pathname === '/') return { status: 301, location: ['https://other.invalid/'] };
    if (url.pathname === '/japanese-craft-jewelry/') return { status: 301, location: [target, target] };
    return { status: url.pathname.includes('objects') ? 301 : 302, location: [target] };
  });
  assert.ok(rows.every(row => !row.passed));
  assert.equal(rows.filter(row => row.https === null).length, 2);
  assert.ok(!JSON.stringify(rows).includes('other.invalid'));
});
