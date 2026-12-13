# 起動・公開・復旧・納品

操作はrepoのルート（package.jsonがあるdirectory）で行います。Windows PowerShell7の例を主に使います。別AIは[ai-handoff](ai-handoff.md)、日々の編集は[editing-guide](editing-guide.md)へ。

## 必要なもの

| 用途 | 要件 |
| --- | --- |
| 起動/build/unit | サポート中の修正版Nodeと固定版pnpm。バージョンは`package.json`の`engines.node`と`packageManager`を参照 |
| browser検査 | Google Chrome本体。scriptsはchannel:chromeを使うため、Chromiumだけのインストールとは別 |
| 版管理/公開 | Git。既存remoteはREADMEのrepo。pushには利用者自身の正しい権限が必要 |
| 納品ZIPの自動作成/全SHA | PowerShell7（pwsh）。Node/pnpmだけで行うsource directory書出しも別途可能 |

~~~sh
node --version
pnpm --version
pnpm install --frozen-lockfile
~~~

pnpmが未導入なら、Nodeを用意した上で`package.json`が指定する固定版を入れます。管理権限等はそのPCの方針に従ってください。

~~~sh
npm install --global pnpm@11.29.0
~~~

この資料整備でOSglobalのNodeやChromeをインストールしたという意味ではありません。依存の再現にはlockfileを使い、エラーを消すために削除したりauditの無視条件を足したりしません。

## 新しいcloneまたはZIPから起動

GitならREADMEのrepoをcloneして移動、ZIPなら展開してpackage.jsonがある階層へ移動します。.git/.env/node_modules/dist/artifactsや元PNGがないのは正常です。**docsはbuild依存のJSONを含むので全体を残します。**

[START_HERE](../START_HERE.md)が別AI向けの入口、[handoff-assets](handoff-assets.md)がGitHub原本の取得先です。`.gitattributes`はcheckoutのbytesを維持し、Windowsのautocrlfによる固定SHA記録の変更を防ぎます。新規のソース/文書はUTF-8/LFで保存し、過去のmanifest/proofを一括整形しません。

~~~sh
pnpm install --frozen-lockfile
pnpm dev
~~~

.envなしでも起動できます。初期値はbase=/・preview/noindexで、通常は表示されたLocal URLの/ja/と/en/です。Local URLの実際のportを見てください。既存.envがある作業場所では、そのPUBLIC_BASE_PATH等が適用されます。

README等のMarkdownはサイトへ自動掲載されません。画面の文章はsrc/data/とsrc/content/を編集します。

## envの扱い

[.env.example](../.env.example)は変数名だけの見本です。必要な場合だけ.env等のローカル設定へ記入し、Gitへ入れません。PUBLIC_はbuild済みHTML/JavaScriptへ公開される値で、秘密の保管先ではありません。

| 変数 | 意味 |
| --- | --- |
| PUBLIC_SITE_URL | originのみ。主配信は `https://soracraftjewelry.com`、旧配信は `https://rozawa619.github.io` |
| PUBLIC_BASE_PATH | 主配信は `/`、旧配信は `/japanese-craft-jewelry/`。それぞれのoriginと組み合わせる |
| PUBLIC_PUBLISH_MODE | 未完成はpreview/noindex。本番同等検査と実公開だけpublic |
| PUBLIC_OPERATOR_NAME | 公開名SORA |
| PUBLIC_REPOSITORY_URL | README記載の実repo URL |
| PUBLIC_CONTACT_EMAIL | 廃止済み。値を設定しても窓口の宛先には使いません。専用Gmailは下記の手順で管理します |

明示したprocess envは.envの読込みで上書きされません。Astro設定は.envを読み、readinessはproduction系envも確認するため、同じprofileを明示して使うのが確実です。詳細は[config](../astro.config.mjs)と[readiness](../scripts/readiness.ts)。

## お問い合わせ窓口の設定

日英の案内ページは `/ja/contact/` と `/en/contact/` です。運営者が公開を認めた専用Gmailだけを [共通設定](../src/config/contact.ts) の `approvedGmail` に指定します。設定は公開リポジトリと配信先に残ります。ログイン用メール、Gitの署名や個人用メールから推測しません。未確認時は空文字を保ちます。空欄や不正形式では準備中と表示し、メールリンクを生成しません。

