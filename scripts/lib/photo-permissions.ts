type PhotoRecord = { productId: string; permissionStatus?: string };

// A ledger row is evidence about actual photography only. It never authorizes a public image.
export function photoPermissionReport(publishedIds: Iterable<string>, records: PhotoRecord[] = []) {
  const byId = new Map<string, string>();
  for (const { productId, permissionStatus } of records) {
    byId.set(productId, byId.has(productId) ? 'ambiguous' : permissionStatus || 'unknown');
  }
  const unlisted: string[] = [];
  const ambiguous: string[] = [];
  let unresolved = 0;
  for (const id of new Set(publishedIds)) {
    const status = byId.get(id);
    if (!status) unlisted.push(id);
    if (status === 'ambiguous') ambiguous.push(id);
    if (status !== 'approved') unresolved++;
  }
  return { unresolved, unlisted: unlisted.sort(), ambiguous: ambiguous.sort() };
}
