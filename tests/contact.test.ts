import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { contact, dedicatedContact } from '../src/config/contact.ts';

test('contact accepts only a single plain Gmail mailbox and rejects headers and redirects', () => {
  // In-memory syntax fixture only. Never loaded into site configuration.
  const address = ['fixture.only', 'gmail.com'].join('@');
  assert.deepEqual(dedicatedContact(address), { address, href: 'mailto:' + address });
  for (const bad of [
    '', ' ', 'test@example.invalid', 'mailto:' + address, ' ' + address,
    address + '\n', address + '?bcc=hidden', address + '#fragment',
    address + '%0d%0a', address + ',second', address + '.invalid',
    address.replace('.', '..'), address.replace('@', '+tag@'),
    'x'.repeat(31) + '@gmail.com', 'x@gmail.com'
  ]) assert.equal(dedicatedContact(bad), null);
});

test('Contact does not fall back to an unreviewed email or public issue tracker', () => {
  const config = readFileSync(new URL('../src/config/contact.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(config, /process\.env|import\.meta\.env/);
  const approved = config.match(/const approvedGmail: string = '([^']*)'/)?.[1];
  assert.notEqual(approved, undefined);
  if (approved) assert.equal(contact?.address, approved);
  else assert.equal(contact, null);
});

for (const lang of ['en', 'ja']) {
  const policy = (slug: string) => readFileSync(new URL('../src/content/policies/' + (lang === 'ja' ? 'ja/' : '') + slug + '.md', import.meta.url), 'utf8');
  test(lang + ' Contact covers the five request types, seller boundaries and personal data minimization', () => {
    const body = policy('contact');
    assert.match(body, /publishStatus: "published"/);
    assert.doesNotMatch(body, /@|mailto:|github|issues\/new/i);
    const topics = lang === 'ja'
      ? [/訂正依頼/, /著作権・商標・画像/, /工房・店舗からの掲載依頼/, /広告・アフィリエイト・企業提携/, /プライバシー/, /配送.*返品.*販売店/, /決済情報.*送らない/]
      : [/corrections/, /Copyright, trademarks and images/, /Workshop and store listings/, /Advertising, affiliate programs and corporate partnerships/, /Privacy/, /shipping.*returns.*retailer/, /leave out.*payment information/];
    for (const topic of topics) assert.match(body, topic);
    assert.ok(body.includes('../privacy/'));
    assert.ok(policy('privacy').includes('../contact/'));
  });
  test(lang + ' About and selection distinguish editorial guidance, AI images and commercial interests', () => {
    const about = policy('about');
    for (const text of ['SORA', 'AI', '../contact/', '../editorial-policy/', '../affiliate-disclosure/']) assert.ok(about.includes(text), text);
    const editorial = policy('editorial-policy');
    for (const text of lang === 'ja' ? ['公式', 'AI', '紹介料', '許諾'] : ['official', 'AI', 'referral fee', 'permission']) assert.ok(editorial.includes(text), text);
    assert.match(policy('affiliate-disclosure'), lang === 'ja' ? /提携とリンクを確認/ : /partnership and link have been confirmed/);
  });
}
