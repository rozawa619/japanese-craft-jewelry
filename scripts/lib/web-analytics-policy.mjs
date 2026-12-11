// Only the confirmed custom-domain production build may receive Cloudflare's edge-injected beacon.
export const analyticsOrigin = 'https://soracraftjewelry.com';
export const analyticsScript = 'https://static.cloudflareinsights.com';
// Automatic injection on a proxied site sends to the same hostname, not the manual-embedding endpoint.
export const analyticsConnect = [analyticsOrigin + '/cdn-cgi/rum'];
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
