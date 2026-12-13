import test from 'node:test';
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
