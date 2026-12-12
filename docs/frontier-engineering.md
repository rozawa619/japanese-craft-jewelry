# SORAのフロンティアエンジニアリング

AWS re:Invent 2026のDeveloper KeynoteとKiroの実践ガイドを2026-12-12 JSTに確認した。SORAでは、人が完成条件と作業範囲を決め、AIが必要な正本だけ読み、手元で検証して結果を引き継げるようにする。 [AWS基調講演](https://www.youtube.com/watch?v=4AiKCcx825g&t=1297s) · [Kiroの実践ガイド](https://kiro.dev/topics/frontier-engineering/)

参照したKiro Crew 0.15.0は2026-12-11公開。ここで採用するのはリポジトリと検証の整理で、Kiro IDE・CLI・Crewの利用は任意。公開経路は引き続き独自ドメインとGitHub Pagesで管理する。 [Kiro Crewのリリースノート](https://kiro.dev/changelog/crew/) · [SORAの公開記録](deployment-results.json)

## 作業の入口を選ぶ

最初に `git status --short` と最新のGitの状態を確認し、今回の完成条件・変更範囲・検証を特定する。過去の版と最新の状態は[引継ぎ台帳](handoff-status.json)と[公開記録](deployment-results.json)を使い分ける。

| 作業 | 最初に読む正本 | 最初の確認 |
| --- | --- | --- |
| 1県・1商品の更新 | [県別データの説明](../src/data/README.md)と対象商品の編集ファイル。掲載仕様と公式出典 | `pnpm check:prefecture yamagata` の県IDを対象に替える |
| 県境を越える記事、地図、検索、UI | [サイト引継ぎ](SITE_NEW_CHAT_HANDOFF.md)から該当する機能の仕様と正本へ進む | [検証ガイド](verification-guide.md)にある対象機能の検査 |
| 購入・広告・プライバシー | [購入案内の仕様](../specs/069-purchase-availability-followup/spec.md)、[広告運用](affiliate-operations.md)、[運用ガイド](operations.md) | 商品ID・販売仕様・出典の突き合わせ。広告や地図は `pnpm check:privacy` を含む検証 |
| 文書・引継ぎ | [START_HERE](../START_HERE.md)、今回の仕様、[文書一覧](README.md) | `pnpm check:docs` |
| SNS動画 | [動画専用引継ぎ](video/NEW_CHAT_HANDOFF.md)と現在回の指示文 | 原本画像IDと商品IDを照合 |

## ファイル形式と正本

| 内容 | 保存する場所と形式 |
| --- | --- |
| AI共通ルール | [AGENTS.md](../AGENTS.md)を正本とする。Kiro向けの[商品編集](../.kiro/steering/catalog.md)と[公開検証](../.kiro/steering/site-verification.md)は該当作業で読む入口 |
| 新規の機能・運用変更 | `.kiro/specs/<番号>-<名前>/` の `requirements.md`、`design.md`、`tasks.md`。バグ修正はKiroの `bugfix.md` を使える |
| 受け入れ条件と結果 | 要件IDをタスクと `validation.md` に対応させる。実行したコマンド・環境・結果・残条件を書く |
| 掲載商品 | [県別のJSON](../src/data/README.md)。県IDのある商品は先頭の県フォルダーに1ファイル、県IDのない商品は[sharedの正本](../src/data/shared/) |
| 日英本文と画像 | [商品本文のMarkdown](../src/content/products/)と[公開画像のWebP](../public/images/)。商品IDと画像台帳の関連を使う |
| 根拠・測定・状態 | [根拠のJSON](research/sources.json)、商品別点検はTSVまたはMarkdown、集計して引き継ぐ実測と状態はJSON |
| 従来の仕様 | [specsの索引](../specs/README.md)から当時の仕様と結果を参照する |

新規・編集する文書とJSONはUTF-8、LFで保存する。既存の検証ファイルや画像のハッシュを使う作業では当時のバイトを保つ。生成される集約JSONは県別と共有の正本から再生成する。Kiroの標準3文書に加えて、SORAでは `validation.md` に実測を残す。 [Kiro Specs](https://kiro.dev/docs/specs/) · [Kiro Steering](https://kiro.dev/docs/steering/)

## 依頼を分け、結果を結びつける

1. 要件に依頼内容、対象、守る条件、確認できれば完了とする条件を書く。単独商品の確認や文言修正は、既存の調査・検証記録に追記する方法も使う。
2. 設計で書き換える正本、他担当との境界、テスト方法を示す。独立した県や調査は並行できる。共有データとビルド出力は担当を決め、同じファイルを同時に変更しない。
3. タスクは結果を単独で検証できる大きさにし、要件IDと結びつける。まず県別または文書の検査を実行し、サイトを変更する場合は `pnpm verify` と影響に合う日英・スマホ・両配信の検証へ進む。
4. 実行結果と未確認を `validation.md` に記録する。Gitの文書更新と本番アプリの公開SHAを分けて引き継ぐ。

設定・外部連絡・契約・広告・SNS操作は依頼で許可された範囲で扱う。担当に必要なファイル・ツール・認証範囲を選ぶ。秘密はGitや作業指示に入れない。 [作業対象を絞る原則](https://kiro.dev/topics/frontier-engineering/build-for-agents/) · [すばやく検証する原則](https://kiro.dev/topics/frontier-engineering/fast-feedback-loop/) · [アクセスの境界](https://kiro.dev/topics/frontier-engineering/trust-the-boundaries/)

今回の変更は[要件](../.kiro/specs/070-frontier-engineering/requirements.md)、[設計](../.kiro/specs/070-frontier-engineering/design.md)、[タスク](../.kiro/specs/070-frontier-engineering/tasks.md)、[検証](../.kiro/specs/070-frontier-engineering/validation.md)に記録する。
