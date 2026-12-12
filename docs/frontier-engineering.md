# ChatGPT・Codexで進めるSORAの開発

人が目的と完成条件を決め、担当者やAIが必要なファイルを開いて作業し、検証結果をGitに残します。AWSのフロンティアエンジニアリングで示された、作業範囲を明確にして早く検証する考え方を使います。SORAの手順は通常のMarkdownとGitで共有します。 [AWSの実践ガイド](https://kiro.dev/topics/frontier-engineering/) · [OpenAIのCodex開発手順](https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex)

## 誰が何をするか

| 担当 | 使う手順 |
| --- | --- |
| ChatGPTで調査・設計・レビュー | GitHubの対象版、依頼内容、対象の資料を渡す。読めたファイルを示し、確認事項と提案を整理する。 [ChatGPT用の依頼文](ai-handoff.md#chatgptで調査設計レビューを頼む) |
| Codexで編集・検証 | リポジトリを開き、`AGENTS.md`、Gitの状態、依頼に関係する資料を確認して作業する。 [Codex用の依頼文](ai-handoff.md#codexで実装検証引継ぎを頼む) · [CodexのAGENTS.mdの説明](https://learn.chatgpt.com/docs/agent-configuration/agents-md) |
| 人が直接更新 | [START_HERE](../START_HERE.md)から作業別の入口を選び、[セットアップ](setup.md)で起動する。 |

## 作業の入口を選ぶ

| 作業 | 編集元・確認先 | 最初の検査 |
| --- | --- | --- |
| 県や商品の情報更新 | [県別データ](../src/data/README.md)で `src/data/prefectures/<県ID>/products/<商品ID>.json` を特定。本文が対象なら[日英の商品Markdown](../src/content/products/)を開く。 | 対象県で `pnpm check:prefecture yamagata` の県IDを替えて実行 |
| 検索・地図・一覧・UI | [サイト引継ぎ](SITE_NEW_CHAT_HANDOFF.md)、[構造](architecture.md)、[仕様索引](../specs/README.md) | [検証ガイド](verification-guide.md)から対象の操作と環境を選ぶ |
| 購入先・広告・プライバシー | [購入案内の仕様](../specs/069-purchase-availability-followup/spec.md)、[広告運用](affiliate-operations.md)、[運用ガイド](operations.md) | 商品IDと販売仕様と一次出典の照合。広告・地図の変更は `pnpm check:privacy` を含める |
| 文書・引継ぎ | [各Markdownの役割](markdown-guide.md)、[引継ぎ台帳](handoff-status.json) | `pnpm check:docs` |
| SNS動画 | [動画専用の引継ぎ](video/NEW_CHAT_HANDOFF.md)と対象回の指示文 | 動画台帳と商品・原本画像IDの照合 |

例えば山形の1商品だけ直す場合は、県別データから対象の商品IDを開き、同じ品番・色の一次出典と照合します。編集後は `pnpm check:prefecture yamagata` から始め、画面に出る情報を変えた場合は対象の日英ページも確認します。

## 要件から引継ぎまで

1. **要件**に、依頼の対象、守る条件、利用者が確認できる完成条件を書く。
2. **設計**に、変える正本、影響する日英ページ、並行作業の境界、確認方法を書く。
3. **タスク**を検証できる単位にし、要件IDを添える。共有データや生成物の編集・ビルドは担当を決める。
4. **検証**に、実行したコマンド・環境・実測・未確認を記録する。Gitの変更は[引継ぎ台帳](handoff-status.json)、公開したアプリと配信先は[公開記録](deployment-results.json)に記録する。

変更に複数の要件がある場合は[仕様のひな形](../specs/README.md#新しい仕様を書く)を使います。商品1件や文言の修正は、既存の仕様・台帳に必要な項目を追記できます。設定・アカウント・契約・外部送信・SNS投稿はその依頼の権限範囲で扱い、認証情報はGitや依頼文に入れません。

## ファイル形式

| 形式 | 用途 |
| --- | --- |
| Markdown | 保守手順、仕様、検証結果、日英の公開本文 |
| JSON | 県別・共通データ、一次出典、画像の使用記録、引継ぎと公開の状態 |
| TSV | 商品ごとに同じ列を使う調査・照合 |
| WebP | 公開する画像。採用した原本と生成の経緯は[画像資料](handoff-assets.md)を参照 |

新しい文書とJSONはUTF-8・LFで保存します。県別・共通データから作る集約JSONは[県別データの手順](../src/data/README.md)で再生成します。画像や過去の実測を照合する場合は、記録済みのバイトとハッシュを保ちます。
