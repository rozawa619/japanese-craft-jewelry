# 独自ドメインのHTTPS転送とHSTS

## 2026-12-12 10:38・10:41 JSTの確認

この記録は設定前の実測です。Cloudflareへ設定を書き込める接続を確立できず、転送とHSTSの適用は保留です。操作の成否は、保存後に各ホストの公開応答で確認します。

| 配信 | HTTP | HTTPS | HSTS |
| --- | --- | --- | --- |
| `soracraftjewelry.com` | 4経路とも200。転送先ヘッダーなし | 4経路とも200。公開証明書でTLS 1.3接続可 | ヘッダーなし |
| 旧GitHub Pages | 4経路とも301。パスとクエリを維持 | 転送先で4経路とも200 | `max-age=31556952` |

トップ、SORA検索（クエリ付き）、英語のPrivacy、商品詳細をHTTP GETで調べた。JavaScriptを実行せず、広告スクリプト・同意前のMaps iframeが無いこと、商品詳細に地図の同意操作があること、各ホストの解析許可先が従来どおりであることを確認した。

## 適用順序

1. Cloudflareで `soracraftjewelry.com` のHTTPS転送を有効にする。ゾーン全体をHTTPS化できる場合は「Always Use HTTPS」を使う。独自ドメインだけに絞る場合は、リクエスト `http://soracraftjewelry.com/*` を転送先 `https://soracraftjewelry.com/${1}` へ301転送するSingle Redirectを使い、クエリ保持を有効にする。 [全プラン対応のHTTPS転送](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/) · [URLルールの公式例](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-admin-https/)
2. 上の4経路でパスとクエリが保たれること、転送先のHTTPSが追加転送なしで200を返すことを調べる。その後、独自ドメイン限定で短いHSTSから開始できる。既存の静的ヘッダー設定 `public/_headers` のホスト限定ルールに `Strict-Transport-Security: max-age=300` を指定する方法なら、契約やゾーン全体の設定に影響しない。標準のHSTS機能を使う場合はゾーン内のHTTPS運用を確認し、最短1か月、サブドメイン継承とpreloadはオフから始める。二重設定を避ける。 [Workersの静的ヘッダー](https://developers.cloudflare.com/workers/static-assets/headers/) · [HSTSの条件と解除](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/)
3. 適用後に両ホストで転送、HTTPS応答、HSTS、広告、同意前のMaps、解析許可先を再確認する。HSTSを戻す場合は有効なHTTPSを維持して `max-age=0` を配信し、既に取得されたポリシーの有効期間を考慮する。

公開アプリのビルド証跡は[公開記録](deployment-results.json)を参照する。
