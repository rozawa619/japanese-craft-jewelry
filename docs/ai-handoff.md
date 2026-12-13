# ChatGPT・Codexへの開発依頼

SORAを初めて扱う人は [START_HERE.md](../START_HERE.md) で作業の入口を選びます。長く使う方針、仕様、確認結果はGitに残すので、新しいチャットでも同じ版から再開できます。 [Markdownの役割](markdown-guide.md) · [作業の進め方](frontier-engineering.md)

| 目的 | 使う場所 | 始め方 |
| --- | --- | --- |
| 現状を調べる、変更案を比較する | ChatGPTのチャット | 接続済みのGitHubで[ファイル1枚から引き継ぐ](#ファイル1枚で引き継ぐ)、またはGitHub上の `START_HERE.md` のURLを渡す |
| リポジトリを編集する、コマンドで検証する | Codex | Gitの作業フォルダーをプロジェクトとして開く。Codex CLIならリポジトリのルートで `codex` を起動する |
| 自分で編集する | エディターとターミナル | [セットアップ](setup.md)、[編集ガイド](editing-guide.md)、[検証の選び方](verification-guide.md)の順で開く |

ChatGPTの通常のGitHub接続は、許可されたリポジトリの検索と読み取りに使います。接続の可否は利用環境によります。Codexは指定した作業フォルダーでファイルを操作でき、ルートの `AGENTS.md` から共通ルールを読み取ります。GitHubへの反映は、作業者が使用できるGitの権限と今回の依頼範囲を確認します。 [ChatGPTのGitHub接続](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt) · [Codexのプロジェクト設定](https://learn.chatgpt.com/docs/projects) · [AGENTS.mdの読み込み](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## ファイル1枚で引き継ぐ

1. ChatGPTの「設定」から「プラグイン」を開き、自分のワークスペースで公式のGitHub連携を利用でき、対象に `rozawa619/japanese-craft-jewelry` が含まれることを確認します。通常のチャットで利用できるかはプランとワークスペース設定によります。「管理者により無効化」と出る場合は、そのワークスペースでの連携確認はそこで止まります。 [GitHub連携の公式手順](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)
2. 新しい通常のChatGPTチャットに [START_HERE.md](../START_HERE.md) だけを添付し、本文を入力せず送信します。対象リポジトリ、ブランチ、読む順番はファイルに載っています。連携が自動で使われない場合は「ファイルなどを追加」から **GitHub** を選びます。入力画面でテキストが必要な場合は「この添付を入口に、GitHub連携で現状を把握してください」と添えます。 [連携アプリの公式手順](https://help.openai.com/en/articles/11487775-connected-apps-in-chatgpt) · [添付の公式手順](https://help.openai.com/en/articles/8555545-uploading-files-audio-and-videos-to-chatgpt)
3. 回答で、GitHub連携から取得したパス、`main` のコミット、公開アプリの版・コミットが区別されているか確認します。取得経路が公開ウェブの場合は[公開URLでの検証](research/chatgpt-handoff-test-2026-12-12.md)の扱いです。連携の実行状況は[添付版の検証記録](research/chatgpt-github-attachment-2026-12-13.md)を参照します。

## コピーして使う

目的に合う例を選び、【今回の依頼】を書き換えます。共有するのは必要なリポジトリ資料と公開情報です。認証情報は共有対象から外してください。

### ChatGPTで調査・設計・レビューを頼む

~~~text
この資料を入口にSORAのサイト保守を引き継いでください。
https://github.com/rozawa619/japanese-craft-jewelry/blob/main/START_HERE.md

【今回の依頼】
ここに確認したい内容を書きます。

START_HERE.md と AGENTS.md から対象の正本と仕様をたどってください。
docs/handoff-status.json と docs/deployment-results.json で、作業の状態と公開版を区別してください。
参照したファイルとmainのコミット、両配信先、変更案、実装後に必要な検査を示してください。
参照できないファイルや、実行していない検査はその状態を記録してください。
~~~

公開リンクの読み込みに失敗した場合は、[START_HERE.mdのプレーンテキスト版](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/START_HERE.md)を渡します。ウェブを参照できない環境では、必要なファイルだけを添付します。現状把握の添付例は `START_HERE.md`、`AGENTS.md`、`docs/handoff-status.json`、`docs/deployment-results.json` です。

### Codexで実装・検証・引継ぎを頼む

~~~text
このSORAの作業フォルダーで、以下を実装してください。

【今回の依頼】
変更してほしい内容、期待する結果、GitHubへの反映や公開を含むかを書きます。

START_HERE.md と AGENTS.md を読み、Gitの状態と既存の差分を確認してください。
今回の正本を対象に作業し、要件・設計・タスク・実測を対応づけてください。
変更範囲に合う検査を実行し、結果と未確認事項を仕様と docs/handoff-status.json に記録してください。
広告・地図同意・配信設定・動画の管理は、今回許可された範囲に従ってください。
作業結果、検査、GitHubへの反映、実際の公開を区別して報告してください。
~~~

ChatGPTで整理した内容を渡す場合は、結論、対象ファイル、完成条件、根拠のURLを添えます。過去の会話は、再開時に必要な判断だけを仕様や引継ぎ台帳へ記録します。 [仕様の索引と書式](../specs/README.md) · [プロジェクトの文書索引](README.md)
