import test from 'node:test';
import { existsSync,readFileSync } from 'node:fs';
import {collectSiteData} from '../scripts/lib/site-data.mjs';
import assert from 'node:assert/strict';
import { photoPermissionReport } from '../scripts/lib/photo-permissions.ts';

test('photo review starts from published products and includes gaps in the ledger', () => {
  const result = photoPermissionReport(['present', 'absent', 'uncleared', 'unknown', 'absent'], [
    { productId: 'present', permissionStatus: 'approved' },
    { productId: 'uncleared', permissionStatus: 'not-obtained' },
    { productId: 'unknown' },
    { productId: 'retired', permissionStatus: 'not-obtained' },
  ]);
  assert.deepEqual(result, { unresolved: 3, unlisted: ['absent'], ambiguous: [] });
  assert.deepEqual(photoPermissionReport(['first']), { unresolved: 1, unlisted: ['first'], ambiguous: [] });
});

test('conflicting records do not clear a product or count it twice', () => {
  const rows = [
    { productId: 'piece', permissionStatus: 'not-obtained' },
    { productId: 'piece', permissionStatus: 'approved' },
  ];
  assert.deepEqual(photoPermissionReport(['piece'], rows), { unresolved: 1, unlisted: [], ambiguous: ['piece'] });
});

test('published items have one photo decision and every active illustration has a traceable source', () => {
  const ledger=JSON.parse(readFileSync(new URL('../docs/assets.json',import.meta.url),'utf8'));
  const catalog=collectSiteData()['catalog.json'];
  const ids=catalog.products.filter((p:{publishStatus:string})=>p.publishStatus==='published').map((p:{id:string})=>p.id);
  const result=photoPermissionReport(ids,ledger.productPhotography);
  assert.deepEqual(result.unlisted,[]);
  assert.deepEqual(result.ambiguous,[]);
  for(const row of ledger.productPhotography){
    assert.ok(row.rightsHolder && row.requiredAction && row.checkedAt && row.sourceUrl.startsWith('https://'),row.productId);
    if(row.permissionStatus!=='approved')assert.deepEqual(row.imageAssetIds,[],row.productId);
  }
  for(const a of ledger.assets){
    if(a.status!=='active')continue;
    assert.ok(a.kind.startsWith('AI-generated') && a.scope && a.rightsHolder && a.permissionBasis && a.checkedAt,a.id);
    for(const [file,prefix] of [[a.source,'public/images/'],[a.promptRecord,'docs/']]){
      assert.ok(file?.startsWith(prefix) && !file.includes('..') && existsSync(new URL('../'+file,import.meta.url)),a.id);
    }
  }
});
