# Japanese Craft Jewelry

SORAが日本各地の工芸ジュエリーを選んで紹介する、日本語・英語のセレクトメディアです。販売・決済・発送、ブログは設けません。日英の[お問い合わせ窓口](docs/setup.md#お問い合わせ窓口の設定)には、運営者が公開を認めた専用Gmailだけを使います。

**初めて開発する人も、ChatGPT・Codexに依頼する人も、[START_HERE.md](START_HERE.md)から始められます。** 作業別に、どのファイルを読み、何を変更し、どの検査を実行するかを案内します。

[日本語サイト](https://soracraftjewelry.com/ja/) · [English](https://soracraftjewelry.com/en/) · [GitHub Pages](https://rozawa619.github.io/japanese-craft-jewelry/ja/) · [コピー用の引継ぎ依頼文](docs/ai-handoff.md#コピーして使う)

## 最初に読むもの

| 目的 | 入口 |
| --- | --- |
| 開発を引き継ぐ | [START_HERE](START_HERE.md) → [編集の共通ルール](AGENTS.md) → [引継ぎ台帳](docs/handoff-status.json) |
| ChatGPT・Codexに依頼する | [ツール別の依頼文](docs/ai-handoff.md#コピーして使う) |
| 現在の公開/完了/残条件 | [引継ぎ状態](docs/handoff.md)・[公開appとActions](docs/deployment-results.json) |
| 起動・本番同等build・公開・復旧 | [セットアップ](docs/setup.md) |
| 要件・設計・タスク・検証をつなぐ | [フロンティアエンジニアリング](docs/frontier-engineering.md) · [仕様索引](specs/README.md) |
| 商品/価格/本文/店舗/画像を更新 | [編集ガイド](docs/editing-guide.md)・[データ案内](src/data/README.md) |
| 構造と変更の影響を確認 | [architecture](docs/architecture.md)・[検証ガイド](docs/verification-guide.md) |
| 全prompt・画像原本・過去納品ZIP | [GitHub配布資料の案内](docs/handoff-assets.md)・[URL/SHA一覧](docs/handoff-assets.json) |
| このMarkdownが何のためにあるか調べる | [Markdownの案内](docs/markdown-guide.md) |

## 現在の基準

SORAのSNSプロフィール用ページから、特集商品と旅先ごとのセレクトへ進めます。媒体別のURLと更新の正本は[仕様029](specs/029-sora-profile-links/spec.md)を参照してください。

[仕様044](specs/044-top10-seven-craft-jewelry/spec.md)で、観光Top10の10都道府県すべてが各7点以上になりました。大阪1点、福岡・奈良・山梨・北海道・愛知は各2点の計11点を追加しています。 [選定した11点の一次情報](docs/research/top10-seven-craft-jewelry-2026-11-28.md)

v0.34.0では掲載4点だった県を優先して111点を追加し、47都道府県すべてが各7点以上、全国で338点になりました。 [追加商品の一次情報](docs/research/seven-per-prefecture-2026-12-02.md)

現在の掲載数、成立している購入案内、店舗、画像の集計は[引継ぎ台帳](docs/handoff-status.json)の `snapshot` と[公開記録](docs/deployment-results.json)で確認できます。

掲載中の作品は売り切れ後も紹介を続けます。日英の商品ページと元の品番・色を維持し、購入案内は同一作品の現行情報に合わせます。 [編集方針と実装](specs/068-stable-catalog-availability/spec.md) · [購入不可・要確認一覧](docs/research/purchase-unavailable-2026-12-12.md)

公式写真との照合を保留していた197商品を再確認し、同じ品番・色の写真で違いを確認できたAI画像を更新しました。配信している版とアプリSHAは公開記録で確認できます。 [公開記録](docs/deployment-results.json) · [商品別の再照合台帳](docs/research/official-photo-followup-2026-12-12.tsv) · [再照合と検証](specs/067-official-photo-followup/validation.md)

前回のv0.44.3では、全国532商品の初回照合で差が確認できた95商品の画像136枚を更新しました。 [初回の照合と公開検証](specs/066-official-photo-comparison/validation.md)

県内地図の未掲載エリアを優先し、山形・最上など28エリアに各1点を追加しました。当時の公開数は366点でした。その後、ヱガホ1点を公開保留にしました。この追加時点で、全271エリアのうち未掲載は189から161へ減りました。 [商品ごとの確認記録](docs/research/empty-area-jewelry-2026-12-03.md)

未掲載92エリアの商品候補を調査し、24エリアに各1点を追加しました。全国の未掲載は271エリア中90です。 [商品・エリア別の確認](docs/research/remaining-travel-area-jewelry-2026-12-09.md)

日英の商品一覧を8点ずつ表示し、比較表を折りたたみました。 [操作と検証](specs/052-compact-product-pagination/validation.md)

広告リンクの公開設定と提携申請の進捗は[広告運用](docs/affiliate-operations.md)を参照してください。広告表示・同意の残条件は[運営上の残条件](docs/remaining-task-audit-v17.md)で確認できます。

## まず起動する

サポート中のNodeと、`package.json`で指定されたpnpmを用意します。導入手順は[セットアップ](docs/setup.md)を参照してください。

~~~sh
git clone https://github.com/rozawa619/japanese-craft-jewelry.git
cd japanese-craft-jewelry
node scripts/check-runtime.mjs
pnpm install --frozen-lockfile
pnpm dev
~~~

表示されたLocal URLの`/ja/`と`/en/`を開きます。`.env`なしではpreview/noindexです。公開と同じbase/metadataでの検査は[setup](docs/setup.md#本番同等のローカル検査)を使います。ブラウザー検証にはChrome本体が必要です。

## 県内を地図から探す

47都道府県の県ページに、271エリアから選べる地図を追加しました。掲載点数と未掲載を地図と日英の一覧で確認できます。 [地図の仕様](specs/048-prefecture-region-maps/spec.md)

## どこを直すか

| 内容 | 正本 |
| --- | --- |
| 商品の事実・国内と海外の価格・購入URL・日英の紹介 | [県内の商品データ](src/data/README.md)と日英の`src/content/products/` |
| 県内エリア・工房・店舗 | `src/data/prefectures/<県ID>/`。Google Mapsの埋め込みは`src/lib/store-map-embeds.ts` |
| 共通の分類・販売者・広告プログラム | [共通データ](src/data/shared/catalog.json) |
| 着用・単体画像と掲載根拠 | [商品レコード](src/data/README.md)の `editorialImage`・`detailImage`、[画像の権利・出所](docs/assets.json)、[画像原本と生成記録](docs/handoff-assets.md) |
| 調査・出典と確認日 | `docs/research/sources.json`・[research](docs/research/) |
| Hero/地図/写真サイズ | `RegionHero.astro`、`JapanJewelryMap.astro`、`RegionSelection.astro`・[編集ガイド](docs/editing-guide.md) |

## 変更の流れ

1. 新しい依頼とAGENTSを確認し、`git status --short`で既存変更を保護する。
2. 正本と影響を特定し、仕様・タスク・実装を対応させる。商品追加は一次情報確認とdraftから始める。
3. [検証マトリクス](docs/verification-guide.md#変更別に検証を選ぶ)で必要な検査を選ぶ。`pnpm verify`や追加検査を本番同等設定で実行し、reportを作業固有名で保存する。
4. 公開が依頼範囲ならGitHub Actionsの対象SHAと実URLを確認する。文書だけの変更とアプリの公開を混同しない。
5. 引継ぎ状態、仕様/検証と関連文書を更新する。GitHub原本は[SHA付き取得CLI](docs/handoff-assets.md#shaを検証して取得する)、source ZIPの再作成は`pnpm package:delivery`を使う。

## 日本人女性の人物画像023

[023の方針と履歴](docs/japanese-model-styling-v21.md)・[仕様/検証](specs/023-japanese-model-styling/)を参照します。22枚を新生成・採用、36枚を保持、旧22URLは非配信です。生成記録を保持し、新しい画像変更には新しい記録を作ります。旧023の移行helperや過去の固定保全検査は、fresh cloneの起動条件にはしません。

GitHubに保存したものの一覧と、新しいcloneからの実測は[024 validation](specs/024-git-ai-handoff/validation.md)に記録します。通常buildに元PNG・隣接delivery・過去の1198ファイルZIPは不要です。現在のソースは`main`、1198はmodels-023納品時の履歴値です。
