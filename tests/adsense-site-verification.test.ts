import test from 'node:test';
import assert from 'node:assert/strict';
import {adsenseVerificationId} from '../src/lib/adsense-site-verification.ts';

// A format fixture used only in these tests, not an account or publication setting.
const fixtureId = 'ca-pub-0234567890123401';
const customProduction = {
  PUBLIC_SITE_URL: 'https://soracraftjewelry.com',
  PUBLIC_BASE_PATH: '/',
  PUBLIC_PUBLISH_MODE: 'public',
};
const enabled = {
  ...customProduction,
  PUBLIC_ADSENSE_VERIFICATION: 'meta',
  PUBLIC_ADSENSE_VERIFICATION_ID: fixtureId,
};

test('Metadata requires both an explicit verification opt-in and a publisher ID', () => {
  assert.equal(adsenseVerificationId(customProduction), undefined);
  assert.equal(adsenseVerificationId({...enabled, PUBLIC_ADSENSE_VERIFICATION: undefined}), undefined);
  assert.equal(adsenseVerificationId({...enabled, PUBLIC_ADSENSE_VERIFICATION: 'true'}), undefined);
  assert.equal(adsenseVerificationId({...enabled, PUBLIC_ADSENSE_VERIFICATION_ID: undefined}), undefined);
  assert.equal(adsenseVerificationId(enabled), fixtureId);
  assert.equal(adsenseVerificationId({...enabled, PUBLIC_BASE_PATH: undefined}), fixtureId);
});

test('Verification is excluded from previews, legacy and alias hosts, and custom subpaths', () => {
  for (const origin of [
    'https://rozawa619.github.io', 'https://www.soracraftjewelry.com',
    'https://preview.example.invalid', 'http://soracraftjewelry.com',
    'https://soracraftjewelry.com.example.invalid', 'https://soracraftjewelry.com/?test=1',
  ]) assert.equal(adsenseVerificationId({...enabled, PUBLIC_SITE_URL: origin}), undefined);
  assert.equal(adsenseVerificationId({...enabled, PUBLIC_PUBLISH_MODE: 'preview'}), undefined);
  assert.equal(adsenseVerificationId({...enabled, PUBLIC_PUBLISH_MODE: undefined}), undefined);
  assert.equal(adsenseVerificationId({...enabled, PUBLIC_BASE_PATH: '/japanese-craft-jewelry/'}), undefined);
});

test('Verification rejects Google examples, malformed IDs, and HTML attribute content', () => {
  for (const id of [
    '', 'ca-pub-0000000000000000', 'ca-pub-1234567890123456', 'pub-0234567890123401',
    'ca-pub-023456789012340', 'ca-pub-02345678901234010', 'ca-pub-023456789012340x',
    ' '+fixtureId, fixtureId+'\n', fixtureId+'" /><script>',
  ]) assert.equal(adsenseVerificationId({...enabled, PUBLIC_ADSENSE_VERIFICATION_ID: id}), undefined);
});
