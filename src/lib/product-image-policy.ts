/** All published pieces need both a styling and a standalone illustration. */
export function allowsStylingOnly(_productId: string): boolean {
  return false;
}

export function isSoloImagePath(path: string): boolean {
  return /^images\/solo-[a-z0-9-]+-v\d+\.webp$/.test(path);
}
