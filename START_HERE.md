# SORAの開発を始める

作品画像は[仕様112の表示結果](specs/112-image-coverage/validation.md)と[作品ごとの注意書き](src/config/product-image-notes.json)を確認してください。全623作品の着用図・単体図を表示しています。過去の比較結果と、現在どの図を表示しているかは区別します。

[Miorizora Japan](https://travel.soracraftjewelry.com/ja/) へは新しい旅行用ホストを直接使います。日英の地域対応と公開後の確認は[仕様111](specs/111-travel-domain/validation.md)を参照してください。

収益化・日英窓口・アクセス分析は[収益化チェックリスト](docs/monetization-checklist.md)が正本です。登録・申請・受取準備は[アフィリエイト管理台帳](docs/affiliate-management.md)で確認します。AdSense審査前の現在の状態は[仕様078の検証](specs/078-adsense-review-preflight/validation.md)と[運営者の操作順](docs/monetization-google.md)を確認し、本人待ちを飛ばして実行可能なIDへ進みます。商品追加、画像、動画は従来の入口を使います。

SORAは日本各地の工芸ジュエリーを日英で紹介するサイトです。[GitHubの `main`](https://github.com/rozawa619/japanese-craft-jewelry/tree/main)が編集の出発点です。

## このファイルを1枚だけ添付するとき

SORAの保守を引き継ぐ場合の入口です。添付だけで送られたときの依頼は「サイト保守の現状把握」です。利用できるGitHub連携で `rozawa619/japanese-craft-jewelry` の `main` を開き、リポジトリ上の `START_HERE.md`、`AGENTS.md`、`docs/handoff-status.json`、`docs/deployment-results.json` を参照します。続いて、下の表から今回の作業に必要な資料を選びます。

回答には、GitHub連携で実際に読めたパス、確認できた `main` のコミット、公開版と両配信先、台帳にある次の作業、編集先と検証方法を記します。提携・広告の状態に触れる場合は[広告運用](docs/affiliate-operations.md)を開き、申請の進捗と広告リンクの配信状態をそれぞれ確認します。ファイルを編集・公開する場合はチャットで依頼された範囲に従います。連携が使えない、または最新コミットを取得できない場合はその旨を報告します。公開URLで確認した場合は、取得経路を公開ウェブと記します。 [添付とGitHub連携の手順](docs/ai-handoff.md#ファイル1枚で引き継ぐ)

添付やコピーで受け取った場合も、[GitHub上の最新の入口](https://github.com/rozawa619/japanese-craft-jewelry/blob/main/START_HERE.md)から関連資料を開けます。GitHubの表示ページを取得できない場合は[プレーンテキスト版](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/START_HERE.md)を試し、文書内の相対パスも同じリポジトリ・参照先から開きます。

## 最初に開く

1. [AGENTS.md](AGENTS.md)で共通の編集ルールを確認する。
2. [引継ぎ台帳](docs/handoff-status.json)の `handoff.nextAction` で残りを確認する。[公開記録](docs/deployment-results.json)の `version` と `applicationCommit` が公開版です。Gitの最新コミットは[mainのコミット履歴](https://github.com/rozawa619/japanese-craft-jewelry/commits/main/)または `git rev-parse origin/main` で別に確認します。
3. 次の表から担当する作業を選ぶ。説明書の場所や役割が分からないときは[Markdownの案内](docs/markdown-guide.md)を開く。

公開先は[独自ドメイン（Cloudflare）](https://soracraftjewelry.com/ja/)と[GitHub Pages](https://rozawa619.github.io/japanese-craft-jewelry/ja/)の2つです。どちらも日英で配信しています。公開記録ではそれぞれ `customDomain` と `publicUrls` を参照します。

現状把握の依頼では、参照した資料、確認できたGitのコミットと公開版、次の作業、対象の編集先と検証方法を報告します。開けない資料や未実行の検査はその状態を明記します。

| やりたいこと | 開く資料 |
| --- | --- |
| ChatGPTで把握・調査・レビューを頼む | [ChatGPT用の依頼文](docs/ai-handoff.md#chatgptで調査設計レビューを頼む) |
| Codexで編集・検証を頼む | [Codex用の依頼文](docs/ai-handoff.md#codexで実装検証引継ぎを頼む)と[開発手順](docs/frontier-engineering.md) |
| 自分で初回起動する | [セットアップ](docs/setup.md#新しいcloneまたはzipから起動) |
| 県別の商品・工房・店舗を更新する | [県別データ](src/data/README.md)で県IDと商品IDを特定し、[編集ガイドの実例](docs/editing-guide.md#1-商品名と紹介文を変える)へ進む。県に属する商品は `src/data/prefectures/<県ID>/products/<商品ID>.json` にある |
| 商品の検索タイトルや選び方を見直す | [検索タイトル・比較の設計](specs/085-product-search-review/design.md)・[商品別の出典再確認](specs/085-product-search-review/source-recheck.md)を確認し、商品IDのJSONを編集する。 |
| 商品画像の参照を変える | 商品JSONの `editorialImage` と `detailImage` が編集元。画像のバイトは `public/images/`、権利と出所は[画像台帳](docs/assets.json)を確認する。 `src/data/editorial-images.json` は生成される一覧 |
| 商品画像を公式写真と照合する | [一致性の基準と差し替え手順](specs/099-product-fidelity/requirements.md)・[照合と候補の台帳](docs/research/fidelity-099/decisions.json) |
| 検索・地図・UIを修正する | [サイト引継ぎ](docs/SITE_NEW_CHAT_HANDOFF.md)・[構造](docs/architecture.md)・[仕様索引](specs/README.md) |
| 全体の写真付きの導線を更新する | [作品・産地・工房・技法・素材の導線](specs/088-sitewide-visual-discovery/design.md)・[検証手順](specs/088-sitewide-visual-discovery/validation.md) |
| 海外向けの比較・店舗案内を更新する | [仕様084と公開手順](specs/084-overseas-discovery/validation.md)・[別の観光エリアへの店舗案内追加](specs/091-second-shop-areas/requirements.md)・[県別データと更新手順](src/data/features/README.md) |
| 商品一覧の検索・素材ガイド・画像サイトマップを更新する | [仕様100](specs/100-discovery-integration/requirements.md)・[検証](specs/100-discovery-integration/validation.md) |
| 商品一覧のページ分割と遅延読み込みを更新する | [仕様102](specs/102-static-catalog/requirements.md)・[検証](specs/102-static-catalog/validation.md) |
| 購入先・広告・公開設定を確認する | [購入先の確認台帳](docs/research/purchase-alternatives-2026-12-12.md)・[広告運用](docs/affiliate-operations.md)・[公開手順](docs/setup.md) |

## 編集して確認する

作業用のチェックアウトで `git status --short` と現在のコミットを確認し、ほかの担当者の差分を保護します。要件が複数ある変更は[仕様テンプレート](specs/README.md#新しい仕様を書く)から始めます。個別の商品・文言などの小さな作業は既存の記録へ追記できます。

[変更別の検証](docs/verification-guide.md)から対象を選びます。文書更新は `pnpm check:docs`、県別データは `pnpm check:prefecture yamagata` の県IDを対象に替えて実行します。完了時は、変更内容、検証結果、残りを記録し、Gitの更新と実際のサイト公開を[引継ぎ台帳](docs/handoff-status.json)・[公開記録](docs/deployment-results.json)で確認できるようにします。

元画像や過去の配布物が必要な場合は[画像原本の案内](docs/handoff-assets.md)を参照します。過去のサイト変更は[履歴](docs/archive/site-change-history-through-069.md)で調べられます。表示ページを取得できないときは[履歴のプレーンテキスト版](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/docs/archive/site-change-history-through-069.md)を使えます。

## SNSの担当と同時に作業する

サイト保守は[並行作業用の引継ぎ](docs/SITE_PARALLEL_AI_HANDOFF_2026-12-12.md)、TikTok・Instagram・Google Flowは[動画専用の引継ぎ](docs/video/NEW_CHAT_HANDOFF.md)から始めます。動画作業の現在地は[動画制作台帳](docs/video/production-status.json)を使います。
