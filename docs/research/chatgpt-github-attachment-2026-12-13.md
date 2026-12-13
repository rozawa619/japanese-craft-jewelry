# START_HERE添付とChatGPTのGitHub連携の検証

2026-12-13（JST）。ログイン済みの新規ChatGPTチャットに [START_HERE.md](../../START_HERE.md) だけを渡し、GitHub連携で `rozawa619/japanese-craft-jewelry` の最新の `main` を確認できるか調べた。

## 初回のワークスペースでのGitHub連携の状態

利用できたログイン済みのワークスペースで、新規チャットのプラグイン検索に接続済みのGitHubが表示されなかった。公式「GitHub」プラグインの詳細ページを開くと、「管理者により無効化」と表示された。既存のブラウザープロファイルではChatGPTのログイン画面が表示された。このワークスペースでのGitHub連携によるファイル取得とコミット確認は未実施。 [OpenAIのGitHub連携の公式手順](https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt)

## 入口の更新

添付されたファイルの中にリポジトリ名・ブランチ・最初に読むファイルを明記した。回答では連携で取得したパスとブランチのコミットを、公開アプリの版とコミットから分ける。連携が利用できなければ取得経路と未確認の範囲を記録する。 [添付と連携の手順](../ai-handoff.md#ファイル1枚で引き継ぐ)

## 添付だけの送信で確認できたこと

- ChatGPTデスクトップ版の通常のChatモードで新規チャットを開き、更新した `START_HERE.md` 1枚を、依頼文を入力せずに送信できた。添付のSHA-256は `5b347207a91c61516c9061e1908801ea8118b839092c0f93d5f4b4fc8ef5b7dc`。
- 回答は添付を「サイト保守の現状把握」として扱った。連携を利用できないと明記し、公開ウェブから `START_HERE.md`、`AGENTS.md`、`docs/handoff-status.json`、`docs/deployment-results.json` の関連箇所を取得したと報告した。
- 回答は公開版v0.44.6、両配信先、商品画像を編集する県別商品JSONと検証方法を特定した。公開コミットは取得し、GitHub Commits APIの取得と `main` の最新コミットの特定は未確認と報告した。添付した更新版をコミットする前の検証なので、回答中でも添付版と取得した公開版の差を明記した。
- 別のHTTP検査では、当時の公開 `main` が `7592c84f6e01d0c5b6519d3b7af4658bbcc8b232` であることと、主要資料7件がGitの内容と一致することを確認した。前日の[公開URLからの引継ぎ](chatgpt-handoff-test-2026-12-12.md)と同じく、これらは公開ウェブの確認。

## GitHub連携を選べるアカウントでの確認

ログイン済みの新しい通常チャットで、添付メニューから公式のGitHubを選択した。公開 `main` の [`10191f7`](https://github.com/rozawa619/japanese-craft-jewelry/commit/10191f7df6d1da04e1cf565e0294a1c4f7983373) とファイル内容が一致する `START_HERE.md` 1枚を添付し、本文を入力せず送信した。

回答はGitHub連携を使ったと報告し、検証時点の `main` のコミット、公開アプリv0.44.6のコミット `1eede1075ba0fdc3f6688b5a6d8d60f409d29b36`、両ホスト、優先3商品の在庫確認、商品・画像の編集先と検証手順を特定した。 `main` のコミットは別のGit取得と一致した。UIで確認したのは、送信済みのGitHub選択、回答での利用報告、取得内容。GitHub側の個別呼び出しログは画面に表示されなかった。

回答は提携申請を「未申請」としていた。引継ぎ台帳と保守の案内に同じ古い記述が残っていたので、[広告運用](../affiliate-operations.md)の記録に従い、Creema・BEAMSの申請済み・承認待ちと、公開サイトの通常リンクを区別した。

## 修正後の確認

ログイン済みの別の新規チャットに、公開 `main` の [`9ee90e1`](https://github.com/rozawa619/japanese-craft-jewelry/commit/9ee90e192357334debba1c51afb4b7415e697102) と同じファイルを1枚だけ送信した。本文の入力とメニューからのGitHub選択は行わなかった。選択したローカルファイルは `START_HERE.md`。添付欄の表示名は `START_HERE(1).md`、ファイルのSHA-256は `e2429c13654cd9def514d4b6e67e8bb092be3f88bfd1ab2490eb331bb6ed6d84`。

- 回答はGitHub連携で資料を取得したと報告し、添付に記載していない最新 `main` のコミット `9ee90e192357334debba1c51afb4b7415e697102` を示した。公開アプリのコミット・版・両配信先を区別した。
- [作業ルール](../../AGENTS.md)、[引継ぎ台帳](../handoff-status.json)、[公開記録](../deployment-results.json)、[広告運用](../affiliate-operations.md)など12資料を参照したと報告し、画像の編集元と県別の検証を示した。
- CreemaとBEAMSの「申請済み・承認待ち」と、広告リンクの未有効化をそれぞれ回答した。通常チャットの画面に個別の連携呼び出しログは表示されなかった。
