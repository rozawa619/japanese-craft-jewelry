import type { Catalog, Product, RetailerLink } from './schema.ts';
import type { Locale } from './i18n.ts';
import { isAllowedDestination, policyForLink, resolveRetailerLink, safeHttps } from './affiliate.ts';
import { allowProductDestination, knownPurchaseEvidenceFor } from './purchase-evidence.ts';

// Storefront and reading language are independent. Cross-language references stay ordinary.
export function marketForLink(link: RetailerLink, product: Product) {
  if (link.locale === 'ja') return 'japan';
  if (product.priceCurrency && product.priceCurrency !== 'JPY') return 'international';
  return link.locale ? null : 'japan';
}

export function resolvePurchaseLink(link: RetailerLink, catalog: Catalog, locale: Locale, publicRoot: boolean) {
  if (!allowProductDestination(link.productId, link.id)) return null;
  const policy = policyForLink(link, catalog);
  const official = isAllowedDestination(link.officialProductUrl, policy.officialHosts);
  if (!official) return null;

  const placement = link.affiliatePlacement;
  if (publicRoot && placement?.enabled && placement.locales.includes(locale) &&
      (!link.locale || link.locale === locale) && safeHttps(link.affiliateUrl) !== official) {
    const product = catalog.products.find(p => p.id === link.productId);
    const evidence = knownPurchaseEvidenceFor(link.productId);
    if (product?.publishStatus === 'published' && product.availability === 'in_stock' &&
        product.merchantIds.includes(link.merchantId) && evidence?.kind === 'online-order' &&
        marketForLink(link, product) === placement.market &&
        (evidence.linkId === link.id || (placement.market === 'international' && link.locale === 'en'))) {
      const program = catalog.programs.find(p => p.id === link.programId);
      return resolveRetailerLink(link, program?.applicationStatus, policy);
    }
  }
  return resolveRetailerLink(link, undefined, policy);
}
