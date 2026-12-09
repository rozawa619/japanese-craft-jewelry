/** Generate local SVG geometry from MLIT's municipality boundaries and our regional memberships. */
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {createReadStream, createWriteStream} from 'node:fs';
import {mkdir, readFile, rename, stat} from 'node:fs/promises';
import {resolve} from 'node:path';
import {Readable} from 'node:stream';
import {pipeline} from 'node:stream/promises';
import {fileURLToPath} from 'node:url';
import {parseArgs} from 'node:util';
import {writeSiteJson} from './lib/site-data.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const cachePath = 'artifacts/prefecture-maps-048/archives';
const mapCreditPath = 'src/data/shared/map-credit.json';
const mlitSource = 'https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N03-2026.html';
const archivesUrl = 'https://nlftp.mlit.go.jp/ksj/gml/data/N03/N03-2026/';
const AS_OF = '2026-01-01';
const WIDTH = 480;
const STANDARD_HEIGHT = 340;
const INSET_HEIGHT = 402;
const QUANTIZATION = 40;
const POINT_STRIDE = 32768;
// Travel display scope excludes the six Northern Territories municipalities.
const excludedCodes = new Set(['01695', '01696', '01697', '01698', '01699', '01700']);
// The editorial membership uses each designated city's code. The N03 source
// supplies that city's polygons under individual ward codes.
const designatedCities = {
  '01100': '札幌市', '04100': '仙台市', '11100': 'さいたま市', '12100': '千葉市',
  '14100': '横浜市', '14130': '川崎市', '14150': '相模原市', '15100': '新潟市',
  '22100': '静岡市', '22130': '浜松市', '23100': '名古屋市', '26100': '京都市',
  '27100': '大阪市', '27140': '堺市', '28100': '神戸市', '33100': '岡山市',
  '34100': '広島市', '40100': '北九州市', '40130': '福岡市', '43100': '熊本市',
};

const {values: args} = parseArgs({options: {
  cache: {type: 'string', default: cachePath},
  output: {type: 'string'},
  group: {type: 'string', multiple: true},
  prefecture: {type: 'string'},
  download: {type: 'boolean', default: false},
  'index-only': {type: 'boolean', default: false},
  check: {type: 'boolean', default: false},
}});

const load = async path => JSON.parse(await readFile(resolve(root, path), 'utf8'));
const prefectures = (await load('src/data/japan-map-geometry.json')).prefectures;
const selected = prefectures.filter(prefecture => !args.prefecture || prefecture.id === args.prefecture);
assert.ok(selected.length, 'Unknown prefecture ' + args.prefecture);
assert.ok(!args.group || args.output, 'Custom --group files require a separate --output');
const regionDirectory = id => 'src/data/prefectures/' + id;
const groups = args['index-only'] ? {} : args.group
  ? Object.assign({}, ...await Promise.all(args.group.map(load)))
  : Object.fromEntries(await Promise.all(selected.map(async ({id}) => [id, (await load(regionDirectory(id)+'/region.json')).areas])));
if (!args['index-only'] && !args.prefecture) {
  assert.deepEqual(Object.keys(groups).sort(), prefectures.map(prefecture => prefecture.id).sort());
}
const explicitOutput = args.output || (args['index-only'] ? 'artifacts/prefecture-maps-048/official-municipality-index.json' : undefined);
const cache = resolve(root, args.cache);
const maps = {}, archives = {}, municipalities = [];

const fits = (path, name) => stat(path).then(info => info.isFile() && info.size > 0).catch(error => {
  if (error.code === 'ENOENT') return false;
  throw Error('Cannot read ' + name, {cause: error});
});
const recordHash = async path => {
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(path)) hash.update(chunk);
  return hash.digest('hex');
};

function bounds(ring) {
  const box = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x,y] of ring) {
    box[0] = Math.min(box[0], x);
    box[1] = Math.min(box[1], y);
    box[2] = Math.max(box[2], x);
    box[3] = Math.max(box[3], y);
  }
  return box;
}

function mergeBounds(boxes) {
  return bounds(boxes.flatMap(([left,top,right,bottom]) => [[left,top],[right,bottom]]));
}

