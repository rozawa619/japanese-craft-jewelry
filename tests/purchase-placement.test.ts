import assert from 'node:assert/strict';
import test from 'node:test';
import {catalog} from '../src/lib/catalog.ts';
import {linkSchema} from '../src/lib/schema.ts';
import {resolvePurchaseLink} from '../src/lib/purchase-placement.ts';
import {validateMarketRetailerAnchor} from '../scripts/market-link-policy.mjs';

function example(id='hirose-edo-embroidery-pink-flower-studs') {
  const product={...catalog.products.find(p=>p.id===id)!,availability:'in_stock' as const};
  const link=linkSchema.parse({...catalog.links.find(l=>l.productId===id),programId:'example',
    applicationStatus:'approved',affiliateUrl:'https://tracking.example.org/test',affiliateLinkVerifiedAt:'2026-12-15',
    affiliatePlacement:{enabled:true,market:'japan',locales:['ja']}});
  const program={...catalog.programs[0],id:'example',merchantIds:[link.merchantId],
    applicationStatus:'approved' as const,affiliateAllowedHosts:['tracking.example.org']};
  const source={...catalog,products:[product],links:[link],programs:[program]};
  return {source,link,resolve:(locale:'ja'|'en'='ja',publicRoot=true)=>resolvePurchaseLink(link,source,locale,publicRoot)};
}

test('shared official URL remains ordinary outside the approved Japanese placement',()=>{
  const {source,link,resolve}=example();
  assert.equal(resolve()?.href,link.affiliateUrl);
  assert.equal(resolve()?.rel,'sponsored noopener noreferrer');
  for (const fallback of [resolve('en'),resolve('ja',false)]) {
    assert.equal(fallback?.href,link.officialProductUrl);
    assert.equal(fallback?.sponsored,false);
  }
  const attrs={href:link.affiliateUrl,'data-market-link-id':link.id,'data-purchase-market':'japan','data-sponsored':'true',rel:'sponsored noopener noreferrer'};
  assert.equal(validateMarketRetailerAnchor(attrs,'ja',source,true).valid,true);
  assert.equal(validateMarketRetailerAnchor(attrs,'ja',source,false).valid,false);
  assert.equal(validateMarketRetailerAnchor(attrs,'en',source,true).valid,false);
  link.affiliatePlacement!.locales.push('en');
  assert.equal(resolve('en')?.sponsored,true);
});

test('missing, inactive, wrong-market, stale approval and invalid tracking destinations fail closed',()=>{
  for(const change of [
    {affiliatePlacement:undefined},{affiliatePlacement:{enabled:false,market:'japan',locales:['ja']}},
    {affiliatePlacement:{enabled:true,market:'international',locales:['ja']}},
    {applicationStatus:'paused'},{affiliateUrl:null},{affiliateLinkVerifiedAt:null},{affiliateLinkVerifiedAt:'2999-01-01'},
    {affiliateUrl:'https://tracking.example.org.other.example/path'}, {id:'other-product-link'},
  ]){
    const {link,resolve}=example();
    Object.assign(link,change);
    assert.equal(resolve()?.href,link.officialProductUrl);
    assert.equal(resolve()?.sponsored,false);
  }
  const {link,resolve,source}=example();
  Object.assign(source.programs[0],{applicationStatus:'paused'});
  assert.equal(resolve()?.sponsored,false);
  link.officialProductUrl=null;
  assert.equal(resolve(),null);
});

test('no buy action for catalogue, reservation, sold out, unconfirmed or draft items',()=>{
  for (const id of ['maruyama-clip-c','shimadzu-satsuma-kiriko-hikari-l-pendant']) {
    assert.equal(example(id).resolve()?.sponsored,false);
  }
  for(const change of [{availability:'listed'},{availability:'out_of_stock'},{availability:'unknown'},{publishStatus:'draft'}]){
    const {source,resolve}=example();
    Object.assign(source.products[0],change);
    assert.equal(resolve()?.sponsored,false);
  }
});

test('placement must explicitly name the enabled state, market and unique allowed languages',()=>{
  const {link}=example();
  for(const invalid of [{enabled:true},{market:'japan',locales:['ja']},{enabled:true,market:'japan',locales:[]},
    {enabled:true,market:'japan',locales:['ja','ja']},{enabled:true,market:'japan',locales:['*']}]){
    assert.equal(linkSchema.safeParse({...link,affiliatePlacement:invalid}).success,false);
  }
});
