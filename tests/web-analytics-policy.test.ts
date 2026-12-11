import test from 'node:test';
import assert from 'node:assert/strict';
import {cloudflareAnalyticsPolicy} from '../scripts/lib/web-analytics-policy.mjs';

test('only the exact custom-domain production root can allow analytics',()=>{
 const production={PUBLIC_SITE_URL:'https://soracraftjewelry.com',PUBLIC_PUBLISH_MODE:'public',PUBLIC_BASE_PATH:'/'};
 assert.deepEqual(cloudflareAnalyticsPolicy(production),{enabled:true,scriptSources:["'self'",'https://static.cloudflareinsights.com'],connectSources:['https://soracraftjewelry.com/cdn-cgi/rum']});
 for(const env of [{},{...production,PUBLIC_PUBLISH_MODE:'preview'},{...production,PUBLIC_SITE_URL:'https://rozawa619.github.io',PUBLIC_BASE_PATH:'/japanese-craft-jewelry/'},{...production,PUBLIC_SITE_URL:'https://soracraftjewelry.com.evil.example'},{...production,PUBLIC_SITE_URL:'http://soracraftjewelry.com'},{...production,PUBLIC_SITE_URL:'https://www.soracraftjewelry.com'},{...production,PUBLIC_BASE_PATH:'/test/'},{...production,PUBLIC_SITE_URL:'https://soracraftjewelry.com/ja/'}]){
  assert.deepEqual(cloudflareAnalyticsPolicy(env),{enabled:false,scriptSources:["'self'"],connectSources:["'none'"]});
 }
});
