# 085 設計

- 商品紹介ページのみ、検索タイトルのサイト名を短い `SORA` 表記にする。英語・日本語の個別指定は商品IDのJSONで `product.searchTitles.en` と `product.searchTitles.ja` に記録する。各言語を独立にフォールバックさせる。カード、表示名、パンくずと構造化データの対象名は商品名を使う。
- 検索説明には各言語の `editorialSummary` 全体を使う。固有名詞のピリオドや、短い後半文にある留保を残す。OGのサイト名と画像の出所は既存の共通設定に従う。
- 読者向けの補足は `story`、`selectionNotes`、`buyingGuide` と必要に応じて日英の商品本文を修正する。既存の比較相手を使い、ピアス・イヤリング・イヤカフで `fastening` があるときは比較欄にも表示する。
- 根拠は商品IDに紐づいた一次情報を使用する。URL応答の監査では購入先または購入根拠の1URLを選び、共通URLをまとめる。本文、品番、在庫、実物写真は個別の照合により記録する。
- [Googleのタイトル](https://developers.google.com/search/docs/appearance/title-link?hl=ja)・[検索説明](https://developers.google.com/search/docs/appearance/snippet?hl=ja)を確認した。実際の検索結果のタイトルや説明はGoogleの表示も確認する。
