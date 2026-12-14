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

公開日から7日でSearch Consoleの登録可否と正規URLを確認し、28日単位で国・端末・ページ群をそろえて表示とクリックを比較する。GA4では同意済みの入口セッションを基準に、商品詳細到達と販売先への遷移を区別する。訪問者の購入数には換算しない。

## v0.45.8 公開

2026-12-14 JST。[実装コミット a14b1b7](https://github.com/rozawa619/japanese-craft-jewelry/commit/a14b1b7dfdeec0a7dc7e3fb5dff1915a2455a376)。独自ドメインの[検証CI](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49295144095)・[Workers Builds](https://github.com/rozawa619/japanese-craft-jewelry/runs/151674044174)と、[GitHub Pagesの配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49295144653)が成功した。

- 公開前に211件の自動テスト、両ホスト用のビルド、SEO・プライバシー、GA4の同意とイベントを外部に流さない模擬試験を実施した。
- 公開サイトマップは独自ドメインが2,323→2,327件、旧Pagesが2,322→2,326件。追加はイヤリングと土産の日英4URLのみで、既存URLの欠落と重複は0。対象の10ページを各ホストで取得し、自己canonical・日英の相互参照・公開本文を確認した。
- 髪飾り特集、繁体字・韓国語の試作はローカルに保持した。両ホストの試作経路と公開Gitの試作ファイルへの照合は404。既存の広告停止、独自ドメインのみのGA4の同意設定、Google Mapsの個別同意、HTTPのパス・クエリを保持する301は検証後も従来どおりだった。
- 両ホストの公開レスポンスをEdgeの320px・390pxで表示し、計40画面を確認した。日英切替、店舗のアンカー、商品詳細への遷移と販売先への導線が動作。横はみ出しとアプリエラーは0件。Mapsは許可・撤回と再表示後の停止を、GA4は独自ドメインのみで拒否・許可・撤回を確認。試験の外部プロバイダー通信は遮断した。 [公開検証](../../docs/delivery-proofs/overseas-v0.45.8-live.json)
- 旧GitHub Pagesの生成物3,683ファイルすべてを公開HTTPS応答とSHA-256で照合し、一致。 [全ファイル照合](../../docs/delivery-proofs/pages-v0.45.8-sha256.json)
