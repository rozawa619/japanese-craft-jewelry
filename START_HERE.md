# 別のAIへ引き継ぐ入口

## サイト構築を新しいチャットに引き継ぐ場合

**[サイト専用の引継ぎ書](docs/SITE_NEW_CHAT_HANDOFF.md)** から開始してください。最新の公開版、読む順番、編集する正本と検証方法をまとめています。新チャットには[コピー用の引継ぎ文](docs/SITE_NEW_CHAT_HANDOFF.md#新チャット貼付用のプロンプト)を貼れます。

**2026-12-12：SNS動画とサイト保守を別AIで並行する場合は、[サイト保守・集客改善の専用引継ぎ](docs/SITE_PARALLEL_AI_HANDOFF_2026-12-12.md)を優先します。** SNSログインなしで進められる修正候補と、スマートフォン検索欄の再現条件・修正記録をまとめています。動画の制作・公開照合はログイン可能な元チャットで担当します。

### 今回の作業から読むファイルを選ぶ

SORAの保守は、[フロンティアエンジニアリングの手順](docs/frontier-engineering.md)に沿って要件、作業範囲、検証をつなぎます。新しい仕様は[Kiro形式の要件・設計・タスク](.kiro/specs/070-frontier-engineering/requirements.md)を使います。

- 商品・地域は[県別データの案内](src/data/README.md)から対象県と商品IDを開く。
- 購入・店頭在庫の確認は[商品別の最新台帳](docs/research/purchase-alternatives-2026-12-12.md)を開く。
- 現在の公開版は[公開記録](docs/deployment-results.json)、作業の残りは[引継ぎ台帳](docs/handoff-status.json)で確認する。

既存機能は[仕様索引](specs/README.md)、過去の変更は[サイト変更履歴](docs/archive/site-change-history-through-069.md)から必要な箇所を開きます。

## TikTok・Instagram・Google Flowの制作を引き継ぐ場合

動画制作は最新mainの **[新チャット完全引継ぎ書](docs/video/NEW_CHAT_HANDOFF.md)** から始めてください。コピペ用の引継ぎ文も掲載しています。[動画SDD](docs/video/spec.md)、[Flow共通テンプレート](docs/video/flow-template.md)、[制作台帳](docs/video/production-status.json)、[TikTok公開台帳](docs/video/tiktok-publication-registry.json)を確認し、制作台帳から現在回とその指示文を開きます。

別チャットや別のAIでも、新作を選ぶ前にサイト原本の9:16の収まりを確かめます。出力で冒頭の見切れや、ほくろ・単独の濃い点が見えたテイクは要修正と記録します。 [構図と肌の基準](docs/video/NEW_CHAT_HANDOFF.md#今後の全動画に共通する基準)

Instagramリールの紹介文は、[キャプションテンプレート](docs/video/instagram-caption-template.md)と対象episodeを参照してください。本文と公開確認も同じ動画制作の台帳からたどれます。

## 読む順番

1. [AGENTS.md](AGENTS.md)：現在有効な制作・調査・画像・広告・検証の規則。
2. [handoff-status.json](docs/handoff-status.json)：現在の状態、公開app、完了済み作業、正本、外部情報が必要な残条件。
3. [現在状態](docs/handoff.md)と[編集ガイド](docs/editing-guide.md)：今回触るファイルを特定。
4. [セットアップ](docs/setup.md)と[検証ガイド](docs/verification-guide.md)：起動と変更に応じた検査。
5. [仕様索引](specs/README.md)から今回の作業に対応する要件と検証を開く。

全世代の検証JSONを最初から読む必要はありません。GitのHEADは文書更新を含み、実際に公開されたappのSHAとは異なる場合があります。[deployment-results.json](docs/deployment-results.json)が公開の正本です。

## 起動

サポート中のNodeと、`package.json`で指定したpnpmを用意します。使用した検証環境と起動設定は[セットアップ](docs/setup.md)にあります。ChromeとGitの認証は必要な作業環境で用意します。

~~~sh
git clone https://github.com/rozawa619/japanese-craft-jewelry.git
cd japanese-craft-jewelry
node scripts/check-runtime.mjs
pnpm install --frozen-lockfile
pnpm dev
~~~

表示されたLocal URLの`/ja/`または`/en/`を開きます。`.env`なしの初期状態はプレビュー/noindexです。本番同等のbuild、JA/EN・スマホ検査、公開と復旧のコマンドは[setup](docs/setup.md#本番同等のローカル検査)にあります。ブラウザー検査にはChrome本体が必要です。

通常の編集・buildに必要なソース、商品本文、画像WebP、調査出典、生成指示、台帳、仕様、検証JSONはGitにあります。`artifacts/`、作成者PCのNode、隣接delivery、元PNGの存在を通常作業の前提にしません。

## 画像原本・過去の納品物

[画像原本と配布資料](docs/handoff-assets.md)からGitHub上のZIPを取得できます。[配布一覧](docs/handoff-assets.json)にURL・容量・SHA256を記録し、`node scripts/fetch-handoff-asset.mjs --list`で一覧を表示できます。v0.44.4で制作したPNGは[画像照合067の採用原本](docs/handoff-assets.md#画像照合067の採用原本)を参照してください。現行のAI画像1,069枚（着用534・商品単体535）は`public/images/`にあります。復旧した5商品は過去に掲載した画像を使っています。

023の`apply-japanese-model-styling.mjs`は完了済み22枚の移行専用、`check-japanese-model-preservation.mjs`は旧画像を残した当時のcheckout専用です。fresh cloneの起動や通常編集の必須手順にはしません。新しい画像変更は新しい仕様/manifestで記録し、023の固定集合・過去の証拠を書き換えて通しません。

## 続きの作業

新しい依頼を確認し、`git status --short`で既存の変更を保護します。変更する正本と検証範囲を決め、仕様・実装・検証・引継ぎを揃えます。着用画像は架空の日本人成人女性の設定です。現在の方針は[AGENTS.md](AGENTS.md#画像とui)を参照し、新規画像にはユーザーの最新の希望を反映します。

広告の公開状態・申請進捗は[広告運用](docs/affiliate-operations.md)と[公開記録](docs/deployment-results.json)を参照します。申請や契約などの外部操作は依頼の範囲に従います。

最後に必要な検査、変更ファイル、未実施範囲と残条件を記録します。公開が依頼範囲なら対象SHAのActionsと実URLを確認します。資料だけの変更で公開済みサイトを変更したことにはしません。

別AIへ貼る短い依頼文は[こちら](docs/ai-handoff.md#コピーして使う)です。
