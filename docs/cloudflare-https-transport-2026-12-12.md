# 独自ドメインのHTTPS転送とHSTS

## 2026-12-12 10:38・10:41 JSTの確認

この記録は設定前の実測です。Cloudflareへ設定を書き込める接続を確立できず、転送とHSTSの適用は保留です。操作の成否は、保存後に各ホストの公開応答で確認します。

| 配信 | HTTP | HTTPS | HSTS |
| --- | --- | --- | --- |
| `soracraftjewelry.com` | 4経路とも200。転送先ヘッダーなし | 4経路とも200。公開証明書でTLS 1.3接続可 | ヘッダーなし |
| 旧GitHub Pages | 4経路とも301。パスとクエリを維持 | 転送先で4経路とも200 | `max-age=31556952` |

トップ、SORA検索（クエリ付き）、英語のPrivacy、商品詳細をHTTP GETで調べた。JavaScriptを実行せず、広告スクリプト・同意前のMaps iframeが無いこと、商品詳細に地図の同意操作があること、各ホストの解析許可先が従来どおりであることを確認した。

## 2026-12-12 12:15・12:16 JSTの再確認

運営者から、Cloudflareで301転送とクエリ文字列の保持を設定したと報告を受けた。公開応答では独自ドメインの対象4経路が引き続きHTTP 200を返し、転送先を示す `Location` がなかった。Cloudflareの応答を、別の公開IPv4アドレスと新しいクエリでも確認した。HTTPSは4経路とも直接200で、HSTSは未配信。旧Pagesは4経路とも301で、クエリを保持してHTTPS 200に到達し、HSTSは `max-age=31556952` だった。

Cloudflareの対象ゾーンで、転送ルールのデプロイ状態、有効状態、対象URL `http://soracraftjewelry.com/*` を確認する。有効な状態で応答に反映されなければ、CloudflareのRules simulatorで実際のHTTP URLを試すと、対象ルールが一致するか確認できる。HSTSは公開応答で転送を確認してから適用する。広告、Maps同意、解析許可先はサンプルで従来どおりだった。 [転送ルールの公開手順](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/) · [Rules simulatorの案内](https://developers.cloudflare.com/rules/url-forwarding/)

## 2026-12-12 12:37・12:39 JSTの再確認

運営者から、指定したルールがデプロイ済み・有効で、クエリ保持もオンだと確認を受けた。公開側では独自ドメインの4経路で引き続きHTTP 200、`Location` なし。HTTPSは4経路で直接200、HSTSなし。東京拠点のCloudflare応答で `visit_scheme=http` と `tls=off` を確認し、同じホストの別IPと毎回異なるクエリでも転送は観測されなかった。旧Pagesは4経路でクエリを保持した301と既存HSTSを返した。広告スクリプト・同意前のMaps iframe・解析許可先のサンプルに変化はなかった。

次の切り分けはCloudflareのRules simulatorで `GET http://soracraftjewelry.com/ja/sora/?transport-check=verify&value=a%2Bb` を実行し、`All configurations` でSingle Redirectの一致状況を確かめること。公開側だけでは原因を確定できない。対象ルールが不一致なら、`(http.host eq "soracraftjewelry.com" and not ssl)` と、動的転送先 `concat("https://soracraftjewelry.com", http.request.uri.path)` を使う301（クエリ保持オン）も同じホストに限定できる。HSTSは転送を確認できるまで保留。 [Rules simulatorの手順](https://developers.cloudflare.com/rules/simulator/how-to/) · [Single Redirectの設定](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/) · [sslフィールド](https://developers.cloudflare.com/ruleset-engine/rules-language/fields/reference/ssl/)

## Single Redirectがシミュレーションで不一致の場合

Cloudflareで `soracraftjewelry.com` を選び、**Rules → Overview** から既存の **Redirect Rule** を編集する。対象ルールがない場合は **Create rule → Redirect Rule** で作成する。

| 入力欄 | 設定 |
| --- | --- |
| When incoming requests match | Custom filter expression |
| Edit expression | `(http.host eq "soracraftjewelry.com" and not ssl)` |
| Then → Type | Dynamic |
| Expression | `concat("https://soracraftjewelry.com", http.request.uri.path)` |
| Status code | `301` |
| Preserve query string | オン |

変更をデプロイする。競合する一般的な転送ルールがあれば、このホスト専用ルールを上に置く。Rules simulatorで同じURLのHTTP版とHTTPS版を `GET` で試し、HTTPで一致し、HTTPSで一致しないことを確認する。

公開検証では、`http://soracraftjewelry.com/ja/sora/?transport-check=verify&value=a%2Bb` に対する応答が `301`、`Location` が `https://soracraftjewelry.com/ja/sora/?transport-check=verify&value=a%2Bb` と一致することを確認する。トップ、英語のPrivacy、商品詳細でもパスを照合し、4経路ともHTTPSが直接200を返してからHSTSに進む。シミュレーションの一致と公開応答は別々に記録する。 [ルールの編集手順](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/create-dashboard/) · [動的転送の設定](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/) · [Rules simulator](https://developers.cloudflare.com/rules/simulator/how-to/)

2026-12-12 14:48・14:49 JSTの再確認では、独自ドメインの4経路はHTTP 200で `Location` なし、HTTPS 200でHSTSなし。旧Pagesの4経路はパスとクエリを保持する301、HTTPS 200、HSTS `max-age=31556952`。両ホストで広告スクリプトと同意前のMaps iframeはなく、商品詳細に地図の同意操作があった。修正後の301を確認してからHSTSを適用する。

## 適用順序

1. Cloudflareで `soracraftjewelry.com` のHTTPS転送を有効にする。ゾーン全体をHTTPS化できる場合は「Always Use HTTPS」を使う。独自ドメインだけに絞る場合は、リクエスト `http://soracraftjewelry.com/*` を転送先 `https://soracraftjewelry.com/${1}` へ301転送するSingle Redirectを使い、クエリ保持を有効にする。 [全プラン対応のHTTPS転送](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/) · [URLルールの公式例](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-admin-https/)
2. 上の4経路でパスとクエリが保たれること、転送先のHTTPSが追加転送なしで200を返すことを調べる。その後、独自ドメイン限定で短いHSTSから開始できる。既存の静的ヘッダー設定 `public/_headers` のホスト限定ルールに `Strict-Transport-Security: max-age=300` を指定する方法なら、契約やゾーン全体の設定に影響しない。標準のHSTS機能を使う場合はゾーン内のHTTPS運用を確認し、最短1か月、サブドメイン継承とpreloadはオフから始める。二重設定を避ける。 [Workersの静的ヘッダー](https://developers.cloudflare.com/workers/static-assets/headers/) · [HSTSの条件と解除](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/)
3. 適用後に両ホストで転送、HTTPS応答、HSTS、広告、同意前のMaps、解析許可先を再確認する。HSTSを戻す場合は有効なHTTPSを維持して `max-age=0` を配信し、既に取得されたポリシーの有効期間を考慮する。

公開アプリのビルド証跡は[公開記録](deployment-results.json)を参照する。
