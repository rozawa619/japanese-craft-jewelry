# 084 検証

2026-12-14 JST。サイトの公開候補を作り、運営者の承認を受けて日英2特集と、京都・東京・大阪の店舗案内をリリースする。

| 項目 | 成果物 |
| --- | --- |
| イヤリングと土産 | 日英各2ページ。イヤリング9点と税込5,000円以下の土産8点を紹介。 [確認元](../../docs/research/overseas-084/features-ab.md) |
| 店舗案内 | 京都・東京・大阪の既存の日英6ページと8作品。 [店舗の確認元](../../docs/research/overseas-084/city-stores.md) |
| 公開範囲 | 髪飾り・繁体字・韓国語の試作は非公開。商品・画像・動画・広告・GA4・地図の関連設定を保護する。 |

公開前に公式販売・店舗情報の25件と補足13件を再取得し、全件HTTP 200。土産8点で確認済みの税込円価格と一致し、5,000円の掲載品を含む。価格と注文可否は確認時点の通販の表示。店頭在庫は取扱店で確認する。

## 再現

[セットアップ](../../docs/setup.md)に従い、両ホストのenvで `pnpm verify`、`pnpm check:seo`、`node scripts/check-overseas-features.mjs` を実行する。ベースラインの公開サイトマップを用いる場合は `CHECK_BASELINE_SITEMAP` を設定する。 `node scripts/check-overseas-browser.mjs` はローカルのビルド出力で、日英・スマホ幅の動作を確認する。計測は `pnpm check:measurement`、文書は `pnpm check:docs` で検査する。

## 公開後の観測

### 公開当日に確認したこと

