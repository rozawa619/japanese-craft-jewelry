// Operator-run check. Never follow redirects or accept arbitrary destinations.
import { lookup } from 'node:dns/promises';
import http from 'node:http';
import https from 'node:https';
import { createPinnedLookup } from './lib/safe-outbound.ts';

const hosts = ['soracraftjewelry.com/', 'rozawa619.github.io/japanese-craft-jewelry/'];
const paths = ['', 'ja/sora/?transport-check=079&value=a%2Bb', 'en/privacy/',
  'ja/objects/bansan-kiryu-embroidered-tassel-earrings/'];

async function headers(url) {
  const protocol = url.protocol === 'https:' ? https : http;
  const signal = AbortSignal.timeout(15000);
  const addresses = await lookup(url.hostname, { all: true });
  const agent = new protocol.Agent({ keepAlive: false, proxyEnv: {} });
  try {
    return await new Promise((resolve, reject) => {
      const req = protocol.get(url, {
        agent, signal, lookup: createPinnedLookup(url.hostname, addresses),
        headers: { 'User-Agent': 'SORA-Public-Transport-Check/1' }
      }, res => {
        resolve({ status: res.statusCode, location: res.headersDistinct.location ?? [] });
        res.destroy();
      });
      req.on('error', reject);
    });
  } finally {
    agent.destroy();
  }
}

export async function checkPublicRedirects(read = headers) {
  const results = [];
  for (const host of hosts) {
    for (const path of paths) {
      const target = 'https://' + host + path;
      const [plain, secure] = await Promise.all(['http:', 'https:'].map(async scheme => {
        try { return await read(new URL(scheme + '//' + host + path)); }
        catch { return { status: null, location: [] }; }
      }));
      const exact = plain.location.length === 1 && plain.location[0] === target;
      results.push({ target, http: plain.status, https: secure.status,
        location: exact ? 'exact' : plain.location.length ? 'unexpected' : 'absent',
        passed: plain.status === 301 && exact && secure.status === 200 });
    }
  }
  return results;
}

if (import.meta.main) {
  const checkedAt = new Date().toISOString();
  const results = await checkPublicRedirects();
  console.log(JSON.stringify({ checkedAt, results }, null, 2));
  if (results.some(row => !row.passed)) process.exitCode = 1;
}
