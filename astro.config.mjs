import { defineConfig } from 'astro/config';
import { resolve } from 'node:path';
import { cloudflareAnalyticsPolicy } from './scripts/lib/web-analytics-policy.mjs';
import { projectRoot, syncSiteData } from './scripts/lib/site-data.mjs';
try { process.loadEnvFile('.env'); } catch (error) { if (error.code !== 'ENOENT') throw error; }
syncSiteData();
const analytics = cloudflareAnalyticsPolicy();
const regionalData = ['prefectures', 'shared'].map(dir => resolve(projectRoot, 'src', 'data', dir).replaceAll('\\', '/') + '/');
export default defineConfig({
  site:process.env.PUBLIC_SITE_URL||undefined,
  base:process.env.PUBLIC_BASE_PATH||'/',
  trailingSlash:'always', output:'static', devToolbar:{enabled:false}, build:{format:'directory'},
  markdown: { syntaxHighlight: false },
  vite: {
    plugins: [{
      name: 'prefecture-data',
      configureServer(server) {
        server.watcher.on('all', (event, file) => {
          if (!['add', 'change', 'unlink'].includes(event) || !file.endsWith('.json')) return;
          if (!regionalData.some(directory => file.replaceAll('\\', '/').startsWith(directory))) return;
          try {
            syncSiteData();
          } catch (error) {
            server.config.logger.error(String(error));
            server.ws.send({ type: 'error', err: { message: String(error), stack: error.stack ?? '' } });
          }
        });
      },
    }],
  },
  security: {
    csp: {
      scriptDirective: { resources: analytics.scriptSources },
      directives: ["default-src 'self'", "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-src https://www.google.com/maps/embed", "connect-src " + analytics.connectSources.join(' '), "img-src 'self' data:", "font-src 'self'"],
    },
  },
});
