# 公開前の確認

2026-12-18 JST。最新mainの動画関係3コミットを保持。WebKit 390pxで京都ページから旅行ガイドへの本文リンクは画面上端から約9,884px。宿泊詳細、モデルコース一覧に相互切り替えなし。日英47県、公開623商品、既存の案内を基準に検証。旧ホストは2,326 canonicalと16 noindex、正規ホストは2,327 canonicalと15 noindex。旧ホストのビルドでOG画像の自己参照検証が失敗したため、正規ドメインのURLと同じ相対パスのファイルがローカルに存在することを検証するよう修正。

[Googleのサイト名](https://developers.google.com/search/docs/appearance/site-names)・[Googlebotの検証](https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot)。Googleの検査ツールの成功は検索結果表示や、通常のGooglebot全件の成功を保証しない。管理画面の非公開データは含めない。

ローカル修正版では Chromium 1440/412 と WebKit 390 で日英各11経路、計66遷移をクリックまたはタップしてURL・言語・見出し・初期表示と幅を確認。正規ページ2,327件で同一タイトル・同一説明・同一本文・孤立・内部リンク未解決はいずれも0。日英の同名工房のタイトルと県別説明文を区別。公開後の地域検査は両サイトの公開を確認してから node scripts/check-sister-roundtrips.cjs を実行。画像等を省いた往復操作の検査は、画像ありの代表画面検査と併用。
