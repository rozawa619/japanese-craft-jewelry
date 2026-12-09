import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { lstatSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertPlainPath } from './source-export.mjs';
import { productViews } from './site-data-layout.mjs';

export const projectRoot = fileURLToPath(new URL('../../', import.meta.url));

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
function read(file) {
  assert.ok(lstatSync(file).isFile(), 'Expected a regular JSON file: ' + file);
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (error) {
    throw new Error(`Cannot read ${file}: ${error.message}`, { cause: error });
  }
}
const getJsonFiles = directory => readdirSync(directory, { withFileTypes: true })
  .filter(entry => entry.name.endsWith('.json')).map(entry => {
    assert.ok(entry.isFile(), `Expected a regular JSON file: ${resolve(directory, entry.name)}`);
    return entry.name;
  }).sort();

export function writeSiteJson(file, value) {
  const contents = JSON.stringify(value, null, 2) + '\n';
  assertPlainPath(file);
  mkdirSync(dirname(file), { recursive: true });
  try {
    if (readFileSync(file, 'utf8') === contents) return;
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const temporary = file + '.' + randomUUID() + '.tmp';
  try {
    writeFileSync(temporary, contents, { flag: 'wx' });
    renameSync(temporary, file);
  } finally {
    rmSync(temporary, { force: true });
  }
}

function addRecord(index, id, value, path) {
  assert.match(id, idPattern, `Invalid record ID in ${path}`);
  assert.ok(!index.has(id), `Duplicate ID ${id} in ${path}`);
  index.set(id, value);
}

function inCatalogOrder(index, previousIds) {
  const newIds = new Set(index.keys());
  const original = previousIds.filter(id => newIds.delete(id));
  return [...original, ...newIds].map(id => index.get(id));
}

function readProviders(directory, prefectureCode, indexes) {
  for (const name of ['makers', 'stores']) {
    const path = resolve(directory, name + '.json');
    for (const provider of read(path)) {
      assert.equal(provider.municipalityCode?.slice(0, 2), prefectureCode, `Municipality and folder differ for ${provider.record.id} in ${path}`);
      if (prefectureCode) assert.match(provider.municipalityCode, /^\d{5}$/, `Invalid municipality in ${path}`);
      addRecord(indexes[name], provider.record.id, provider, path);
    }
  }
}

export function readProductRecords(directory, owner) {
  const products = resolve(directory, 'products');
  assertPlainPath(products);
  return getJsonFiles(products).map(filename => {
    const path = resolve(products, filename);
    const bundle = read(path);
    const { product, links, purchaseEvidence, visit } = bundle;
    assert.ok(product && idPattern.test(product.id), `Product ID is required: ${path}`);
    assert.equal(filename, product.id + '.json', `File name must equal product.id: ${path}`);
    assert.equal(product.prefectureIds?.[0], owner, `The first prefecture ID determines the folder: ${path}`);
    for (const entry of [...(links ?? []), purchaseEvidence, visit].filter(Boolean)) {
      assert.equal(entry.productId, product.id, `Linked product ID does not match ${path}`);
    }
    return { path, bundle };
  });
}

/** Compile the tracked regional records into the legacy read models for Astro and CLI checks. */
export function collectSiteData(root = projectRoot) {
  const data = resolve(root, 'src/data');
  const shared = resolve(data, 'shared');
  assertPlainPath(shared);
  const readShared = name => read(resolve(shared, `${name}.json`));
  const order = readShared('catalog-order');
  const nationwide = read(resolve(data, 'japan-map-geometry.json')).prefectures;
  const prefecturesPath = resolve(data, 'prefectures');
  const prefectureIds = nationwide.map(({ id }) => id);
  const actualFolders = readdirSync(prefecturesPath, { withFileTypes: true }).filter(entry => !entry.isFile()).map(entry => entry.name).sort();
  assert.deepEqual(actualFolders, [...prefectureIds].sort(), 'Prefecture folder names must match the national map');
  const products = new Map();
  const links = new Map();
  const providers = { makers: new Map(), stores: new Map() };
  const regions = {};
  const maps = {};
  const choices = {};

  function registerProducts(directory, owner) {
    for (const { path, bundle } of readProductRecords(directory, owner)) {
      addRecord(products, bundle.product.id, bundle, path);
      for (const link of bundle.links ?? []) addRecord(links, link.id, link, path);
    }
  }

  for (const { id, code } of nationwide) {
    const directory = resolve(prefecturesPath, id);
    assertPlainPath(directory);
    const region = read(resolve(directory, 'region.json'));
    assert.equal(region.prefecture.id, id, `Prefecture ID must match its folder: ${id}`);
    const map = read(resolve(directory, 'map.json'));
    assert.deepEqual(Object.keys(map.regions).sort(), region.areas.regions.map(area => area.id).sort(), `Area IDs and map shapes differ: ${id}`);
    regions[id] = region;
    maps[id] = map;
    choices[id] = region.choiceNotes;
    readProviders(directory, code.slice(3), providers);
    registerProducts(directory, id);
  }
  readProviders(shared, undefined, providers);
  registerProducts(shared, undefined);

  const productList = inCatalogOrder(products, order.products);
  const regionList = inCatalogOrder(new Map(Object.entries(regions)), order.prefectures);
  const makers = inCatalogOrder(providers.makers, order.makers);
  const stores = inCatalogOrder(providers.stores, order.stores);
  const lookup = (list, getKey, getValue) => Object.fromEntries(list.flatMap(entry => {
    const value = getValue(entry);
    return value === undefined ? [] : [[getKey(entry), value]];
  }));
  const productLookup = field => lookup(productList, entry => entry.product.id, entry => entry[field]);
  const productRows = field => inCatalogOrder(new Map(Object.entries(productLookup(field))), order[field]);
  const group = side => Object.fromEntries(order[side].map(id => [id, regions[id].areas]));

  return {
    'catalog.json': {
      prefectures: regionList.map(entry => entry.prefecture),
      ...readShared('catalog'),
      makers: makers.map(entry => entry.record),
      links: inCatalogOrder(links, order.links),
      products: productList.map(entry => entry.product),
    },
    'translations/ja.json': {
      ...readShared('ja'),
      products: productLookup('ja'),
      prefectures: lookup(regionList, entry => entry.prefecture.id, entry => entry.ja),
      makers: lookup(makers, entry => entry.record.id, entry => entry.ja),
    },
    'visits.json': { stores: stores.map(entry => entry.record), products: productRows('visit') },
    'purchase-evidence.json': { products: productRows('purchaseEvidence') },
    'prefecture-map-locations.json': {
      makers: lookup(makers, entry => entry.record.id, entry => entry.municipalityCode),
      stores: lookup(stores, entry => entry.record.id, entry => entry.municipalityCode),
    },
    'prefecture-region-maps.json': { ...readShared('map-credit'), maps },
    'prefecture-regions-east.json': group('east'),
    'prefecture-regions-west.json': group('west'),
    'region-choice-notes.json': choices,
    ...Object.fromEntries(Object.entries(productViews).map(([file, field]) => [file, productLookup(field)])),
  };
}

export function syncSiteData(root = projectRoot) {
  const views = collectSiteData(root);
  for (const [name, value] of Object.entries(views)) writeSiteJson(resolve(root, 'src/data', name), value);
}
