const customSiteOrigin = 'https://soracraftjewelry.com';
const googleExampleIds = new Set(['ca-pub-0000000000000000', 'ca-pub-1234567890123456']);

/** Ownership verification metadata only. This never configures ad serving. */
export function adsenseVerificationId(env: Readonly<Record<string, string | undefined>>): string | undefined {
  if (env.PUBLIC_ADSENSE_VERIFICATION !== 'meta' ||
      env.PUBLIC_PUBLISH_MODE !== 'public' ||
      env.PUBLIC_SITE_URL !== customSiteOrigin ||
      (env.PUBLIC_BASE_PATH ?? '/') !== '/') return;

  const id = env.PUBLIC_ADSENSE_VERIFICATION_ID;
  if (id && /^ca-pub-[0-9]{16}$/.test(id) && !googleExampleIds.has(id)) return id;
}