2026-12-14 JST、独自ドメインの[Search Console](https://search.google.com/search-console?resource_id=sc-domain%3Asoracraftjewelry.com)で新規4ページを個別に検査した。4件とも当日のインデックスは未登録で、登録リクエストは全件受理された。日本語イヤリングは初回の送信エラー後に公開URLテストで登録可能を確認し、再試行で受理された。独自ドメインのトップページは登録済みで、Googleも同じHTTPS URLを正規URLに選んでいた。 [URL検査の読み方](https://support.google.com/webmasters/answer/9012289?hl=ja)

| 新規ページ | Googleの登録リクエスト | 当日の登録 |
| --- | --- | --- |
| [イヤリング・日本語](https://soracraftjewelry.com/ja/jewelry/clip-on-earrings/) | 受理 | 未登録 |
| [イヤリング・英語](https://soracraftjewelry.com/en/jewelry/clip-on-earrings/) | 受理 | 未登録 |
| [土産・日本語](https://soracraftjewelry.com/ja/gifts/japanese-souvenirs/) | 受理 | 未登録 |
| [土産・英語](https://soracraftjewelry.com/en/gifts/japanese-souvenirs/) | 受理 | 未登録 |

既存のサイトマップは12月14日に読込成功し、Search Consoleの検出数は2,323件だった。同日に公開XMLから取得した2,327件には新規4ページが含まれていた。Google側の再読込と登録結果は次の観測で確認する。旧ホストの公開XMLは2,326件。両ホストとも欠落・重複は0で、旧ホストの言語選択ページは従来の `noindex, follow` を維持していた。 [サイトマップの状態](https://support.google.com/webmasters/answer/7451001?hl=ja)

両ホストの公開20ページとEdgeのスマホ幅320px・390pxの40画面を再検証した。CSP、canonical、日英の相互参照、HTTPからの301、広告停止、Google MapsとGA4の同意条件を確認した。非公開試作の経路と公開Gitの照合用URLは404。非公開試作の文言と操作性を見直し、追加商品候補9点を販売元で再確認した。候補別の根拠と残りの確認は非公開作業領域に保持する。

### 翌日の登録状況

2026-12-15 JST、独自ドメインで4件をURL検査した。全件が登録済みで、Googleが選んだ正規URLはすべて検査したURLと一致した。最終クロール日時はSearch Consoleの画面表示を記録した。

| 新規ページ | 最終クロール日時（画面表示） |
| --- | --- |
| [イヤリング・日本語](https://soracraftjewelry.com/ja/jewelry/clip-on-earrings/) | 2026-12-15 00:26:51 |
| [イヤリング・英語](https://soracraftjewelry.com/en/jewelry/clip-on-earrings/) | 2026-12-15 00:39:12 |
| [土産・日本語](https://soracraftjewelry.com/ja/gifts/japanese-souvenirs/) | 2026-12-15 00:33:04 |
| [土産・英語](https://soracraftjewelry.com/en/gifts/japanese-souvenirs/) | 2026-12-15 00:17:23 |

4件のURL検査は参照元サイトマップ未検出の表示で、両ホストの公開サイトマップには4件が揃っていた。各ページの応答、正規URL、日英相互参照、内部リンクも再確認した。Search Consoleの最終読込と、以前の未登録70件の結果は[仕様083の再確認](../083-search-console-entry/validation.md#2026-12-15-の再確認)に記録した。

両ホストの公開レスポンスをEdgeのスマートフォン表示（幅320px・390px）で表示し、4ページの計16ケースを確認した。トップと商品一覧からの遷移、同じ特集内の日英切替、特集から商品詳細への移動が動作した。横にはみ出す表示とアプリエラーは0件。試験では第三者への通信を遮断した。

### 7日・28日の確認手順

1. **2026-12-21 22:19 JST以降**に、上表4件をURL検査し、登録状態、最終クロール時点、Googleが選んだ正規URLを記録する。サイトマップの状態、最終読込日、検出数と「ページ」レポートの更新日も記録する。エラーがある場合は公開テスト・内部リンク・応答を確認する。同じURLを繰り返し送信する必要はない。 [Googleの再クロール手順](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl?hl=ja)
2. **第1期は2026-12-15〜2027-01-11、第2期は2027-01-12〜2027-02-08。** 各ソースで最終日の集計が確定してから取得する。Search Consoleの日次集計は米国太平洋時間、GA4はプロパティのタイムゾーンを記録する。公開日の途中実績を除き、2期間は同じ国・端末・ページ群で比較する。 [Search Consoleの日付](https://developers.google.com/webmaster-tools/v1/searchanalytics/query) · [GA4のデータ更新](https://support.google.com/analytics/answer/11198161?hl=ja)
3. Search Consoleのウェブ検索で下表のページフィルタを使い、日本・米国・台湾・韓国をモバイルとパソコンに分ける。表示回数・クリック・CTR・平均順位を記録する。CTRの合計は合計クリック数÷合計表示回数を使う。母数が少ない場合は全地域・全端末の集計を先に比較する。店舗案内の値は都府県ページ全体に対する値。 [検索パフォーマンスの集計](https://support.google.com/webmasters/answer/7576553?hl=ja)
4. GA4は独自ドメインのウェブストリームだけを使用する。対象ページを入口とした同意済みセッションを分母、同じセッション内で `product_view` または `retailer_click` が発生したセッションをそれぞれ分子にする。イベント件数、購入数、Search Consoleの検索クリックは別指標として扱う。権限のある作業領域に集計を保存し、データ未確定や母数0の欄は理由を付ける。 [SORAの計測手順](../../docs/monetization-analytics.md) · [GA4のセッションセグメント](https://support.google.com/analytics/answer/9304353?hl=ja)

| ページ群 | Search Consoleのページ用正規表現 |
| --- | --- |
| イヤリング | `^https://soracraftjewelry[.]com/(ja\|en)/jewelry/clip-on-earrings/$` |
| 工芸土産 | `^https://soracraftjewelry[.]com/(ja\|en)/gifts/japanese-souvenirs/$` |
| 店舗案内 | `^https://soracraftjewelry[.]com/(ja\|en)/places/(kyoto\|tokyo\|osaka)/$` |

## v0.45.8 公開

2026-12-14 JST。[実装コミット a14b1b7](https://github.com/rozawa619/japanese-craft-jewelry/commit/a14b1b7dfdeec0a7dc7e3fb5dff1915a2455a376)。独自ドメインの[検証CI](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49295144095)・[Workers Builds](https://github.com/rozawa619/japanese-craft-jewelry/runs/151674044174)と、[GitHub Pagesの配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49295144653)が成功した。

- 公開前に211件の自動テスト、両ホスト用のビルド、SEO・プライバシー、GA4の同意とイベントを外部に流さない模擬試験を実施した。
- 公開サイトマップは独自ドメインが2,323→2,327件、旧Pagesが2,322→2,326件。追加はイヤリングと土産の日英4URLのみで、既存URLの欠落と重複は0。対象の10ページを各ホストで取得し、自己canonical・日英の相互参照・公開本文を確認した。
- 髪飾り特集、繁体字・韓国語の試作はローカルに保持した。両ホストの試作経路と公開Gitの試作ファイルへの照合は404。既存の広告停止、独自ドメインのみのGA4の同意設定、Google Mapsの個別同意、HTTPのパス・クエリを保持する301は検証後も従来どおりだった。
- 両ホストの公開レスポンスをEdgeの320px・390pxで表示し、計40画面を確認した。日英切替、店舗のアンカー、商品詳細への遷移と販売先への導線が動作。横はみ出しとアプリエラーは0件。Mapsは許可・撤回と再表示後の停止を、GA4は独自ドメインのみで拒否・許可・撤回を確認。試験の外部プロバイダー通信は遮断した。 [公開検証](../../docs/delivery-proofs/overseas-v0.45.8-live.json)
- 旧GitHub Pagesの生成物3,683ファイルすべてを公開HTTPS応答とSHA-256で照合し、一致。 [全ファイル照合](../../docs/delivery-proofs/pages-v0.45.8-sha256.json)