function area(coordinates) {
  // Translate the origin to the first point to preserve precision on small islets.
  const [x0,y0] = coordinates[0];
  let sum = 0;
  for (let a = coordinates.length - 1, b = 0; b < coordinates.length; a = b++) {
    sum += (coordinates[a][0] - x0) * (coordinates[b][1] - y0) - (coordinates[b][0] - x0) * (coordinates[a][1] - y0);
  }
  return sum / 2;
}

function decode(archive, stamp, code) {
  const member = stamp + '.geojson';
  const payload = process.platform === 'win32'
    ? execFileSync('tar', ['-xOf', archive, member], {maxBuffer: 170_000_000})
    : execFileSync('unzip', ['-p', archive, member], {maxBuffer: 170_000_000});
  const data = JSON.parse(payload.toString('utf8'));
  assert.equal(data.type, 'FeatureCollection');
  const catalog = new Map();
  const features = [];
  for (const {properties, geometry} of data.features) {
    const {N03_001: prefecture, N03_002: subprefecture, N03_003: district, N03_004: city, N03_005: ward, N03_007: id} = properties;
    if (!id || id === code + '000' || excludedCodes.has(id)) continue;
    assert.match(id, new RegExp('^' + code + '[0-9]{3}$'));
    if (!catalog.has(id)) catalog.set(id, {code: id, prefecture, subprefecture, district, city, ward, name: (city || '') + (ward || '')});
    if (args['index-only']) continue;
    assert.ok(geometry.type === 'Polygon' || geometry.type === 'MultiPolygon', 'Unsupported geometry for ' + id);
    const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
    for (const rings of polygons) {
      const outer = rings[0];
      if (!outer || outer.length < 4) continue;
      const measure = Math.abs(area(outer));
      if (measure > 0) features.push({id, rings, measure, extent: bounds(outer)});
    }
  }
  return {catalog, features};
}

// Equal-size inset boxes have separate scales. Keep the busiest mainland in one large panel.
function insets(id) {
  switch (id) {
    case 'tokyo': return [
      {id: 'izu', label: {ja: '伊豆諸島', en: 'Izu Islands'}, includes: (_,region) => region === 'izu-islands'},
      {id: 'ogasawara', label: {ja: '小笠原諸島', en: 'Ogasawara'}, includes: code => code === '13421',
        visible: ([left,south]) => left > 140 && left < 143 && south > 26.4},
    ];
    case 'nagasaki': return [
      {id: 'goto', label: {ja: '五島', en: 'Gotō'}, includes: (_,region) => region === 'goto'},
      {id: 'iki', label: {ja: '壱岐', en: 'Iki'}, includes: (_,region) => region === 'iki'},
      {id: 'tsushima', label: {ja: '対馬', en: 'Tsushima'}, includes: (_,region) => region === 'tsushima'},
    ];
    case 'kagoshima': return [
      {id: 'kumage', label: {ja: '熊毛', en: 'Kumage'}, includes: (_,region) => region === 'kumage'},
      {id: 'amami', label: {ja: '奄美', en: 'Amami'}, includes: (_,region) => region === 'amami'},
      {id: 'mishima-toshima', label: {ja: '三島・十島', en: 'Mishima & Toshima'}, includes: code => code === '46303' || code === '46304'},
    ];
    case 'okinawa': return [
      {id: 'kume-kerama', label: {ja: '久米島・慶良間', en: 'Kume / Kerama'}, includes: (_,region) => region === 'kume-kerama'},
      {id: 'miyako', label: {ja: '宮古', en: 'Miyako'}, includes: (_,region) => region === 'miyako'},
      {id: 'yaeyama', label: {ja: '八重山', en: 'Yaeyama'}, includes: (_,region) => region === 'yaeyama',
        visible: ([,south]) => south < 25},
      {id: 'daito', label: {ja: '大東', en: 'Daitō'}, includes: (_,region) => region === 'daito',
        visible: ([,south]) => south > 25.7},
    ];
    default: return [];
  }
}

function chooseVisible(polygons) {
  const biggest = Math.max(...polygons.map(polygon => polygon.measure));
  return polygons.filter(polygon => polygon.measure >= biggest * 0.0008);
}

