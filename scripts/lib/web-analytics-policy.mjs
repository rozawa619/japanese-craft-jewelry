// Only the confirmed custom-domain production build may receive Cloudflare's edge-injected beacon.
export const analyticsOrigin = 'https://soracraftjewelry.com';
export const analyticsScript = 'https://static.cloudflareinsights.com';
// Automatic injection on a proxied site sends to the same hostname, not the manual-embedding endpoint.
export const analyticsConnect = [analyticsOrigin + '/cdn-cgi/rum'];
// Source review only. A hosting variable cannot enable a Google integration.
/** @type {Readonly<{measurementId: string, approved: boolean}>} */
const googleReview = Object.freeze({measurementId: 'G-TLG62XKWE5', approved: true});
export function measurementFor(env, review = googleReview) {
  if (!cloudflareAnalyticsPolicy(env).enabled || review.approved !== true ||
      !/^G-[A-Z0-9]{6,20}$/.test(review.measurementId)) return null;
  return review.measurementId;
}
export function measurementPolicy(env = process.env, review = googleReview) {
  const policy = cloudflareAnalyticsPolicy(env);
  if (measurementFor(env, review)) {
    policy.scriptSources.push('https://www.googletagmanager.com/gtag/js');
    policy.connectSources.push('https://www.google-analytics.com/g/collect','https://region1.google-analytics.com/g/collect');
  }
  return policy;
}
export function cloudflareAnalyticsPolicy(env = process.env) {
  const enabled = env.PUBLIC_PUBLISH_MODE === 'public' &&
    env.PUBLIC_SITE_URL === analyticsOrigin &&
    (env.PUBLIC_BASE_PATH || '/') === '/';
  return {
    enabled,
    scriptSources: enabled ? ["'self'", analyticsScript] : ["'self'"],
    connectSources: enabled ? [...analyticsConnect] : ["'none'"],
  };
}