1. [収益化チェックリスト](monetization-checklist.md) の OWN-01 で宛先と公開可否を確認し、問い合わせの利用目的と管理方法を日英Privacyと照合します。
2. 下記の検査を実行し、フッター・About・Privacyから両言語の案内を開きます。設定時は画面のアドレスと `mailto:` の宛先が一致し、追加の宛先や本文がないことを確認します。
3. 公開後に独自ドメインでも再確認します。実際の受信・返信は運営者が確認します。結果と日付のみを ADS-05 と OWN-01 に記録し、メール本文・送信者情報・認証情報は残しません。

## 本番同等のローカル検査

初回のnoindexプレビューと、本番metaを検査するbuildを分けます。以下の例は主配信のHTMLをlocalhostで検査します。旧配信も検査する場合は、1回目のブラウザ検査完了後にoriginとbaseを上の表に合わせ、別の結果ファイル名で再実行します。

ターミナルA（PowerShell）:

~~~powershell
$env:PUBLIC_SITE_URL='https://soracraftjewelry.com'
$env:PUBLIC_BASE_PATH='/'
$env:PUBLIC_PUBLISH_MODE='public'
$env:PUBLIC_OPERATOR_NAME='SORA'
$env:PUBLIC_REPOSITORY_URL='https://github.com/rozawa619/japanese-craft-jewelry'
New-Item -ItemType Directory -Path artifacts/checks -Force | Out-Null
$env:CHECK_IMAGE_REPORT_PATH='artifacts/checks/image-files.json'
$env:CHECK_DETAIL_IMAGE_REPORT_PATH='artifacts/checks/detail-image-files.json'
$env:CHECK_PRIVACY_REPORT_PATH='artifacts/checks/privacy.json'
$env:SEO_REPORT_PATH='artifacts/checks/seo.json'
pnpm readiness
pnpm verify
pnpm check:seo
pnpm check:sora-search
node scripts/astro.mjs preview --port 4323 --host 127.0.0.1
~~~

主配信のLocal URLは `http://127.0.0.1:4323/`、旧配信は `http://127.0.0.1:4323/japanese-craft-jewelry/` です。previewが動いている間は同じdistをbuildしません。ターミナル間でbaseとoriginを揃えます。SORA専用検査は一時サーバーを自分で立てるため、別のpreview起動は不要です。

~~~powershell
$env:PUBLIC_BASE_PATH='/'
$env:CHECK_BASE_URL='http://127.0.0.1:4323'
New-Item -ItemType Directory -Path artifacts/checks -Force | Out-Null
$env:CHECK_REPORT_PATH='artifacts/checks/my-change-mobile.json'
$env:CHECK_SCREENSHOT_PREFIX='my-change-mobile'
pnpm check:mobile
~~~

目的に応じてcheck:types/check:headings/check:sources等へ変え、report名も変えます。詳細は[検証matrix](verification-guide.md)。Source/SEO等は本番canonical/sitemapを前提とするため、未設定noindex buildでの全項目成功を求めません。pnpm readinessも公開設定用で、未設定localの失敗は通常起動の失敗ではありません。

macOS/Linux等では同じ値をexportし、mkdir -p artifacts/checksでdirectoryを用意します。例:

~~~sh
export PUBLIC_BASE_PATH=/japanese-craft-jewelry/
export CHECK_BASE_URL=http://127.0.0.1:4323
export CHECK_REPORT_PATH=artifacts/checks/my-change-types.json
export CHECK_SCREENSHOT_PREFIX=my-change-types
mkdir -p artifacts/checks
pnpm check:types
~~~

PUBLIC_BASE_PATHはbuildと検査で必ず一致させます。今回整えた主要QA toolは/とproject subpathを正規化しますが、既定値やportには世代差があるため、省略して自動推定へ頼らないでください。

## このWindows作業環境の補足

