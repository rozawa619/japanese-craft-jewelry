# 承認後の広告リンク設定

2026-12-15 JSTの[案件別管理台帳](affiliate-management.md)を優先。国内BECOSは紹介リンク表示あり。Discovery Japanは商品リンク画面を確認。A8経由の楽天は参加中で商品検索9件一致。A8にTikTok・公式サイト・Instagramを登録済み。媒体ごとの広告掲載可否は未確認。リンクシェアはCreema承認待ち、BEAMS提携拒否。受取・公開の全条件を満たした案件は未確認。通常リンクを維持。

## 092 購入ボタンを有効にする前に

[仕様と検証](../specs/092-affiliate-purchase-prep/validation.md)に沿い、既存の販売店リンクを商品単位で切り替える。A8楽天の `a8-rakuten` は管理画面では参加中。サイト側では停止中で、許可ホストは空。5店舗は通常の購入先候補であり、広告URLの許可リストとは別に管理する。

`pnpm check:placements` はA8楽天の候補を対象に、商品リンクID・市場・在庫・購入根拠・紐付け・実URLの有無・確認日・有効設定・表示言語・編集ファイルを順に表示する。別の案件は `pnpm check:placements becos-en` のように指定する。外部へのアクセスや保存は行わない。表示可能と出ても、ASPの規約や遷移先の同一性は人が照合する。

運営者の活動開始判断、媒体・素材の許諾、報酬受取条件、対象市場・言語を先に確認する。ここで扱えるのは公式に利用が認められた通常のHTTPSテキストリンクのみ。支給HTML、画像、計測タグ、特定の文言や別の同意が必須なら、コードを分解・改変せず掲載を保留する。日本語ページは国外からも閲覧できるため、販売市場・言語の指定だけでは所在地制限のある案件には対応できない。

## 設定・検査・停止

- 提携プログラムは[共通カタログ](../src/data/shared/catalog.json)の`programs`、販売店は同じファイルの`merchants`です。
- 商品単位のリンクは`src/data/prefectures/<県ID>/products/<商品ID>.json`の`links`にあります。複数県に掲載する商品は`product.prefectureIds`の先頭の県、県IDがない商品は`src/data/shared/products/`を開きます。検証やビルドで生成する`src/data/catalog.json`を直接編集すると、次の生成で変更が消えます。[商品・地域の編集ガイド](editing-guide.md)

1. 広告主の正式な管理画面または担当者で、当サイト・対象商品・販売店・画像利用・開示・禁止事項・支払等を確認。申請募集の存在を当サイトの承認と混同しません。現在掲載している神奈川の商品をBECOSの対象と推定しません。
2. 対象programへ実際の`merchantIds`、`applicationStatus: approved`、実際に確認できた広告先のホストを`affiliateAllowedHosts`配列へ設定します。値は`["実在するホスト名"]`の形式で、`https://`・パス・ワイルドカード・大文字を含めません。ホスト名はこの資料の例ではなく、承認済みリンクの実物から確認してください。空配列は広告先を一つも許可しません。
3. 対象の商品ファイルで、その販売経路の`links`に`programId`、`applicationStatus: approved`、発行された`affiliateUrl`、実際に確認した日本時間の日付を`affiliateLinkVerifiedAt`（YYYY-MM-DD）として記録します。通常URLの `locale` はそのままにし、同じ行に `affiliatePlacement` を追加します。`officialProductUrl`は通常リンクへの戻し先として残します。通常URLのホストは登録merchantの`url`と一致する必要があります。別店舗ならmerchantを分けて登録します。

   日本向けの日本語ページに限定する準備例。最終承認を受けて掲載する商品だけ `enabled` を true にします。英語ページには `en`、海外向けストアには `international` を許諾された範囲だけ使います。

   ```json
   {
     "affiliatePlacement": {
       "enabled": false,
       "market": "japan",
       "locales": ["ja"]
     }
   }
   ```

   通販の注文受付を確認した `online-order` かつ在庫ありの `in_stock` のみが対象です。国内は購入根拠のリンクIDと一致させます。候補の「つややか」は楽天455の色・金具・在庫を再確認してください。456は別商品です。確認前に在庫区分を書き換えません。

   表示価格は販売店で確認した同一商品の通販参考価格です。円建て単独は商品ファイルの `product.priceAmount`・`priceCheckedAt`・税表記・根拠を更新します。海外と国内を分けている商品は国内を `localizedPrices.ja` に記録し、海外は元の通貨を維持します。現地店舗の案内は残します。価格は自動取得されないため、設定停止後も価格の根拠を点検します。

4. `pnpm check:placements`、`pnpm verify`、`pnpm check:ads` を実行。独自ドメイン本番設定の実データビルドで、対象ページの事前開示・ボタン内広告表記・`sponsored`、対象外ページの通常リンク、スマホ表示を確認します。隔離ビルドは模擬広告なので、広告主指定の実リンク確認とは別です。
5. Gitへ保存して公開。公開URLで実際のリンク・表示・リダイレクト先を確認して記録します。無断のテスト購入や架空の成果を作りません。ネットワーク固有の計測テストは契約で許される方法で別に行います。

停止する場合は個別の `affiliatePlacement.enabled` を false にするか、programまたはlinkの`applicationStatus`を`paused`にして再配信します。有効な通常URLがあれば通常ボタンへ戻ります。広告表示には許可ホストと対象merchantの一致、有効なURL、日本時間の当日以前に確認した日付が必要です。広告URLのホストが変わったら、公式管理画面等で再確認し、許可ホストとURLを一緒に更新します。

広告IDがURLへ含まれること自体はありますが、APIキー・アクセストークン・管理画面の認証情報は入れません。`PUBLIC_`値とGitのファイルは公開されます。広告script、アクセス解析、外部送信を追加する場合は`docs/security.md`に沿って別途設計します。

`tests/`と`artifacts/`の隔離fixtureにある架空URL・テスト承認は、実データへコピーしません。通常/広告の二重承認、許可先、停止、欠落、URL不正、日英の開示は共通関数と実ビルド検証で確認します。