function makeProjector(extent, box) {
  const [left,south,right,north] = extent;
  const [x,y,width,height] = box;
  const longitudeScale = Math.cos((south + north) * Math.PI / 360);
  const spanX = (right - left) * longitudeScale;
  const spanY = north - south;
  const scale = Math.min(width / spanX, height / spanY);
  const offsetX = x + (width - spanX * scale) / 2;
  const offsetY = y + (height - spanY * scale) / 2;
  return ([longitude,latitude]) => [
    offsetX + (longitude - left) * longitudeScale * scale,
    offsetY + (north - latitude) * scale,
  ];
}

function encode([x,y]) {
  return Math.round(x * QUANTIZATION) + Math.round(y * QUANTIZATION) * POINT_STRIDE;
}

function point(vertex) {
  return [(vertex % POINT_STRIDE) / QUANTIZATION, Math.floor(vertex / POINT_STRIDE) / QUANTIZATION];
}

function turn(a,b,c) {
  const [ax,ay] = point(a), [bx,by] = point(b), [cx,cy] = point(c);
  return Math.atan2((bx - ax) * (cy - by) - (by - ay) * (cx - bx), (bx - ax) * (cx - bx) + (by - ay) * (cy - by));
}

// Each polygon has directed rings. Pairs of identical, reverse directed edges are
// shared municipal boundaries and disappear when their municipalities form one region.
function dissolve(polygons, project) {
  const edges = new Map();
  for (const polygon of polygons) {
    for (const [index, ring] of polygon.rings.entries()) {
      const scaled = ring.map(project);
      if ((area(scaled) < 0) === (index === 0)) scaled.reverse();
      const vertices = scaled.map(encode);
      for (let a = vertices.length - 1, b = 0; b < vertices.length; a = b++) {
        const from = vertices[a], to = vertices[b];
        if (from === to) continue;
        const reverse = to + ':' + from, key = from + ':' + to;
        const adjacent = edges.get(reverse);
        if (adjacent) {
          if (--adjacent.count === 0) edges.delete(reverse);
        } else {
          const old = edges.get(key);
          if (old) old.count++;
          else edges.set(key, {from, to, count: 1});
        }
      }
    }
  }
  const next = new Map();
  for (const {from,to,count} of edges.values()) {
    if (!next.has(from)) next.set(from, []);
    for (let i = 0; i < count; i++) next.get(from).push(to);
  }
  const rings = [];
  while (next.size) {
    const start = next.keys().next().value;
    const ring = [start];
    let current = start, previous = null;
    do {
      const targets = next.get(current);
      assert.ok(targets?.length, 'Region boundary has an open ring');
      let best = targets.length - 1;
      if (previous !== null && targets.length > 1) {
        // Keep a consistent interior turn at vertices touched by multiple rings.
        for (let i = 0; i < targets.length - 1; i++) {
          if (turn(previous, current, targets[i]) > turn(previous, current, targets[best])) best = i;
        }
      }
      const destination = targets.splice(best, 1)[0];
      if (!targets.length) next.delete(current);
      previous = current;
      current = destination;
      if (current !== start) ring.push(current);
    } while (current !== start);
    if (ring.length >= 3) rings.push(ring.map(point));
  }
  return rings;
}

function segmentDistanceSquared(p,a,b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  if (dx === 0 && dy === 0) return (p[0] - a[0]) ** 2 + (p[1] - a[1]) ** 2;
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy)));
  return (p[0] - a[0] - t * dx) ** 2 + (p[1] - a[1] - t * dy) ** 2;
}

function simplifyLine(points, toleranceSquared) {
  const first = points[0], last = points[points.length - 1];
  let keep = -1, maximum = toleranceSquared;
  for (let i = 1; i < points.length - 1; i++) {
    const distance = segmentDistanceSquared(points[i], first, last);
    if (distance > maximum) {
      keep = i;
      maximum = distance;
    }
  }
  if (keep < 0) return [first,last];
  return [...simplifyLine(points.slice(0,keep+1),toleranceSquared).slice(0,-1),...simplifyLine(points.slice(keep),toleranceSquared)];
}

