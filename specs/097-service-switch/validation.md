# 公開前の確認

2026-12-18 JST。最新mainの動画関係3コミットを保持。WebKit 390pxで京都ページから旅行ガイドへの本文リンクは画面上端から約9,884px。宿泊詳細、モデルコース一覧に相互切り替えなし。日英47県、公開623商品、既存の案内を基準に検証。旧ホストは2,326 canonicalと16 noindex、正規ホストは2,327 canonicalと15 noindex。旧ホストのビルドでOG画像の自己参照検証が失敗したため、正規ドメインのURLと同じ相対パスのファイルがローカルに存在することを検証するよう修正。

[Googleのサイト名](https://developers.google.com/search/docs/appearance/site-names)・[Googlebotの検証](https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot)。Googleの検査ツールの成功は検索結果表示や、通常のGooglebot全件の成功を保証しない。管理画面の非公開データは含めない。

ローカル修正版では Chromium 1440/412 と WebKit 390 で日英各11経路、計66遷移をクリックまたはタップしてURL・言語・見出し・初期表示と幅を確認。正規ページ2,327件で同一タイトル・同一説明・同一本文・孤立・内部リンク未解決はいずれも0。日英の同名工房のタイトルと県別説明文を区別。公開後の地域検査は両サイトの公開を確認してから node scripts/check-sister-roundtrips.cjs を実行。画像等を省いた往復操作の検査は、画像ありの代表画面検査と併用。

## 2026-12-18 公開後

[PR 35](https://github.com/rozawa619/japanese-craft-jewelry/pull/35) の公開コミット c5e789e。独自ドメインで2,342 HTMLの検索用メタデータと切り替え先を照合、正規2,327件で不一致なし。旧ホストは3,686ファイルのSHA-256が全件一致。日英各47県の往復をChromium 1440・412、WebKit 390で確認。WebKit英語版の広島で初回に操作判定が1度失敗。無変更で同環境を全県再実行し94往復通過。合計282往復。別途、画像を含む代表66経路とメニュー・フッター・コースなど36経路も通過。実機は未確認。

商品623件のうち、単一県614件は上部から地域へ、複数県4件は本文で選択。産地情報のない5件は県を推定しない。店舗への導線は産地に含めない。Search Consoleで公開URL取得とサイトマップ処理を別々に確認。アカウントの数値は公開しない。旧ホストでGoogleが選んだ正規URLは要追加確認。参照 [公開記録](../../docs/deployment-results.json)。
