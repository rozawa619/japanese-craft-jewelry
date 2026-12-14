# セキュリティと残る運用範囲

Japanese Craft JewelryはAstroの静的サイトです。価格・紹介文・広告設定はGitで管理します。2026-11-17時点の調査結果は[セキュリティ調査の記録](security-review-v15.md)にあります。

## 実装した境界

- 通常の販売店リンクは登録されたmerchantのURLと同じホスト名だけを許可します。広告先はprogramの`affiliateAllowedHosts`に完全一致するホストに限定します。プログラムと商品リンクの承認、対象merchant、日本時間で当日以前の有効な確認日が必要です。条件を満たさなければ有効な通常リンクへ戻し、通常URLも無効な場合はボタンを出しません。
- 公開URLはHTTPS、認証情報なし、通常の公開ドメインを要求。ローカル名・IPアドレス・非標準ポート・バックスラッシュ・空白や制御文字を拒否します。この検査はサーバー側のURL取得機能ではなく、外部ナビゲーションの設定ミスを防ぐためのものです。
- JSON-LDは`<`、`>`、`&`などをエスケープしてscript終了タグの混入を防ぎます。Astroの通常テキスト補間を使い、記事等をブラウザで`innerHTML`へ渡しません。Markdownとコードの書込権限は信頼する編集者に限定する前提です。
- Astro標準CSPで生成したスクリプト・スタイルのhashと同じサイトのリソースを許可します。`unsafe-inline`・`unsafe-eval`、未承認の外部connect、object、form送信、base差替えを許可しません。iframeの最初の接続先はCSPで`https://www.google.com/maps/embed`に限定し、表示部品でも登録済みShare URLのパスとクエリを検証します。ブラウザはリダイレクト後にCSPのパス部分を照合しないため、登録済みURLの検証も維持します。[W3C CSP仕様](https://www.w3.org/TR/CSP3/#paths-and-redirects)
- Google マップは表示を許可した場合に読み込みます。許可とオフの選択、版、日時を端末に30日間保存します。履歴キャッシュに退避する際はiframeを外し、戻ったときに有効な許可を読み直します。保存領域は同じオリジンのページで共有されるため、公開先と同じオリジンに置く別サイトも同じ信頼境界に入ります。[ブラウザの履歴キャッシュ](https://web.dev/articles/bfcache)
- 着用イメージはローカルの画像だけを許可。公式写真の無断ホットリンク、外部スクリプト、Webフォント配信、第三者の自動翻訳、Cookie保存は追加していません。referrerは`strict-origin-when-cross-origin`、外部販売店ボタンは`noopener noreferrer`を付けます。
- `.env*`はGitから除外（設定名のみの`.env.example`を除く）。`PUBLIC_`値は公開情報として扱い、広告APIキー等を入れません。GitHub公開ソースと静的HTMLに秘密を置かない構成です。

## 今後の変更時

広告リンクのみの利用は外部scriptを必要としません。広告ネットワークのscript、アクセス解析、フォーム、会員機能を追加する場合は、目的・外部送信・Cookie・CSP・プライバシー表記を別の仕様として見直します。CSPを一括で無効にして対応しません。詳しい承認後の作業は`docs/affiliate-operations.md`。

Nodeの最低版と開発時のpnpmの固定版は`package.json`で管理します。Astro起動前とCIでNodeの最低版を検査し、CIはNode 24系列の最新版を取得します。依存はlockfileで固定し、npmの既知の脆弱性はローカルと公開ビルドの`pnpm audit --audit-level=low`で確認します。Astroとpnpm自体のアドバイザリは、各プロジェクトの公開情報も確認してください。[セットアップ](setup.md) · [公開結果](deployment-results.json)

2026-12-09の点検でAstroを7.4.14、プロジェクトのpnpmの固定版を11.29.0に更新しました。AstroのXSSとActions認可処理が修正され、pnpmにはインストール時の安全性と文字列IDの監査結果の修正が入っています。12月11日から主配信の検証と旧Pagesの公開ワークフローは`package.json`指定のpnpmを直接導入します。その他の既存ワークフローの初期導入版と、県別データを対象にする外部リンク監査の起動条件の更新は保留しています。 [Astroセキュリティ情報](https://github.com/withastro/astro/security/advisories) · [pnpm 11.29.0](https://github.com/pnpm/pnpm/releases/tag/v11.29.0) · [12月11日の依存・配信記録](dependency-security-2026-12-11.md)

GitHub Actionsは完全なコミットSHAで固定し、checkout先に認証情報を残さない設定です。PRは読み取り権限で実行し、PagesとOIDCの書き込み権限は公開ジョブに限ります。2026-12-09時点の`github-pages`環境は`main`のみを配信対象にしています。公開APIで確認した`main`のブランチ保護・ルールセットは未設定でした。[GitHub Actionsの安全な利用](https://docs.github.com/en/actions/reference/security/secure-use)

## 制約と運営者の責任

静的サイトでもGitHubアカウントや公開ワークフローが乗っ取られれば改変できます。アカウントの多要素認証、共同編集者の最小化、変更の確認は運営者が継続します。依存監査は既知の脆弱性データベースによる時点検査であり、侵入試験や安全の保証ではありません。

GitHub Pagesでは任意のHTTPレスポンスヘッダーをこのソースから設定できません。CSPはHTML内metaです。`frame-ancestors`、`X-Frame-Options`、HSTS等のヘッダーをこの実装で設定済みとは扱いません。クリックジャッキング対策等でヘッダー制御が必要になった場合は、それを設定できるホスティング/プロキシへ移行して実測します。HTTPSは公開ホストで確認する項目です。

許可した広告先でも外部事業者が後から転送先を変える可能性はあります。承認時と更新時に実際の管理画面・リンク・転送先を確認し、問題があればprogramまたはlinkを`paused`にして再配信します。画像はAI生成であり、掲載商品の実物写真やモデルの着用実績ではありません。

仕様075の日英窓口は運営専用Gmailの公開承認後にのみメール作成を開始できます。未設定の場合は準備中です。宛先は[共通設定](../src/config/contact.ts)だけで管理し、件名や本文をURLから取り込みません。GitHub Issuesは公開投稿です。秘密鍵・認証情報・購入者の個人情報・悪用可能な未修正の詳細を公開投稿しません。2026-11-16にGitHub APIでprivate vulnerability reportingとvulnerability alertsの有効化を確認しました。未修正の脆弱性はリポジトリSecurityの非公開報告窓口を使い、一般の訂正Issuesへ詳細を投稿しません。

GA4は[計測手順](monetization-analytics.md)に従い、独自ドメインの本番正規ページだけで許可後に開始。CSPはタグ取得先の www.googletagmanager.com/gtag/js と www.google-analytics.com・region1.google-analytics.com の /g/collect に限定。広告、CMP、地図、Cloudflareの権限を流用しません。

根拠：[Astro CSP設定](https://docs.astro.build/en/reference/configuration-reference/#securitycsp)、[GitHub Actionsの安全な利用](https://docs.github.com/en/actions/reference/security/secure-use)。一次資料を2026-11-16に確認しました。


0.6検証では生成HTMLのCSP禁止項目、外部script/inline handler不在、実行inline scriptのSHA256許可を検査します。JSON-LD等の非実行data blockはJSON構文を検査し、実行scriptとは区別します。


0.7: link.localeで通常/広告リンクと開示を同じ言語へ限定する。BECOS英語プログラムの承認を日本語ストアへ流用しない。日本語の価格は確認済locale別事実としてcatalogだけに置き、換算しない。共通入口はnavigator.languageで選択順序を変えるだけで、Cookie・強制転送・外部翻訳scriptは使わない。AI表示はユーザー指示に従い短い注記へ。画像の正確な実物仕様・着用実績を示すものとして内部管理しない。


0.8ではMaps外部リンクだけを掲載していました。0.14/0.15では明示操作後に読み込む埋め込み地図を追加しました。0.17以降は地図の表示設定を端末に保存します。APIキー、現在地の取得、地図画像やレビューの転載はありません。実装の経緯は[0.14の地図埋め込み記録](inline-maps-v14.md)にあります。
