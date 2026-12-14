# Cloudflare Web Analytics — 2026-12-11
User screenshots confirm custom-domain registration, successful Workers build, Search Console ownership, sitemap 2,020 discovered URLs and live test of /en/. These are user-provided observations, not a fresh full live audit. Legacy GitHub Pages remains separate. The user reported selecting the hostname without pressing Done. A subsequent read-only HTTP check found one versioned, integrity-tagged Cloudflare beacon in each of the live JA/EN home pages; this is evidence of injection, not evidence of the dashboard setting, EU exclusion, successful RUM delivery or analytics data.

## Design
- Exact public root origin https://soracraftjewelry.com only. Astro scriptDirective resources preserve self and add only the HTTPS static.cloudflareinsights.com host (the injected beacon has a versioned path). connect-src permits only https://soracraftjewelry.com/cdn-cgi/rum; Cloudflare documents this endpoint for proxied sites. The separate cloudflareinsights.com endpoint is for manual embedding and is not needed here. All other origins/preview retain connect-src none. No external analytics script is bundled; Cloudflare injects at the edge. No token, API secret, ad activation, map setting change or DNS change.
- Bilingual privacy policies describe both hosting arrangements, conditional analytics use and regional exclusion intent. Existing Google ad policy version remains unchanged because the advertising policy/lock is unchanged. Legal compliance is not certified.
- References checked 2026-12-11: https://developers.cloudflare.com/fundamentals/reference/policies-compliances/content-security-policies/ ; https://developers.cloudflare.com/web-analytics/faq/#what-do-i-need-to-add-to-my-content-security-policy-csp ; https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/ ; https://developers.cloudflare.com/web-analytics/get-started/ ; https://docs.astro.build/en/reference/configuration-reference/ .
- Build checker enforces exact source allowlist (plus Astro hashes); unit test covers production and negative cases. Dedicated CI builds custom-domain output and runs verification. CI and live results must be recorded only after observed success.

## Operator steps after new Cloudflare deployment succeeds
1. Confirm /ja/privacy/ and /en/privacy/ show updated notice and actual HTML CSP includes only the approved sources; verify ordinary pages and sitemap. Do not activate analytics before this is verified.
2. Check whether soracraftjewelry.com already has a Web Analytics site (the read-only live check found a beacon). If it exists, use Manage site rather than adding a duplicate; otherwise select the hostname and Done only when ready. Automatic setup enables all regions by default. In Manage site select the regional exclusion option (EU/EEA/GB/CH) and Update; if the exclusion cannot be confirmed or prior exclusion is required, keep analytics disabled until it can be deliberately configured. Do not install a second beacon, switch to manual embedding, enable Zaraz/Google ads or broaden CSP. These are operator dashboard actions, not Git changes.
3. Check non-EU browser Network for static.cloudflareinsights.com beacon and /cdn-cgi/rum response, no CSP violations, no duplicated beacon. Confirm actual data appears in Web Analytics; check exclusion from relevant region and no changes in Google Maps consent. Verify live HTTP frame-ancestors etc separately. Do not assert actual data collection from code changes.
4. Rollback: disable analytics in Manage site first; revert reviewed commit if needed. Do not change DNS or delete GitHub Pages as part of this task.

## Read-only evidence before the allowlist tightening (2026-12-11)

- Source baseline: `af8eaf47e503870d02db878d01d779a51a2abff4`. Its [custom-domain build verification](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48738958720) passed, and the Workers Builds check reported success. The [legacy Pages deploy](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48738958519) failed at the dependency audit (three moderate css-what advisories); earlier non-analytics runs also failed. No audit bypass or dependency modification is part of this analytics change.
- Live custom-domain JA/EN homes and privacy pages returned HTTP 200; meta CSP still included both RUM endpoints at that time. The homes contained one versioned SRI beacon each, and no Google advertising script was found on the sampled pages. HTTP CSP was `frame-ancestors 'none'`, Cache-Control did not include `no-transform`, and `/sitemap.xml` returned 2,020 custom-domain URLs; `robots.txt` points to it. This is not a complete deployment SHA match or a browser RUM/network test.
- The legacy GitHub Pages EN home and privacy URL returned HTTP 200, with self-only script sources apart from hashes, `connect-src 'none'`, no beacon and no Google ad script. Its latest successfully published application record is separate from the current source HEAD.

## Local validation of the tightened allowlist (2026-12-11)

