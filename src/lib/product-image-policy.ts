/** The restored listing predates the standalone illustration series. */
export function allowsStylingOnly(productId: string): boolean {
  return productId === 'hamamatsuya-18k-pierced';
}

export function isSoloImagePath(path: string): boolean {
  return /^images\/solo-[a-z0-9-]+-v\d+\.webp$/.test(path);
}
