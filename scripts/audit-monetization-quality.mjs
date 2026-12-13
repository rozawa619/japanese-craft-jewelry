// Read-only editorial triage for the site's generated Astro markup. No network or content thresholds.
import { globSync, readFileSync } from 'node:fs';
import { join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { photoPermissionReport } from './lib/photo-permissions.ts';
import { collectSiteData } from './lib/site-data.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = resolve(process.argv[2] || join(root, 'dist'));
const read = path => readFileSync(path, 'utf8');
const text = html => (html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const detailTypes = ['objects', 'crafts', 'places', 'makers', 'materials'];
const pages = [];
const external = new Set();
const suspiciousLinks = new Set();
const absoluteMediaPages = [];
let files = 0;
let noindex = 0;

// Compare editorial text alone so cards, source lists and standard disclosures cannot mask reuse.
function editorial(main, kind) {
  if (['objects', 'crafts', 'places'].includes(kind)) {
    return text(main.match(/<div class="prose"[^>]*>([\s\S]*?)<\/div>/)?.[1]);
  }
  if (['makers', 'materials'].includes(kind)) {
    const header = main.match(/<header class="page-heading"[^>]*>[\s\S]*?<\/h1>([\s\S]*?)<\/header>/)?.[1] || '';
    return [...header.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(m => text(m[1])).join(' ');
  }
  return text(main);
}

for (const file of globSync('**/*.html', { cwd: dist }).sort()) {
  files++;
  const html = read(join(dist, file));
  if (/<meta name="robots" content="[^"]*\bnoindex\b/i.test(html)) {
    noindex++;
    continue;
  }
  const route = '/' + file.split(sep).join('/').replace(/index\.html$/, '');
  const [, lang, family, slug] = route.split('/');
  const kind = slug && detailTypes.includes(family) ? family : 'other';
  const main = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] || '')
    .replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/g, '');
  const sources = main.match(/<ol class="source-list"[^>]*>([\s\S]*?)<\/ol>/)?.[1] || '';
  if (/<(?:img|video|source)\b[^>]*\s(?:src|srcset|poster)="[^"]*(?:https?:)?\/\//i.test(html)) absoluteMediaPages.push(route);
  for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    if (/^https:\/\//i.test(href) && URL.canParse(href)) external.add(href.replaceAll('&amp;', '&'));
    else if (!href.trim() || href === '#' || /^(?:https?:|\/\/)/i.test(href)) suspiciousLinks.add(route);
  }
  pages.push({
    route, lang, kind, slug,
    title: text(html.match(/<title>(.*?)<\/title>/s)?.[1]),
    description: html.match(/<meta name="description" content="([^"]*)"/)?.[1],
    main: text(main),
    copy: editorial(main, kind),
    lead: text(main.match(/<p class="purchase-standfirst"[^>]*>(.*?)<\/p>/s)?.[1]),
    choice: text(main.match(/<p data-decision-best-for\b[^>]*>(.*?)<\/p>/s)?.[1]),
    consideration: text(main.match(/<p data-decision-consider\b[^>]*>(.*?)<\/p>/s)?.[1]),
    guide: [...main.matchAll(/<article data-buying-question\b[^>]*>(.*?)<\/article>/gs)].map(m => text(m[1])).join(' '),
    alternatives: new Set([...main.matchAll(/\bdata-choice-product="([^"]+)"/g)].map(m => m[1])).size,
    hasSources: /<a\b/.test(sources),
    limited: /閲覧に制約あり|Access limited/.test(sources),
    caption: /<figcaption\b[^>]*>\s*(?:AIイメージ|AI image)\s*<\/figcaption>/.test(main),
  });
}

function repeated(rows, field) {
  const clusters = Object.values(Object.groupBy(rows.filter(row => row[field]), row => row[field]))
    .filter(group => group.length > 1).sort((a, b) => b.length - a.length);
  return {
    groups: clusters.length,
    pages: clusters.reduce((sum, group) => sum + group.length, 0),
    largest: clusters[0]?.length || 0,
    examples: clusters.slice(0, 10).map(group => group.slice(0, 2).map(row => row.route)),
  };
}

const report = {
  files, noindex, indexedCandidates: pages.length,
  emptyMain: pages.filter(p => !p.main).map(p => p.route),
  repeatedMain: repeated(pages, 'main'),
  uniqueHttpsLinks: external.size,
  suspectLinkPages: [...suspiciousLinks],
  absoluteMediaPages,
};
const catalog = collectSiteData()['catalog.json'];
const products = catalog.products.filter(p => p.publishStatus === 'published');
const publishedSlugs = new Set(products.map(p => p.slug));
const ledger = JSON.parse(read(join(root, 'docs/assets.json')));
const active = ledger.assets.filter(asset => asset.status === 'active');
report.ledger = {
  published: products.length, activeAssets: active.length,
  incompleteAssetRecords: active.filter(a => !a.rightsHolder || !a.permissionBasis || !a.checkedAt || !a.promptRecord).map(a => a.id),
  actualPhotos: photoPermissionReport(products.map(p => p.id), ledger.productPhotography),
};
for (const lang of ['ja', 'en']) {
  const local = pages.filter(p => p.lang === lang);
  const objects = local.filter(p => p.kind === 'objects');
  if (!objects.length) throw new Error('Expected public-mode bilingual product pages in ' + dist);
  const slugs = new Set(objects.map(p => p.slug));
  const summary = report[lang] = {
    pages: local.length, repeatedTitle: repeated(local, 'title'), repeatedDescription: repeated(local, 'description'),
    missingProductPages: products.filter(p => !slugs.has(p.slug)).map(p => p.slug),
    unexpectedProductPages: objects.filter(p => !publishedSlugs.has(p.slug)).map(p => p.route),
    missingProductCaption: objects.filter(p => !p.caption).map(p => p.route),
    repeatedLead: repeated(objects, 'lead'), repeatedChoice: repeated(objects, 'choice'),
    repeatedConsideration: repeated(objects, 'consideration'), repeatedGuide: repeated(objects, 'guide'),
    missingDecisionOrGuide: objects.filter(p => !p.lead || !p.choice || !p.consideration || !p.guide || p.alternatives < 2).map(p => p.route),
  };
  for (const [kind, rows] of Object.entries(Object.groupBy(local, p => p.kind))) {
    const ordered = rows.map(p => ({ route: p.route, chars: [...p.copy].length })).sort((a, b) => a.chars - b.chars);
    summary[kind] = {
      pages: rows.length, withSources: rows.filter(p => p.hasSources).length, limitedSources: rows.filter(p => p.limited).length,
      emptyCopy: rows.filter(p => !p.copy).map(p => p.route),
      copyMatchesDescription: rows.filter(p => p.copy && p.copy === p.description).length,
      repeatedCopy: repeated(rows, 'copy'), shortest: ordered[0], medianChars: ordered[Math.floor(rows.length / 2)].chars,
    };
  }
}
console.log(JSON.stringify(report, null, 2));
