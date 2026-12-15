# 承認後の広告リンク設定

2026-12-15 JSTの[案件別管理台帳](affiliate-management.md)を優先。国内BECOSは紹介リンク表示あり。Discovery Japanは商品リンク画面を確認。A8経由の楽天は参加中で商品検索9件一致。A8にTikTok・公式サイト・Instagramを登録済み。媒体ごとの広告掲載可否は未確認。リンクシェアはCreema承認待ち、BEAMS提携拒否。受取・公開の全条件を満たした案件は未確認。通常リンクを維持。

2026-12-12（JST）に、CreemaとBEAMSが申請済み・承認待ちであることを確認しました。公開サイトの商品リンクは通常の販売店リンクです。本人判断と全掲載条件の確認後に設定を更新すると、共通の`RetailerLink`と`Disclosure`が広告リンクと開示を表示します。 [Creemaの運用履歴](affiliate-creema-2026-12-12.md) · [BEAMSの提携状況](research/affiliate-catalog-match-2026-12-12.md#beamsの提携状況)

- 提携プログラムは[共通カタログ](../src/data/shared/catalog.json)の`programs`、販売店は同じファイルの`merchants`です。
- 商品単位のリンクは`src/data/prefectures/<県ID>/products/<商品ID>.json`の`links`にあります。複数県に掲載する商品は`product.prefectureIds`の先頭の県、県IDがない商品は`src/data/shared/products/`を開きます。検証やビルドで生成する`src/data/catalog.json`を直接編集すると、次の生成で変更が消えます。[商品・地域の編集ガイド](editing-guide.md)

1. 広告主の正式な管理画面または担当者で、当サイト・対象商品・販売店・画像利用・開示・禁止事項・支払等を確認。申請募集の存在を当サイトの承認と混同しません。現在掲載している神奈川の商品をBECOSの対象と推定しません。
2. 対象programへ実際の`merchantIds`、`applicationStatus: approved`、実際に確認できた広告先のホストを`affiliateAllowedHosts`配列へ設定します。値は`["実在するホスト名"]`の形式で、`https://`・パス・ワイルドカード・大文字を含めません。ホスト名はこの資料の例ではなく、承認済みリンクの実物から確認してください。空配列は広告先を一つも許可しません。
3. 対象の商品ファイルで、その販売経路の`links`に`programId`、`applicationStatus: approved`、発行された`affiliateUrl`、実際に確認した日本時間の日付を`affiliateLinkVerifiedAt`（YYYY-MM-DD）として記録します。日英の対象は既存の`locale`に従います。`officialProductUrl`は通常リンクへの戻し先として残します。通常URLのホストは登録merchantの`url`と一致する必要があります。別店舗ならmerchantを分けて登録します。
4. 表示部品を変えずに`pnpm verify`と`pnpm check:ads`を実行。日英の最初の広告ボタンより前に広告開示、広告ボタンに`sponsored`、通常ボタンと説明の一致を確認します。`pnpm check:browser`でスマホ・言語切替も確認します。
5. Gitへ保存して公開。公開URLで実際のリンク・表示・リダイレクト先を確認して記録します。無断のテスト購入や架空の成果を作りません。ネットワーク固有の計測テストは契約で許される方法で別に行います。

停止する場合はprogramまたはlinkの`applicationStatus`を`paused`にして再配信します。有効な通常URLがあれば通常ボタンへ戻ります。広告表示には許可ホストと対象merchantの一致、有効なURL、日本時間の当日以前に確認した日付が必要です。広告URLのホストが変わったら、公式管理画面等で再確認し、許可ホストとURLを一緒に更新します。

広告IDがURLへ含まれること自体はありますが、APIキー・アクセストークン・管理画面の認証情報は入れません。`PUBLIC_`値とGitのファイルは公開されます。広告script、アクセス解析、外部送信を追加する場合は`docs/security.md`に沿って別途設計します。

`tests/`と`artifacts/`の隔離fixtureにある架空URL・テスト承認は、実データへコピーしません。通常/広告の二重承認、許可先、停止、欠落、URL不正、日英の開示は共通関数と実ビルド検証で確認します。
