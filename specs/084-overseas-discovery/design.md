# 084 設計

- [比較と店舗データ](../../src/data/features/README.md)は特集ごとに、商品ID、日英の比較軸、公式の確認元と確認日を記録する。既存のカタログ、購入先、店舗、AI表記、国内参考価格を表示に使う。商品区分、税込の円価格、注文経路が変わった場合は比較行を外して検査で検知する。
- 店舗案内は京都・東京・大阪の既存URLに配置し、既存の商品と店舗の関連が残っている場合に表示する。来店時の現物や在庫、価格は販売元で確認できるように案内する。
- [通常のリンク](https://developers.google.com/search/docs/crawling-indexing/links-crawlable)でホーム・一覧・関連工芸や産地・詳細をつなぐ。既存レイアウトで自己canonical、相互hreflang、パンくずを生成する。サイトマップには特集の日英4URLを追加し、絞り込みのクエリは含めない。 [相互参照](https://developers.google.com/search/docs/specialty/international/localized-versions)
- 承認済みのソースだけを公開Gitへ反映する。非公開試作を収録した作業用コミットと試作ファイルは統合対象から外す。公開ビルドとサイトマップで試作ルートの不存在を検証する。
- 地図の個別同意、広告の固定停止、独自ドメインのみのGA4と計測同意は既存レイアウト・設定を使う。CloudflareとPagesの設定は現行運用を継承する。
