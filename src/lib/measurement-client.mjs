// No import-time Google requests. Loaded by AnalyticsChoice only on a reviewed build.
const origin = 'https://soracraftjewelry.com';
const key = 'sora.analytics.v1';
const lifetime = 30 * 86400000;
const denied = {analytics_storage:'denied', ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};

export function validChoice(raw, now) {
  try {
    const entry = JSON.parse(raw);
    if (entry?.v === 1 && ['yes','no'].includes(entry.choice) &&
        Number.isSafeInteger(entry.at) && entry.at <= now && now - entry.at < lifetime) return entry;
  } catch { /* Broken or absent storage never opts anyone in. */ }
  return null;
}

export function campaign(search, pathname = '') {
  const params = new URLSearchParams(search);
  const read = name => params.getAll('utm_' + name).length === 1 ? params.get('utm_' + name) : '';
  const source = read('source');
  // Older profile links encoded the fragment inside the medium. Never forward that value.
  if ((pathname === '/ja/sora/' || pathname === '/en/sora/') &&
      source === 'instagram' && read('medium') === 'social#video-jewelry') {
    return {campaign_source:'instagram', campaign_medium:'social'};
  }
  if (!['instagram','tiktok','pinterest','threads'].includes(source) || read('medium') !== 'social') return {};
  const result = {campaign_source:source, campaign_medium:'social'};
  if (/^sora_20\d{2}(0[1-9]|1[0-2])$/.test(read('campaign'))) result.campaign_name = read('campaign');
  if (/^(profile|(?:reel|pin|story|post|video)_[0-9]{1,5})$/.test(read('content'))) result.campaign_content = read('content');
  return result;
}

export function initMeasurement(panel) {
  const {measurementId:id, page} = panel.dataset;
  if (location.origin !== origin || page !== origin + location.pathname ||
      !/^G-[A-Z0-9]{6,20}$/.test(id) || panel.dataset.ready || window.gtag || window.dataLayer) return;
  panel.dataset.ready = '1';
  const details = panel.querySelector('details');
  const status = panel.querySelector('[data-ga-status]');
  const ja = document.documentElement.lang === 'ja';
  let active = false, timer, temporary, choice;
  const read = () => {
    if (temporary) return validChoice(temporary, Date.now());
    try { return validChoice(localStorage.getItem(key), Date.now()); } catch { return null; }
  };
  const disable = 'ga-disable-' + id;
  function clearCookies() {
    for (const name of ['_ga','_ga_' + id.slice(2)]) {
      document.cookie = name + '=; Path=/; Max-Age=0; Secure; SameSite=Lax';
    }
  }
  function tag() { window.dataLayer.push(arguments); }
  const product = document.querySelector('[data-product-intro]')?.dataset;
  const language = {site_language:ja?'ja':'en'};
  const item = product ? {...language, product_id:product.objectId, prefecture:product.objectPrefecture, craft:product.objectCraft} : language;
  function start() {
    if (active) return;
    active = true;
    window[disable] = false;
    window.dataLayer = [];
    window.gtag = tag;
    tag('consent','default',denied);
    tag('consent','update',{...denied, analytics_storage:'granted'});
    const config = {
      send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false,
      cookie_domain:'none', cookie_expires:lifetime/1000, cookie_update:false,
      page_location:page, page_referrer:'', page_title:document.title,
      ...campaign(location.search, location.pathname)
    };
    // The remote tag can initialize before the per-stream config is read.
    // Set privacy, campaign and page-view defaults before the js command.
    tag('set',config);
    tag('js', new Date());
    tag('config',id,config);
    tag('event','page_view',item);
    if (product) tag('event','product_view',item);
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }
  function sync() {
    clearTimeout(timer);
    choice = read();
    panel.hidden = false;
    if (choice) details.open = false;
    const allow = choice?.choice === 'yes';
    status.textContent = !choice ? '' : allow ? (ja?'解析を許可しました。':'Analytics allowed.') :
      (ja?'解析を拒否しました。':'Analytics declined.');
    if (temporary) status.textContent += ja?' このページでのみ有効です。':' This page only.';
    if (allow) start();
    else {
      window[disable] = true;
      clearCookies();
      if (active) {
        active = false;
        tag('consent','update',denied);
        location.reload(); // Remove all Google listeners, including restored pages.
        return;
      }
    }
    if (choice) timer = setTimeout(sync, Math.min(2147483647, Math.max(1, choice.at + lifetime - Date.now())));
  }
  for (const button of panel.querySelectorAll('[data-choice]')) {
    button.addEventListener('click', () => {
      const raw = JSON.stringify({v:1,choice:button.dataset.choice,at:Date.now()});
      try { localStorage.setItem(key, raw); temporary = undefined; }
      catch {
        try { localStorage.removeItem(key); } catch { /* page only */ }
        temporary = raw;
      }
      sync();
      details.querySelector('summary').focus({preventScroll:true});
    });
  }
  const opener = document.querySelector('[data-analytics-open]');
  if (opener) {
    opener.hidden = false;
    opener.addEventListener('click', () => {
      details.open = true;
      details.querySelector('summary').focus({preventScroll:true});
    });
  }
  const maySend = () => active && read()?.choice === 'yes';
  document.addEventListener('submit', event => {
    if (event.target.id !== 'object-filters' || !maySend()) return;
    // Count the action once. Never send the query, filters or result URLs.
    if (event.target.querySelector('#catalog-query')?.value.trim()) tag('event','catalog_search',language);
  });
  document.addEventListener('change', event => {
    if (event.target.id === 'sora-search-input' && event.target.value.trim() && maySend()) tag('event','catalog_search',language);
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[data-market-link-id][data-purchase-market]');
    if (!link || !product || !maySend()) return;
    tag('event',link.dataset.sponsored === 'true' ? 'affiliate_click' : 'retailer_click',
      {...item, market:link.dataset.purchaseMarket === 'international' ? 'international' : 'japan'});
  });
  window.addEventListener('storage', event => {
    if (!event.key || event.key === key) { temporary = undefined; sync(); }
  });
  window.addEventListener('pageshow', sync);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
  sync();
}
if (typeof document !== 'undefined') {
  const panel = document.querySelector('[data-ga-settings]');
  if (panel) initMeasurement(panel);
}