- Clean separate clone from the baseline above; the pre-existing local checkout and unrelated edits were left untouched. Node 24.22.3 / pnpm 11.29.0, frozen lockfile. The initial registry certificate failure was resolved using the system CA store without disabling certificate validation.
- Custom-domain public/root: `pnpm readiness`, `pnpm verify` and `pnpm check:seo` passed. 173 unit tests, 2,036 HTML pages (including exact CSP and no bundled beacon), 10,804 ordinary retailer links / 0 sponsored, 4/4 static privacy checks, 532/532 editorial image checks, 534/534 product-detail image checks, and 2,020 canonical URLs. Astro check reported 0 errors, warnings and hints.
- Legacy GitHub Pages public/project-subpath: `pnpm build`, `node scripts/check-built.mjs`, `pnpm check:privacy`, and `pnpm check:seo` passed; 2,036 HTML pages retain the self/hash-only script policy, `connect-src 'none'` and restricted map frames. 2,020 canonical URLs. No change to maps consent code or ad lock/version. Maps preference/embed and advertising unit tests passed in the full test suite; Chrome interaction testing was not run locally (Chrome not installed). No live RUM POST was generated by these checks.
- These local results are not a release confirmation. Confirm the new commit's CI / Workers Builds and recheck the deployed HTML independently.

## Published custom-domain verification (2026-12-11)

- Application commit [`be9a7c9db32cd44680d320cae858087533d8bf0b`](https://github.com/rozawa619/japanese-craft-jewelry/commit/be9a7c9db32cd44680d320cae858087533d8bf0b) was pushed to `main` without force. Its [custom-domain verification run](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48740565037) and Workers Builds check both completed successfully.
- Independently fetched `/en/`, `/ja/`, `/en/privacy/` and `/ja/privacy/`: HTTP 200, the single same-domain RUM path in meta CSP, the approved script origin and unchanged Google Maps frame source, HTTP `frame-ancestors 'none'`, one injected beacon per HTML page and no Google advertising script detected. Both privacy notices reflect the narrowed endpoint. `/sitemap.xml` was HTTP 200 with 2,020 URLs. This samples live content; it does not claim all-files SHA verification or successful analytics ingestion.
- [Legacy Pages workflow](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48740565154) again failed at the unchanged `css-what` dependency audit (three moderate findings); deployment was skipped. The local legacy build passed, but the old site's release record is not advanced. Dependency remediation is separate.
- At the time of the publication checks, dashboard configuration, EU/EEA/UK/CH exclusion, real-browser RUM delivery and dashboard data were not independently verified or changed by the implementation work. See the subsequent operator update below; do not add another site or script.

## Operator dashboard update (2026-12-11)

- **Web Analytics setup completed.** The user completed automatic setup for `soracraftjewelry.com`. Their subsequent dashboard screenshot showed one visit and one page view for the selected site in the last 24 hours (with bots excluded), confirming that some analytics data was recorded.
- **Regional exclusion setting updated (operator-confirmed).** The user reported completing the update of Cloudflare's EU visitor-data exclusion setting (EU/EEA, UK and Switzerland). No additional code, beacon, DNS, contract or advertising changes were made for this dashboard action.
- The saved exclusion selection has not been independently inspected, and actual non-injection from each excluded region has not been tested. A dashboard count is not proof of a successful real-browser network test or regional exclusion behavior. Monitor analytics and verify the exclusion behavior separately if needed.

## Subsequent dependency maintenance (2026-12-11)

The three css-what findings previously blocking the legacy Pages workflow were fixed, and both the legacy Pages release and the custom-domain Workers build completed successfully. See the [security maintenance / publication record](dependency-security-2026-12-11.md). The analytics and Maps policy remained unchanged; no change was made to the operator's regional exclusion setting.

## 2026-12-14 JST 再確認（ANA-01）

ログインした管理画面で対象サイトの自動セットアップと「有効（EU 内の訪問者データを除外）」が選択済みであることを確認。過去24時間のページ表示とアクセスに集計値があった。集計には動作確認のアクセスが含まれ得る。[Cloudflareの説明](https://developers.cloudflare.com/web-analytics/get-started/rum-beacon/)ではIPで推定するEEA・英国・スイスが対象。除外対象国からの実地試験は未実施。

15:15 JST、公開中の両ホストの日文トップを新規Edge環境で各1回検査。独自ドメインはスクリプト1本、ビーコン取得200、同一オリジンの /cdn-cgi/rum へのPOST 1回、応答204。旧Pagesは挿入・送信とも0。両画面で想定外の外部通信、CSP違反、同意前の地図フレームは検出しなかった。[検査結果](research/cloudflare-followup-080.json)。解析設定は変更せず、GA4は引き続き停止。
