import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {join} from 'node:path';
import {featureCollections,featureItems} from '../src/lib/feature-collections.ts';
import {cityBuyingGuideFor} from '../src/lib/city-buying-guides.ts';

const dist = process.env.CHECK_DIST_DIR || 'dist';
const base = process.env.PUBLIC_BASE_PATH || '/';
const origin = process.env.PUBLIC_SITE_URL;
const preview = process.env.PUBLIC_PUBLISH_MODE !== 'public';
const locales = ['ja','en'];
const load = route => readFileSync(join(dist,route,'index.html'),'utf8');
const sitemap = readFileSync(join(dist,'sitemap.xml'),'utf8');
const locations = xml => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>match[1].replaceAll('&amp;','&'));
const urls = new Set(locations(sitemap));
const featureUrls = featureCollections.flatMap(feature=>locales.map(locale=>origin+base+locale+'/'+feature.route));
let comparisons = 0;
let cityGuides = 0;
let quickChoices = 0;
let visitNotes = 0;

for (const locale of locales) {
  for (const feature of featureCollections) {
    const route = locale+'/'+feature.route;
    const html = load(route);
    const href = prefix => 'href="'+base+locale+'/'+prefix+'"';
    const picks = featureItems(feature,locale);
    assert.ok(picks.length>=5,'Missing carefully sourced products in '+route);
    assert.ok(html.includes(href('objects/')) && html.includes('class="breadcrumbs"'),route);
    const expectedChoices = picks.filter(pick => pick.quickChoice).map(({product}) => `piece-${product.id}`);
    assert.ok(expectedChoices.length>0,route+' missing a quick choice');
    const renderedChoices = [...html.matchAll(/<a\b[^>]*\bdata-feature-quick-choice\b[^>]*\bhref="#([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(renderedChoices,expectedChoices,route+' quick choices must link to eligible items');
    quickChoices += renderedChoices.length;
    for (const {product} of picks) {
      assert.ok(html.includes('data-feature-product="'+product.id+'"'),route+' missing '+product.id);
      assert.ok(html.includes('id="piece-'+product.id+'"'),route+' missing comparison anchor');
      assert.ok(html.includes(href('objects/'+product.slug+'/')));
      assert.ok(load(locale+'/objects/'+product.slug+'/').includes(href(feature.route)),product.id+' missing return path');
    }
    assert.equal(html.includes('rel="canonical"'),!preview,route);
    if (preview) assert.match(html,/<meta name="robots" content="noindex, nofollow"/);
    else {
      assert.ok(urls.has(origin+base+route),route+' missing from sitemap');
      assert.ok(html.includes('BreadcrumbList'),route+' missing structured breadcrumb');
      assert.ok(load(locale+'/').includes(href(feature.route)),route+' orphaned from home');
      assert.ok(load(locale+'/objects/').includes(href(feature.route)),route+' missing from list');
      assert.ok(feature.relatedCraftIds.some(id => {
        const file = join(dist,locale,'crafts',id,'index.html');
        return existsSync(file) && readFileSync(file,'utf8').includes(href(feature.route));
      }),route+' missing contextual craft link');
      assert.ok(feature.relatedPlaceIds.some(id => {
        const file = join(dist,locale,'places',id,'index.html');
        return existsSync(file) && readFileSync(file,'utf8').includes(href(feature.route));
      }),route+' missing contextual region link');
    }
    comparisons++;
  }
  for (const city of ['kyoto','tokyo','osaka']) {
    const html = load(locale+'/places/'+city+'/');
    const guide = cityBuyingGuideFor(city,locale);
    assert.ok(guide?.picks.length>=2,city+' needs checked products');
    assert.ok(html.includes('id="shops-and-pieces"'),city);
    assert.match(html,/<a\b[^>]*\bdata-city-guide-jump\b[^>]*\bhref="#shops-and-pieces"/);
    assert.equal([...html.matchAll(/\bdata-city-visit\b/g)].length,guide.picks.length,city+' visit notes');
    assert.ok(html.includes('data-city-shop-phrase'),city+' missing in-store phrase');
    for (const {product,visit} of guide.picks) {
      assert.ok(html.includes('data-city-guide-product="'+product.id+'"'),city+' missing '+product.id);
      const productRoute = locale+'/objects/'+product.slug+'/';
      const visitAnchor = 'official-and-visit-'+product.id;
      const productHtml = load(productRoute);
      assert.ok(html.includes('href="'+base+productRoute+'#'+visitAnchor+'"'));
      assert.ok(productHtml.includes('id="'+visitAnchor+'"'));
      assert.ok(productHtml.includes(base+locale+'/places/'+city+'/#shops-and-pieces'));
      assert.ok(html.includes('href="'+visit.sourceUrl.replaceAll('&','&amp;')+'"'));
      assert.ok(html.includes('datetime="'+visit.checkedOn+'"'));
      visitNotes++;
    }
    cityGuides++;
  }
  assert.doesNotMatch(load(locale+'/places/hokkaido/'),/data-city-guide-jump|id="shops-and-pieces"/);
}

assert.ok([...urls].every(url=>!/(?:\/ko\/|\/zh-Hant\/|japanese-hair-ornaments)/u.test(url)));
for (const locale of locales) assert.ok(!existsSync(join(dist,locale,'jewelry','japanese-hair-ornaments')));
for (const locale of ['ko','zh-Hant','zh-hant']) assert.ok(!existsSync(join(dist,locale)));
assert.ok(!existsSync(join(dist,'docs','research','overseas-084','locale-preview','index.html')));
if (preview) assert.equal(urls.size,0);
if (!preview && process.env.CHECK_BASELINE_SITEMAP) {
  const baseline = new Set(locations(readFileSync(process.env.CHECK_BASELINE_SITEMAP,'utf8')));
  assert.deepEqual([...baseline].filter(url=>!urls.has(url)),[],'Existing public sitemap URLs are missing');
  assert.deepEqual([...urls].filter(url=>!baseline.has(url)).sort(),featureUrls.sort(),'Unexpected sitemap additions');
  console.log('Sitemap: '+baseline.size+' retained, '+featureUrls.length+' added, '+urls.size+' total');
}
console.log(JSON.stringify({profile:preview?'preview':base,comparisons,cityGuides,quickChoices,visitNotes}));
