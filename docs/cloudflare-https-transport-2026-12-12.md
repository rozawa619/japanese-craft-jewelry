# 独自ドメインのHTTPS転送とHSTS

## 現行設定（2026-12-14 JST、仕様081）

**301転送を公開・検証済み。** 運営者承認後、Cloudflareで SORA apex HTTP to HTTPS 301 を1件だけ有効化した。[設定と復旧](../specs/081-apex-https-redirect/design.md)・[検証](../specs/081-apex-https-redirect/validation.md)・[公開応答](research/https-081.json)。

19:56 JST、従来200だったcase069再現URLもクエリを保持した301に変化。Ray IDは変更前 `a69b2049ebed248d-NRT`、変更後 `a69caf2cbb1bd76b-NRT`。19:58に旧Pagesを含む24経路で正しい転送先とHTTPS 200を確認。既存ルールの重複追加は不要。ゾーン全体の常時HTTPS、HSTS、DNS、契約は変更していない。以下の過去記録は各時点の観測。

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

## 2026-12-12 14:51・14:52 JSTの修正デプロイ後確認

運営者から上記の条件と転送先でルールを修正・デプロイしたと報告を受けた。転送を自動でたどらないGETで両ホストを再検証した。

| 配信 | HTTP | HTTPS |
| --- | --- | --- |
| `soracraftjewelry.com` | 既存5経路は200、`Location` なし。公開IPv4・IPv6の4アドレスへ直接指定しても同じ。新しい未存在パスは404。 | 既存5経路は直接200、HSTSなし。 |
| 旧GitHub Pages | 既存5経路は301。パス、`%2B`、`%26`、日本語のエンコード値、同名キーが重複するクエリを保持。 | 既存5経路は直接200、HSTSは `max-age=31556952`。 |

両ホストの検査対象に広告スクリプトと同意前のMaps iframeはなく、商品詳細に地図の同意操作があった。解析用JavaScriptは実行していない。独自ドメインの公開301を前提とするHSTSは保留。