function simplifyRing(ring) {
  let start = 0, split = 1;
  for (let i = 1; i < ring.length; i++) if (ring[i][0] < ring[start][0]) start = i;
  const ordered = [...ring.slice(start),...ring.slice(0,start)];
  for (let i = 2; i < ordered.length; i++) if (ordered[i][0] > ordered[split][0]) split = i;
  const a = simplifyLine(ordered.slice(0,split+1), 0.32 ** 2);
  const b = simplifyLine([...ordered.slice(split),ordered[0]], 0.32 ** 2);
  const result = [...a.slice(0,-1), ...b.slice(0,-1)];
  return result.length >= 3 ? result : ring;
}

function interiorCandidate(rings) {
  const dominant = rings[0];
  const [left,top,right,bottom] = bounds(dominant);
  function interiorScore(position) {
    let inside = false, edge = Infinity;
    for (const ring of rings) {
      for (let a = ring.length - 1, b = 0; b < ring.length; a = b++) {
        const p = ring[a], q = ring[b];
        if ((p[1] > position[1]) !== (q[1] > position[1]) &&
          position[0] < p[0] + (q[0] - p[0]) * (position[1] - p[1]) / (q[1] - p[1])) inside = !inside;
        edge = Math.min(edge, segmentDistanceSquared(position,p,q));
      }
    }
    return inside ? edge : -1;
  }
  let chosen = dominant[0], best = -1;
  for (let ix = 0; ix < 17; ix++) {
    for (let iy = 0; iy < 17; iy++) {
      const candidate = [left + (ix + 0.5) / 17 * (right - left), top + (iy + 0.5) / 17 * (bottom - top)];
      const score = interiorScore(candidate);
      if (score > best) {
        best = score;
        chosen = candidate;
      }
    }
  }
  return chosen;
}

const round = value => Math.round(value * 10) / 10;
const svgPath = rings => rings.map(ring => 'M' + ring.map(vertex => vertex.map(round).join(',')).join('L') + 'Z').join('');

function generate(prefecture, groups, catalog, features) {
  assert.ok(groups?.regions?.length > 1, 'Missing regions for ' + prefecture);
  const membership = new Map();
  const regions = {};
  for (const region of groups.regions) {
    assert.match(region.id,/^[a-z0-9-]+$/);
    assert.ok(!Object.hasOwn(regions,region.id), 'Duplicate region ' + region.id);
    regions[region.id] = {paths: [], label: null};
    const list = [...region.municipalityCodes];
    assert.ok(list.length, 'No municipalities for ' + prefecture + '/' + region.id);
    for (const code of list) {
      const sourceCodes = catalog.has(code)
        ? [code]
        : [...catalog.values()].filter(entry => entry.ward && designatedCities[code] === entry.city).map(entry => entry.code);
      assert.ok(sourceCodes.length, 'Unknown code ' + code + ' in ' + prefecture + '/' + region.id);
      for (const sourceCode of sourceCodes) {
        assert.ok(!membership.has(sourceCode), 'Duplicate membership for ' + sourceCode);
        membership.set(sourceCode, region.id);
      }
    }
  }
  const missing = [...catalog.values()].filter(municipality => !membership.has(municipality.code));
  assert.equal(missing.length, 0, 'Municipalities missing a region in ' + prefecture + ': ' + missing.map(municipality => municipality.code + ' ' + municipality.name).join(', '));

  const islandInsets = insets(prefecture);
  const height = islandInsets.length ? INSET_HEIGHT : STANDARD_HEIGHT;
  const main = {id: 'main'};
  const panels = [main, ...islandInsets.map(({id,label},index) => {
    const width = (WIDTH - 16) / islandInsets.length;
    return {id, label, box: [round(12 + index * width),270,round(width - 8),120]};
  })];
  const polygonsByPanel = Object.fromEntries(panels.map(panel => [panel.id, {}]));
  for (const polygon of features) {
    const region = membership.get(polygon.id);
    const inset = islandInsets.find(candidate => candidate.includes(polygon.id,region));
    if (inset?.visible && !inset.visible(polygon.extent)) continue;
    const panel = inset?.id || main.id;
    (polygonsByPanel[panel][region] ??= []).push(polygon);
  }
  const largest = new Map();
  for (const panel of panels) {
    const entries = Object.entries(polygonsByPanel[panel.id]).map(([region,polygons]) => [region,chooseVisible(polygons)]);
    assert.ok(entries.length, 'No polygons for ' + prefecture + ' panel ' + panel.id);
    const extent = mergeBounds(entries.flatMap(([,polygons]) => polygons.map(polygon => polygon.extent)));
    const frame = panel.box
      ? [panel.box[0] + 10,panel.box[1] + 24,panel.box[2] - 20,panel.box[3] - 32]
      : [16,14,WIDTH - 32,(islandInsets.length ? 262 : height) - 28];
    const project = makeProjector(extent,frame);
    for (const [region,polygons] of entries) {
      const rings = dissolve(polygons,project)
        .map(ring => ({ring,area: area(ring)}))
        .sort((a,b) => Math.abs(b.area) - Math.abs(a.area))
        .filter((r,index) => index === 0 || (r.area < 0 ? r.area <= -2 : r.area >= 0.2));
      assert.ok(rings.length, 'No rings for ' + prefecture + '/' + region);
      const simplified = rings.map(({ring}) => simplifyRing(ring));
      regions[region].paths.push({panelId: panel.id, d: svgPath(simplified)});
      if (rings[0].area > (largest.get(region) || 0)) {
        largest.set(region,rings[0].area);
        regions[region].label = interiorCandidate(simplified).map(round);
      }
    }
  }
  for (const [id,region] of Object.entries(regions)) {
    assert.ok(region.paths.length && region.label, 'Missing map for ' + prefecture + '/' + id);
  }
  return {width: WIDTH, height, panels, regions};
}

