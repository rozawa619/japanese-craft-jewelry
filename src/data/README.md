# データを編集する前に

県内の商品や店舗の変更は`src/data/prefectures/<県ID>/`から始めます。たとえば山形県は[yamagata](prefectures/yamagata/)です。JSONはUTF-8で保存し、表示名だけを直すときは既存のIDとslugを維持します。

| 編集する内容 | 県フォルダー内のファイル |
| --- | --- |
| 商品・価格・日本語表記・販売リンク | `products/<商品ID>.json`内の`product`、`ja`、`links` |
| 紹介・比較・日英3問答 | 同じファイルの`story`、`selectionNotes`、`buyingGuide` |
| 検索結果向けの商品名 | 同じファイルの `product.searchTitles.en` と `product.searchTitles.ja`。省略した言語は、その言語の商品表示名を使う |
| 公式通販の根拠・訪問先との対応 | 同じファイルの`purchaseEvidence`、`visit` |
| 着用と単体それぞれのAI画像 | 同じファイルの`editorialImage`、`detailImage` |
| 県名・説明・県内エリア・選び方 | `region.json` |
| 県内エリアの図形 | `map.json` |
| 作り手・実店舗・市町村コード | `makers.json`、`stores.json` |

商品ファイル名は`product.id`に合わせます。複数県に掲載する商品は`product.prefectureIds`の先頭の県だけに置きます。作り手と訪問先は別のレコードです。公式情報で確認した所在地を5桁の`municipalityCode`で記録します。市町村の根拠が確認できない工房・店舗と、県IDがない商品は[shared](shared/)内の対応するファイルで管理します。

全国共通の技法・素材・種別・販売店・広告プログラムと日本語名は`shared/catalog.json`、`shared/ja.json`にあります。`shared/catalog-order.json`は読み込み時の既存順を保ちます。画面の表示順を指定するときは[selection.ts](../config/selection.ts)を確認します。

一次情報の確認日とURLは[出典台帳](../../docs/research/sources.json)、掲載画像の権利と採否は[画像台帳](../../docs/assets.json)に記録します。日英の商品本文は[content/products](../content/products/)にあります。商品IDで正本と関連付けます。

商品ページの検索説明は英語の `product.editorialSummary` と日本語の `ja.editorialSummary` から生成します。公式確認の範囲で金具、素材、付属品、サイズなどを商品ごとに説明します。金具の種類や型番を検索タイトルに補う例は[仕様085](../../specs/085-product-search-review/design.md)を参照してください。

県別の変更後は`pnpm check:prefecture yamagata`の県IDを対象に置き換えて実行します。公開前は`pnpm verify`で全体の型・参照・生成ページを確認します。開発・検証時に作られる`catalog.json`、`visits.json`、`translations/ja.json`などの生成JSONはGitの管理対象外です。

`pnpm check:catalog-coverage`で47都道府県の公開商品数、15点までの不足、県内地図の空きエリアを確認できます。別の目標を調べるときは末尾に点数を渡します。

詳しい例は[編集ガイド](../../docs/editing-guide.md)、全体構成は[設計](../../docs/architecture.md)、現在の公開状態は[引継ぎ台帳](../../docs/handoff-status.json)を参照してください。