公開側の診断例は、14:52:22 JSTの `GET http://soracraftjewelry.com/ja/sora/?transport-check=case069-20261212145222&value=a%2Bb`。東京拠点のRay IDは `a68a7676dc66d760-NRT`、応答はHTTP 200、`CF-Cache-Status: HIT`、`Location` なし。新しい未存在パスも同拠点でHTTP 404、`Location` なし（Ray ID `a68a7677bbfd5317-NRT`）。Single RedirectsはCache Rulesより先に評価されるため、キャッシュ応答だけでは原因を確定できない。 [評価順序](https://developers.cloudflare.com/ruleset-engine/reference/phases-list/) · [Ray IDの説明](https://developers.cloudflare.com/fundamentals/reference/cloudflare-ray-id/)

次は、修正後のルールを管理画面のRules simulatorで調べ、**All configurations** に表示される対象ルールの一致状況と転送先を確認する。対象ルールが出なければ、選択中のゾーンとルールの編集履歴を確認する。一致しても公開側が200を返す場合は、シミュレーション結果・上記URL・日時・Ray IDを使ってCloudflareに調査を依頼できる。 [Rules simulator](https://developers.cloudflare.com/rules/simulator/how-to/) · [編集履歴](https://developers.cloudflare.com/fundamentals/account/account-security/audit-logs/) · [問い合わせ方法](https://developers.cloudflare.com/support/contacting-cloudflare-support/)

## 2026-12-12 14:55・14:56 JSTの公開応答とルール照合

運営者のRules simulatorでは、修正後のSingle Redirectが一致した。台帳の旧Ray IDと同じURL、新ルールをシミュレーションしたURL、未存在パスを、転送をたどらないHTTP GETで再検証した。

| 2026-12-12のJST | 対象 | 公開応答 | Cloudflare Ray ID |
| --- | --- | --- | --- |
| 14:52:22 | `/ja/sora/?transport-check=case069-20261212145222&value=a%2Bb` | HTTP 200、キャッシュHIT | `a68a7676dc66d760-NRT` |
| 14:56:21 | 上記と同じパス・クエリ | HTTP 200、キャッシュHIT | `a68a7c4bb814deb6-NRT` |
| 14:56:21 | `/ja/sora/?transport-check=verify&value=a%2Bb` | HTTP 200、キャッシュHIT | `a68a7c4c9dd53f16-NRT` |
| 14:56:21 | 新しい未存在パス | HTTP 404 | `a68a7c4ddf814e57-NRT` |

いずれも `Location` なし。独立検証でもIPv4・IPv6の4アドレスが東京拠点で同じ応答を返し、`/cdn-cgi/trace` は `visit_scheme=http`、`tls=off` だった。ブラウザを経由しない平文HTTPがCloudflareに到達しており、新しいパスでも転送されていない。既存ページのキャッシュHITやシミュレーションの一致だけでは、本番で実行されたルールを特定できない。

独自ドメインの代表経路はHTTPS 200、HSTSなし。旧PagesはHTTP 301でパス・クエリを保持し、HTTPS 200と既存HSTS `max-age=31556952` を確認した。両ホストの検査対象で広告スクリプトは配信されず、Maps iframeは同意操作の前に含まれていなかった。HSTSは独自ドメインの公開301が確認されるまで保留。

### 本番ログをRay IDで照合する

HTTPリクエストログをすでに取得している場合は、Cloudflareの **Observability → Logs → HTTP requests** で対象ドメインを選ぶ。時間範囲を12月12日14:52 JST前後（05:52 UTC）に絞り、`RayID = a68a7676dc66d760` で検索する。最新の検査は14:56 JST前後に絞り、`a68a7c4c9dd53f16` を使う。確認項目は `ZoneName`、`ClientRequestScheme`、`ClientRequestURI`、`EdgeResponseStatus`、`CacheCacheStatus` と、取得済みなら `MatchedRules` 内の転送ルールID・ルールセットのバージョン。実リクエストとシミュレーションのルールを比較する。ルール項目が取得できない場合は、欠落理由をログだけで断定しない。

管理画面のログにはこの作業環境から接続できなかった。HTTPリクエストログを利用できない場合、Cloudflareへの調査には一致したシミュレーション結果と、上の日時・URL・Ray ID・ステータスを使う。 [ログ検索](https://developers.cloudflare.com/observability/logs/log-explorer/log-search/) · [HTTPログ項目](https://developers.cloudflare.com/logs/logpush/logpush-job/datasets/zone/http_requests/#matchedrules) · [問い合わせ方法](https://developers.cloudflare.com/support/contacting-cloudflare-support/)

### 独自ドメイン限定の代替転送

運営者の環境ではHTTPリクエストログを利用できないため、別の評価段階で動くBulk Redirectの設定手順を確認した。

1. Cloudflareで `soracraftjewelry.com` を選び、**Rules → Settings → Bulk Redirects** を開く。アカウントの **Bulk redirects** からも開ける。
2. **Create Bulk Redirect List** で `sora_apex_https` を作り、**Or, manually add URL redirects** で次の1件を追加する。

   | 入力欄 | 値 |
   | --- | --- |
   | Source URL | `http://soracraftjewelry.com/` |
   | Target URL | `https://soracraftjewelry.com/` |
   | Status | `301` |
   | Edit parameters → Preserve query string | オン |
   | Edit parameters → Include subdomains | オフ |
   | Edit parameters → Subpath matching | オン |
   | Edit parameters → Preserve path suffix | オン |

3. **Next** で内容を確認して **Continue to Redirect Rules** に進む。ルール名を入力し、作ったリストを選び、**Save and Deploy** する。既存のSingle Redirectは有効のままで始められる。Single Redirectが一致して応答を返した場合は先に適用される。公開GETでは有効な転送先を確認し、応答だけを根拠に適用元のルールを断定しない。

転送元の `http://` と **Include subdomains** オフで、対象を独自ドメインのHTTPに絞る。リストとルールはアカウントに保存される。ルールは全プランで利用できる。 [Bulk Redirectの設定](https://developers.cloudflare.com/rules/url-forwarding/bulk-redirects/create-dashboard/) · [URLの照合と保持](https://developers.cloudflare.com/rules/url-forwarding/bulk-redirects/how-it-works/) · [対応プランと評価順序](https://developers.cloudflare.com/rules/url-forwarding/)

2026-12-12 14:58 JSTの設定前確認で、独自ドメインは5経路ともHTTP 200、`Location` なし、HTTPS 200、HSTSなし。旧Pagesは5経路でパス・クエリを保持する301とHTTPS 200、HSTS `max-age=31556952` を確認した。いずれの検査でも広告の配信と同意前のMaps iframeは確認されず、商品ページには同意操作があった。

設定後は、トップ、日英の商品検索、英語のPrivacy、商品詳細の公開GETでHTTP 301を確認する。転送先の `Location` が元のパスとクエリ（`%2B`、`%26`、日本語のエンコード値、重複キーを含む）を維持し、HTTPSの直接GETが200を返したら、独自ドメインのHSTSを適用する。両ホストで広告・Maps同意・既存の旧Pages HSTSも再確認する。

### 2026-12-12 15:02・15:07・15:14 JSTのBulk Redirectデプロイ後確認

運営者からリストとルールの **Save and Deploy** を完了したと報告を受けた。公開応答では独自ドメインの4経路はHTTP 200、`Location` なし、HTTPS 200、HSTSなし。旧Pagesの4経路は保存されたパス・クエリ付きのHTTP 301、HTTPS 200、既存HSTS `max-age=31556952`。両ホストの対象ページで広告スクリプトと同意前の埋め込み地図がないことを確認した。独自ドメインへのHSTSは保留。管理ログが使えないため、公開応答と設定の不一致の調査には時刻、URLとRay IDを引き継ぐ。

15:18:16 JSTに `http://soracraftjewelry.com/ja/sora/?transport-check=verify&value=a%2Bb` へ直接GETした結果もHTTP 200、`Location` なし。Ray IDは `a68a9c679df3e377-NRT`。

## 2026-12-14 JST のAdSense審査前再検査

独自ドメインのルートと検索経路を直接HTTP GETすると200で、`Location` なし。検索経路 `/ja/sora/?sora-ad-preflight=transport&value=a%2Bb&value=b%26c` のRay IDは `a69961694bf1e39c-NRT`。HTTPSは200でHSTSなし。旧Pagesはパスと重複キー・エンコードを維持する301、HTTPS 200と既存HSTS。再確認したブラウザーではCloudflare管理画面にサインインが必要だった。

現行Workersは静的配信。静的 `_redirects` の転送元にスキーム・ホストを指定できず、同じパスへの規則はHTTPSも対象になる。管理画面で既存ルールの適用を確認し、独自ドメインの平文HTTPを実測で解消してからAdSenseへ申請する。ゾーン全体の **Always Use HTTPS** は、他の対象ホストもHTTPS化できることを管理者が確認してから検討する。HSTSは301の確認後に扱う。[Googleの到達性チェック](https://support.google.com/adsense/answer/12176698?hl=ja) · [Workersの静的リダイレクト](https://developers.cloudflare.com/workers/static-assets/redirects/#advanced-redirects) · [Cloudflareの対象範囲](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/)

## 適用順序

1. Cloudflareで `soracraftjewelry.com` のHTTPS転送を有効にする。ゾーン全体をHTTPS化できる場合は「Always Use HTTPS」を使う。独自ドメインだけに絞る場合は、リクエスト `http://soracraftjewelry.com/*` を転送先 `https://soracraftjewelry.com/${1}` へ301転送するSingle Redirectを使い、クエリ保持を有効にする。 [全プラン対応のHTTPS転送](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/) · [URLルールの公式例](https://developers.cloudflare.com/rules/url-forwarding/examples/redirect-admin-https/)
2. 上の4経路でパスとクエリが保たれること、転送先のHTTPSが追加転送なしで200を返すことを調べる。その後、独自ドメイン限定で短いHSTSから開始できる。既存の静的ヘッダー設定 `public/_headers` のホスト限定ルールに `Strict-Transport-Security: max-age=300` を指定する方法なら、契約やゾーン全体の設定に影響しない。標準のHSTS機能を使う場合はゾーン内のHTTPS運用を確認し、最短1か月、サブドメイン継承とpreloadはオフから始める。二重設定を避ける。 [Workersの静的ヘッダー](https://developers.cloudflare.com/workers/static-assets/headers/) · [HSTSの条件と解除](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/)
3. 適用後に両ホストで転送、HTTPS応答、HSTS、広告、同意前のMaps、解析許可先を再確認する。HSTSを戻す場合は有効なHTTPSを維持して `max-age=0` を配信し、既に取得されたポリシーの有効期間を考慮する。

公開アプリのビルド証跡は[公開記録](deployment-results.json)を参照する。

## 2026-12-14 14時34分 JST の再確認

[独立した8経路の検査結果](research/https-079.json) で、独自ドメインのHTTPは4件とも200で転送されず、旧ホストはすべて301でHTTPSへ転送。HTTPSは双方ともすべて200。管理者が設定した後はリポジトリ直下で `node --use-system-ca scripts/check-public-https.mjs` を再実行。終了コード0は8経路すべてで転送と到達を確認できた場合に限る。設定の変更、HSTSの検査、Googleの審査依頼は行わない。[手順と結果](../specs/079-publication-followup/validation.md)

## 080 再現確認（2026-12-14 JST）

14:42の[GET実測](research/https-080.json)では独自ドメイン4件すべてがHTTP 200、Locationなし。旧Pagesは4件とも301でパスとクエリを保持。両ホストのHTTPSはすべて200。

12月12日の再現URL `http://soracraftjewelry.com/ja/sora/?transport-check=case069-20261212145222&value=a%2Bb` でも転送を追わず再確認した。前回のRay IDは `a68a7676dc66d760-NRT`、今回も200、Locationなし、Server cloudflare、CF-Cache-Status HIT、Ray ID `a69ae2067c10a83e-NRT`。HITだけでは原因は特定できない。

今回のCloudflare管理画面はログイン待ち。管理者は対象ゾーンの有効状態、転送ルールのデプロイ・対象ホスト式・優先順を確認し、[Cloudflare Rules simulator](https://developers.cloudflare.com/rules/simulator/) に同じURLとGETを指定して適用ルールを公開応答と比較する。必要に応じて日時とRay IDを照合する。設定・契約は変更していない。実際のHTTPで301と完全なLocationを確認するまでHSTS判断は保留。

v0.45.5 公開後の15:04 JSTも[同じ結果](delivery-proofs/material-v0.45.5-live.json)。独自ドメインのHTTP 4件はLocationなしの200。旧Pagesでは4件すべて301でLocationが一致した。

## 080 管理画面と同一URLの再照合（2026-12-14 15:15 JST）

ログイン後、対象ゾーンのシングルリダイレクトは0/10、アカウントの一括リダイレクトリストは0/5で、いずれも一覧は空だった。DNSはルートのWorkerがプロキシ済み、ほかはDNSのみのTXT 2件。「常にHTTPSを使用」はオフ。「HTTPSの自動リライト」はオンだが、ページ内のリンク等の書き換え用。今回の管理画面から、過去の設定経緯や差が生じた理由は判別できない。

[検証記録](research/cloudflare-followup-080.json)のcase069再現URLをCloudflareのルールシミュレータにGETで入力。URL正規化とWorkersを経て200 OK、転送ルールの一致なし。公開GETも200、Locationなし（15:15:04 JST、Ray ID `a69b126b7a9caa3f-NRT`）。独自4経路はHTTP 200、旧Pagesは全件301、両方HTTPS 200。今回の管理画面と公開応答は整合した。設定を推測して重複追加しない。

対象を絞る場合、[単一転送の公式設定](https://developers.cloudflare.com/rules/url-forwarding/single-redirects/settings/)に沿って `http://soracraftjewelry.com/*` を `https://soracraftjewelry.com/${1}` に301転送し、クエリ保持を明示する。変更前に運営者の承認と直前のルール確認が必要。ループやパス欠落があれば追加分のみ無効化する。HSTSは別判断。
