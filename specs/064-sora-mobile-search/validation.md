# SORAの商品検索の検証

修正前の旧Pages相当ビルドで、Chromeを使い日英20ケース（9幅と横向き）を測定した。幅720px以下の12ケースで検索入力26px、文字を表示できる幅0px。320pxと360pxでは横幅が3px超過した。テスト中の外部リクエストは0件。

## ローカルの再検証

- 独自ドメインのルートと旧Pagesのサブパスで、Node 24.24.0とpnpm 11.29.0を使い、readiness・verify・SEOを実行。各profileで単体テスト183件、生成HTML 2,036ページ、正規URL 2,020件を確認した。
- Chrome・WebKitで日英の寸法検査 80件、操作 16件に合格。320pxで最小入力幅は 191.11px、文字表示幅は 165.11px。全幅で横はみ出しと外部通信試行は0件。iPhone実機とSNS内ブラウザは未検証。 [ブラウザ結果](../../docs/sora-mobile-search-2026-12-12-browser.json)
- 実際の検索で並行引継ぎに記載の6種類の語が、日英とも公開対象の商品1件に一致。商品正本と照合済み動画台帳は保持した。旧Pages相当の地図同意は 23項目を検査し、検査中の第三者リクエストは遮断した。
- npmの既知脆弱性は347依存の監査で0件。広告スクリプトとスポンサーリンクがどちらも0件であることを両ビルドで確認した。

## 公開後

- アプリSHA `37b48efff6fc0ad3675e7644a1984566012b6c29` を独自ドメインと旧Pagesに公開。旧Pagesの配信完了は 2026-12-12 10:18 JST。既存GitHub権限を使い、ワークフローは差分0件。 [PR #29](https://github.com/rozawa619/japanese-craft-jewelry/pull/29) · [独自ドメイン検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48911711095) · [旧Pages配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48911711168)
- 本番はJavaScriptを実行せず、日英SORAページの新しいCSS、Privacy、CSP、サイトマップ等を確認。主配信の解析先は同じドメインのRUM、旧ホストは解析通信許可なし。RUMの計測POSTは送信していない。 [HTTP検証](../../docs/sora-mobile-search-2026-12-12-hosts.json)
- 旧Pagesのアーティファクト全 3119ファイルを公開応答とSHA-256で比較し、すべて一致。前版のWebP 1067ファイルも同一。独自ドメインはエッジで解析スクリプトが挿入されるため、この全ファイルSHA照合は旧Pagesを対象とする。 [全ファイル照合](../../docs/sora-mobile-search-2026-12-12-pages-manifest.json)

## 残課題

- 独自ドメインのサンプルでHTTPが200を返し、HTTPSヘッダーにHSTSがなかった。HTTPS転送・HSTSおよび国外の解析除外の実測は運用側の課題。ホストの管理設定や契約の変更はこの作業の範囲外。 [HTTPSへの転送](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/) · [HSTS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/http-strict-transport-security/)
- CSSや県別データだけの変更での独自ドメイン／外部リンク監査の自動起動、補助ワークフローのpnpm初期導入版はCIファイルの更新が必要。公開用の既存ジョブとSORA回帰試験は今回動作確認した。
- Nodeの最低版を引き上げる場合は、既存のWorkersビルド環境との互換性を先に確認する。今回のローカル検証はNode 24.24.0を使用した。 [Node.js 24.24.0のリリース記録](https://nodejs.org/en/blog/release/v24.24.0)
- 検索結果の実端末性能、Googleが選ぶcanonical、商品ごとの新しい在庫確認、SNS実投稿照合は今回の検証に含めていない。既存のURL、広告ロック、地図同意、動画担当の進捗を引き継ぐ。