このPCのglobal Node24.22.1は残し、公式SHAを照合したtask-local Node24.22.3をartifacts/runtime/node-v24.22.3-win-x64へ置いてあります。同dirのpnpm.cmdは既存pnpmのJS CLIをpatched Nodeで起動する便宜的wrapperです。他PCのfresh cloneには含まれず、必要条件でもありません。

~~~powershell
$taskRuntime=Join-Path (Get-Location) 'artifacts/runtime/node-v24.22.3-win-x64'
$env:PATH=$taskRuntime+';'+$env:PATH
node --version
pnpm --version
pnpm exec node --version
~~~

pnpm --versionはpnpm自体が使うNode版の証明ではなく、pnpm exec nodeは子processの確認です。旧Nodeを固定して起動するpnpm.cmdがある場合は、上のwrapper等でpnpm本体もpatched Nodeから起動するか、利用者の通常環境を整え直します。wrapperはこのPCの実際のCLI配置に依存し、別PCへ持ち出す設定ではありません。

## よくあるエラー

| 症状 | 確認すること |
| --- | --- |
| Node is below the supported security floor | package.jsonの最低版と、実際に選択されたnodeを確認。gateを削除しない |
| Chromeが見つからない | この検査はchannel:chrome。Chrome本体を用意し、Node installと混同しない |
| 最初のpageが404/画像が出ない | build/preview/checkerのbaseと実portを揃える。CHECK_BASE_URLへrepo pathは付けない |
| Source/SEOがlocalで失敗 | noindex buildとpublic profileを混同していないか確認 |
| Another astro preview server | 表示されたPID/URLがこの作業のものか確認。該当するならnode scripts/astro.mjs preview stopで停止して再起動 |
| missing source/image/guide/reference | [編集ガイド](editing-guide.md)の更新単位を確認。validatorを緩めて隠さない |
| 外部URLが403/503 | 一時/閲覧制約と事実変更を区別。生結果を残しfresh browserで再確認してから判断 |
| npm取得がETIMEDOUT | 公式registryへの通信条件を確認し、生ログを残す。lockfile固定版が標準pnpm cacheに揃っている場合だけ`pnpm install --frozen-lockfile --offline`で再現可能。cacheがなければ通信復旧が必要。TLS検査やlockfileを無効化しない |
| 日本語JSONが読めない | UTF-8で保存、JSONの引用符/末尾カンマ/重複IDを確認。Windows旧PowerShellの文字コードにも注意 |

## 公開と復旧

mainへの反映後、主配信はCloudflare Workers Buildsと[独自ドメイン検証](../.github/workflows/verify-cloudflare-analytics.yml)、旧配信は[Pages公開Actions](../.github/workflows/deploy.yml)を対象SHA単位で確認します。実URLではorigin・base・canonicalとホスト別のCSPを照合します。解析を計測中の本番は、JavaScriptを実行せずHTTP応答を確認します。

2026-12-11の[依存関係セキュリティ保守](dependency-security-2026-12-11.md)で、旧Pages公開と独自ドメイン検証のActionsは`package.json`の`packageManager`（11.29.0）を直接導入し、両方で`pnpm audit --audit-level=low`を実行するよう揃えました。他の既存検査workflowの更新はこの作業では行っていません。開発とローカル監査も指定版を使います。県別データだけを変更した場合は既存の外部リンク監査の自動起動条件に含まれないため、必要なときは`pnpm check:links`かActionsの手動実行で確認します。 [今回の旧Pages公開Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/48743328898)

