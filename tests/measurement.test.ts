import {test} from 'node:test';
import assert from 'node:assert/strict';
import {measurementFor, measurementPolicy, cloudflareAnalyticsPolicy} from '../scripts/lib/web-analytics-policy.mjs';
import {campaign, validChoice} from '../src/lib/measurement-client.mjs';

const env = {PUBLIC_SITE_URL:'https://soracraftjewelry.com', PUBLIC_PUBLISH_MODE:'public', PUBLIC_BASE_PATH:'/'};
const fixture = {measurementId:'G-' + '0'.repeat(10), approved:true};

test('GA4 has a separate review gate. No ID, invalid ID, preview and hosted copies stay off', () => {
  assert.equal(measurementFor({...env, PUBLIC_GA4_ID:fixture.measurementId}), 'G-TLG62XKWE5');
  assert.equal(measurementFor({...env, PUBLIC_GA4_ID:fixture.measurementId},{measurementId:'',approved:false}), null);
  assert.equal(measurementFor(env,{...fixture,approved:false}), null);
  for (const measurementId of ['','unknown','G-123456&x=y']) assert.equal(measurementFor(env,{...fixture,measurementId}),null);
  for (const changes of [{PUBLIC_BASE_PATH:'/not-root/'},{PUBLIC_SITE_URL:'https://rozawa619.github.io'},{PUBLIC_PUBLISH_MODE:'preview'}]) {
    assert.equal(measurementFor({...env,...changes}),null);
    assert.equal(measurementFor({...env,...changes},fixture),null);
    assert.deepEqual(measurementPolicy({...env,...changes},fixture),cloudflareAnalyticsPolicy({...env,...changes}));
  }
  assert.deepEqual(measurementPolicy(env),measurementPolicy(env,fixture));
  assert.deepEqual(measurementPolicy(env,{...fixture,approved:false}),cloudflareAnalyticsPolicy(env));
  assert.equal(measurementFor(env,fixture),fixture.measurementId);
  assert.deepEqual(measurementPolicy(env,fixture).connectSources,[
    env.PUBLIC_SITE_URL+'/cdn-cgi/rum','https://www.google-analytics.com/g/collect','https://region1.google-analytics.com/g/collect']);
});

test('only the Instagram profile accepts its old encoded video fragment', () => {
  const legacy = '?utm_source=instagram&utm_medium=social%23video-jewelry';
  for (const path of ['/ja/sora/','/en/sora/']) {
    assert.deepEqual(campaign(legacy+'&fbclid=private&utm_content=profile', path),
      {campaign_source:'instagram',campaign_medium:'social'});
    for (const v of [legacy+'x',legacy+'&utm_medium=social',legacy+'&utm_source=tiktok',
      legacy.replace('instagram','tiktok'),legacy.replace('%23','%2523')]) {
      assert.deepEqual(campaign(v,path), {});
    }
  }
  for (const path of ['/ja/','/en/objects/','/en/sora/details','/sora/']) {
    assert.deepEqual(campaign(legacy,path), {});
  }
});

test('no inherited map or advertising consent, expired, corrupt or future choice', () => {
  const now = Date.now();
  const choice = (at:number) => JSON.stringify({choice:'yes',at,v:1});
  for (const raw of ['','bad','null','{"choice":"allow","v":1}',choice(now+1),choice(now-30*86400000)]) assert.equal(validChoice(raw,now), null);
  assert.equal(validChoice(choice(now),now)?.choice,'yes');
});

test('only approved social dimensions survive, never an arbitrary campaign, duplicate source, query or tracking ID', () => {
  for (const source of ['instagram','tiktok','pinterest','threads']) {
    const base = '?utm_source='+source+'&utm_medium=social';
    assert.deepEqual(campaign(base+'&utm_campaign=sora_202612&utm_content=pin_17'),{campaign_source:source,campaign_medium:'social',campaign_name:'sora_202612',campaign_content:'pin_17'});
    assert.deepEqual(campaign(base+'&utm_campaign=private&utm_content=private&gclid=test&q=text'),{campaign_source:source,campaign_medium:'social'});
    assert.deepEqual(campaign(base+'&utm_source=instagram'),{});
  }
  assert.deepEqual(campaign('?utm_source=private&utm_medium=social'),{});
});
