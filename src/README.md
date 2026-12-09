# src の編集入口

起動は[README](../README.md)と[セットアップ](../docs/setup.md)、引継ぎは[START_HERE](../START_HERE.md)から始めます。

| 変更したいもの | 主な場所 |
| --- | --- |
| 商品の事実・価格・販売先・日英表示 | `data/prefectures/<県ID>/products/<商品ID>.json` |
| 商品の紹介文 | 同じ商品ファイルの`story`と`content/products/`の日英Markdown |
| 県内エリア・工房・店舗 | 県フォルダーの`region.json`、`map.json`、`makers.json`、`stores.json` |
| 産地・工芸・方針の本文 | `content/places/`、`content/crafts/`、`content/policies/` |
| 購入根拠・出典 | 商品ファイルの`purchaseEvidence`と[出典台帳](../docs/research/sources.json) |
| AI画像と日英alt | 商品ファイルの`editorialImage`、`detailImage`、`../public/images/`の画像、[画像台帳](../docs/assets.json) |
| 全国共通の分類・販売店・広告プログラム | `data/shared/catalog.json`、日本語名は`data/shared/ja.json` |
| 表示順・代表商品・公開URL | `config/selection.ts`、`config/region-selection.ts`、`config/site.ts` |
| トップの着用画像と日本地図 | [RegionHero.astro](components/RegionHero.astro) |
| 産地一覧の地図・沖縄別枠・拡大・直接リンク | [JapanJewelryMap.astro](components/JapanJewelryMap.astro) |
| Top10とDISCOVERの写真 | [RegionSelection.astro](components/RegionSelection.astro)の共通style |
| URL入口・表示部品・見た目 | `pages/`、`components/`、`layouts/`、`styles/global.css` |

`lib/`はURL・表示言語・価格市場・広告などの判定を担当します。価格やURLの修正は[データの正本](data/README.md)で行います。`data/catalog.json`などの集約JSONは起動・検証時、`dist/`は静的ビルド時に生成されます。

商品・店舗を直すときは[編集ガイド](../docs/editing-guide.md)、全体構成は[設計](../docs/architecture.md)、動作確認は[検証手順](../docs/verification-guide.md)を参照してください。