for (const prefecture of selected) {
  const code = prefecture.code.slice(-2);
  const stamp = 'N03-20260101_' + code;
  const filename = stamp + '_GML.zip';
  const url = archivesUrl + filename;
  const archive = resolve(cache, filename);
  if (!(await fits(archive, filename))) {
    assert.ok(args.download, 'Missing ' + filename + '. Use --download or provide the original archive in --cache.');
    await mkdir(cache,{recursive:true});
    const response = await fetch(url,{signal: AbortSignal.timeout(180000)});
    assert.ok(response.ok && response.body, 'MLIT download failed: ' + url + ' HTTP ' + response.status);
    await pipeline(Readable.fromWeb(response.body),createWriteStream(archive + '.part'));
    await rename(archive + '.part',archive);
  }
  const {catalog,features} = decode(archive,stamp,code);
  municipalities.push(...catalog.values());
  if (!args['index-only']) {
    maps[prefecture.id] = generate(prefecture.id,groups[prefecture.id],catalog,features);
    archives[code] = await recordHash(archive);
    console.log(prefecture.id + ': ' + catalog.size + ' municipalities, ' + Object.keys(maps[prefecture.id].regions).length + ' regions');
  }
}
const asset = args['index-only'] ? municipalities.sort((a,b) => a.code.localeCompare(b.code)) : {
  source: mlitSource,
  license: 'https://creativecommons.org/licenses/by/4.0/',
  asOf: AS_OF,
  archiveChecksums: archives,
  maps,
};
async function finish(relativePath, record) {
  const destination = resolve(root, relativePath);
  if (args.check) assert.deepEqual(await load(relativePath), record, 'Generated geometry differs: ' + relativePath);
  else writeSiteJson(destination, record);
  console.log((args.check ? 'Verified ' : 'Wrote ') + relativePath);
}
if (explicitOutput) {
  await finish(explicitOutput, asset);
} else {
  const {maps: regionalMaps, ...credit} = asset;
  if (args.prefecture) {
    const recorded = await load(mapCreditPath);
    const code = selected[0].code.slice(-2);
    assert.deepEqual(credit, {...recorded, archiveChecksums: {[code]: recorded.archiveChecksums[code]}}, 'Boundary source changed; rebuild all maps together');
  }
  for (const [id, map] of Object.entries(regionalMaps)) await finish(regionDirectory(id)+'/map.json', map);
  if (!args.prefecture) await finish(mapCreditPath, credit);
}
