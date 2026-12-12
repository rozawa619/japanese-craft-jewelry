# 新規ChatGPTチャットでの引継ぎ検証

2026-12-12（JST）にChatGPTの新規チャットで検証した。ログインしていない通常のチャットで、入力した資料は[公開mainのSTART_HERE.md](https://github.com/rozawa619/japanese-craft-jewelry/blob/main/START_HERE.md)のURLだけ。引継ぎの現状把握を依頼し、実際に開けた資料と開けなかった資料、公開版、変更時の編集先と検証方法を尋ねた。

## 初回

対象のmainは[`8d6c8fa`](https://github.com/rozawa619/japanese-craft-jewelry/commit/8d6c8fad9426dbd801707655b93ca67905e2922e)。回答は入口、共通ルール、引継ぎ台帳、公開記録、Markdown案内、構成、検証ガイドを確認したと報告した。公開版v0.44.6、アプリコミット `1eede1075ba0fdc3f6688b5a6d8d60f409d29b36`、県別の商品JSONと文書・県別それぞれの検査コマンドを特定した。

回答は配信先をGitHub Pagesだけと説明し、参照時のmainのコミットを特定しなかった。[構成図](../architecture.md#全体像)にも独自ドメインがなかったため、配信先を両方明示した。入口に公開版・アプリのコミット・mainのコミットの確認先と、ページを取得しにくい場合のプレーンテキスト版を追記した。

回答中で開いたとされた資料は回答の自己申告として扱う。別に認証なしのHTTP取得で、入口から案内された20の相対リンク先すべてが取得できることを確認した。

## 再検証

同じ依頼文とmainの同じURLを別の新規チャットに送り、[`c799991`](https://github.com/rozawa619/japanese-craft-jewelry/commit/c79999182088edccd8c9f1eab52b2bad25a49927)時点の入口を検証した。回答は公開版、公開コミット、独自ドメインとGitHub Pagesの日英URL、編集ガイド、検証ガイドを特定した。

回答では過去のサイト変更履歴の表示ページの取得に失敗し、画像管理の編集先として生成ファイルを挙げた。入口に履歴のプレーンテキスト版を追加し、入口と構成ガイドの両方に画像を変更する商品JSONの項目と、そこから作る一覧を明記した。

## 最終確認

再度新規チャットを開き、公開mainの先端だった[`b1a0055`のSTART_HERE.md](https://github.com/rozawa619/japanese-craft-jewelry/blob/b1a005512e98f78450ae81606862305b4dadf599/START_HERE.md)だけを資料として渡した。今回は公開版と配信先に加え、山形の商品画像の編集元と検証手順、変更履歴の見出しを指定して尋ねた。

- 公開版v0.44.6と公開コミットを特定し、入口として参照したGitコミットと区別した。
- 独自ドメイン（Cloudflare）とGitHub Pagesの両方を挙げた。
- `src/data/prefectures/yamagata/products/<商品ID>.json` の `editorialImage` と `detailImage` を編集元とし、生成される画像一覧と区別した。検証に `pnpm check:prefecture yamagata` と `pnpm verify` を挙げた。
- 履歴のGitHub表示ページを取得できない場合も、入口からプレーンテキスト版へ進み、実際の見出し「仕様069までのサイト変更履歴」を報告した。

別のHTTP検査では検証対象コミットの入口と相対リンク先21ファイルをすべて取得し、ローカルの内容と一致した。今回のChatGPT検証は公開URLを使った現状把握で、アカウント連携やファイル添付、ChatGPT内でのローカル操作は対象外。