公開後は最終distとのHTML/画像SHA、日英・スマホ・対象操作を別reportで確認します。新規ドメイン/課金/CMP/本人情報の登録はこのrunbookの実行対象に含めず、[残作業](handoff.md#未完了判断が必要な事項)で判断します。

問題があれば、未commit差分を保存してから対象commitの差分を確認し、公開に問題を入れたcommitをgit revertで打ち消す方法を優先します。未関係の変更が混ざったcommitを丸ごと戻したり、reset --hard/force pushで履歴を消したりしません。戻した後もverify→Actions→実URLを確認します。現在の最終appはdeployment-results.applicationCommitに記録されています。

文書/tool/コメントだけで生成物が最終公開版と同じ場合は、今回のように検査とSHA一致を残し、不要な再公開を避けた文書commitにできます。skip ciを、実アプリの未検証変更を隠すために使いません。

## Gitだけからの引継ぎを再確認する

[引継ぎ専用の検証](../.github/workflows/verify-handoff.yml)はGitHub Actionsの手動実行です。新しいrunnerで依存導入、通常の検査、SEO、元PNGなしの着用画像記録、文書、Pagesの出力を照合します。リポジトリを読む権限で検査します。

依存や生成物がまだない新規クローンで `node scripts/check-handoff-portability.mjs --preflight` を実行し、引継ぎ入口と検証資料がGitにあることを確認します。次にGitHub Pages用の本番設定でビルドし、`node scripts/check-handoff-portability.mjs --dist` で全生成物を[引継ぎ台帳](handoff-status.json)の `production.githubPagesFileManifest` に照合します。この照合は公開中の版の再現確認に使い、制作途中の変更は[変更別の検証](verification-guide.md#変更別に検証を選ぶ)で確認します。配信後は[公開記録](deployment-results.json)に実URL検査を記録し、Pagesの完全なファイル一覧を取得した場合はアプリのコミットと公開ジョブに対応する照合資料を登録します。

Pagesの照合資料を更新するときは、対象のActions成功ジョブから `github-pages` 成果物を取得し、アーカイブのSHA-256をGitHubが記録した値と照合します。成果物内の各ファイルの相対パス・バイト数・SHA-256を、[現行の照合資料](delivery-proofs/pages-v0.44.6-sha256.json)と同じ形式で `docs/delivery-proofs/` に保存します。引継ぎ台帳の対象版・コミット・Actionsの実行IDと揃え、`--dist` で再確認します。

## 納品ZIPを作る

source directoryの書出しだけならpnpm packageです。既存exportはsource-backupへ残ります。ZIPと全SHAまで作るならPowerShell7で次を実行します。

~~~powershell
pnpm package:delivery
~~~

名前を固定する例（同じRevisionで再作成すると旧版をbackupへ保存）:

~~~powershell
pwsh -NoProfile -File scripts/package-delivery.ps1 -Revision docs-017
~~~

既定でexportも実行します。-SkipExportは、exportを先に用意して検証だけしたい場合に限ります。共通の除外ルールから現在のrepo対象ファイルを列挙し、exportの欠落・余分なファイル・SHA不一致で停止します。件数はcatalog/registryから読み、50/98へ固定していません。

隣接japanese-craft-jewelry-deliveryへ、source/、版付きZIP、latestのjapanese-craft-jewelry-source.zip、外部package-verification JSONを作ります。ZIPはcandidateを検証後に確定し、旧ZIP/既存export/同名proofをbackupへ保持。通常のpnpm packageも同じルールで、書込み前に保存先の祖先・入力内のリンク/junctionを検査します。リンク経由の作業場所や納品先は使えないため、実体のあるdirectoryへ置いてください。

対象から除外するのは.env系（ルートの.env.exampleだけ含む）、.npmrc/.netrc/_netrc/.pypirc/.git-credentials、秘密鍵に使われる.pem/.key/.pfx/.p12、依存実体/dist/artifacts等の生成directory、ルートの.log、台帳の退役画像です。任意のファイル本文にあるtokenや個人情報まで自動検出する機能ではないので、追加ファイルは内容も確認してください。repo→export→ZIPの対象ファイル集合と全件SHAを照合し、ZIP自身のSHAはZIP外へ記録します。全Git履歴の秘密監査ではありません。PowerShell7.0の.NETでも使えるSHAの16進表記処理ですが、実行環境自体はサポート中のPowerShellを選んでください。

元PNG/私的QA画面はsourceとは別資料。原本がなくても通常build/verifyはでき、新規画像制作時には生成記録と権利を確認します。完了時は[handoff](handoff.md)・deployment-results.sourceDeliveryを新しいproof/実測へ合わせて再exportし、最後の文書を含むZIPをもう一度照合します。
