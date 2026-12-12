# SORAの開発を始める

SORAは日本各地の工芸ジュエリーを日英で紹介するサイトです。[GitHubの `main`](https://github.com/rozawa619/japanese-craft-jewelry/tree/main)が編集の出発点です。

## 最初に開く

1. [AGENTS.md](AGENTS.md)で共通の編集ルールを確認する。
2. [引継ぎ台帳](docs/handoff-status.json)で作業の状態と残りを確認する。公開中の版と配信先は[公開記録](docs/deployment-results.json)を参照する。
3. 次の表から担当する作業を選ぶ。説明書の場所や役割が分からないときは[Markdownの案内](docs/markdown-guide.md)を開く。

| やりたいこと | 開く資料 |
| --- | --- |
| ChatGPTで把握・調査・レビューを頼む | [ChatGPT用の依頼文](docs/ai-handoff.md#chatgptで調査設計レビューを頼む) |
| Codexで編集・検証を頼む | [Codex用の依頼文](docs/ai-handoff.md#codexで実装検証引継ぎを頼む)と[開発手順](docs/frontier-engineering.md) |
| 自分で初回起動する | [セットアップ](docs/setup.md#新しいcloneまたはzipから起動) |
| 県別の商品・工房・店舗を更新する | [県別データ](src/data/README.md)で県IDと商品IDを特定し、[編集ガイド](docs/editing-guide.md)へ進む |
| 検索・地図・UIを修正する | [サイト引継ぎ](docs/SITE_NEW_CHAT_HANDOFF.md)・[構造](docs/architecture.md)・[仕様索引](specs/README.md) |
| 購入先・広告・公開設定を確認する | [購入先の確認台帳](docs/research/purchase-alternatives-2026-12-12.md)・[広告運用](docs/affiliate-operations.md)・[公開手順](docs/setup.md) |

## 編集して確認する

作業用のチェックアウトで `git status --short` と現在のコミットを確認し、ほかの担当者の差分を保護します。要件が複数ある変更は[仕様テンプレート](specs/README.md#新しい仕様を書く)から始めます。個別の商品・文言などの小さな作業は既存の記録へ追記できます。

[変更別の検証](docs/verification-guide.md)から対象を選びます。文書更新は `pnpm check:docs`、県別データは `pnpm check:prefecture yamagata` の県IDを対象に替えて実行します。完了時は、変更内容、検証結果、残りを記録し、Gitの更新と実際のサイト公開を[引継ぎ台帳](docs/handoff-status.json)・[公開記録](docs/deployment-results.json)で確認できるようにします。

元画像や過去の配布物が必要な場合は[画像原本の案内](docs/handoff-assets.md)を参照します。過去のサイト変更は[履歴](docs/archive/site-change-history-through-069.md)から調べられます。

## SNSの担当と同時に作業する

サイト保守は[並行作業用の引継ぎ](docs/SITE_PARALLEL_AI_HANDOFF_2026-12-12.md)、TikTok・Instagram・Google Flowは[動画専用の引継ぎ](docs/video/NEW_CHAT_HANDOFF.md)から始めます。動画作業の現在地は[動画制作台帳](docs/video/production-status.json)を使います。
