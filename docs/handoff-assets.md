# GitHubに保存した画像原本と配布資料

現在の編集元はGitHubの`main`です。通常の起動・ビルドに必要なソースと公開画像はGitにあります。公開版と画像数は[引継ぎ状態](handoff-status.json)を参照してください。以下の資料は画像編集や過去の納品内容の照合に使えます。

[引継ぎ用GitHub Release](https://github.com/rozawa619/japanese-craft-jewelry/releases/tag/ai-handoff-2026-11-17)に原本と検証資料を保存しました。URL・容量・SHA256は[handoff-assets.json](handoff-assets.json)が正本です。GitHubのDownload source codeと、この独立した配布assetを混同しません。

| ID | 内容 |
| --- | --- |
| originals-0.39.0-part-1 | 採用PNG46枚、実際の編集入力PNG4枚、ファイル別SHA-256一覧 |
| originals-0.39.0-part-2 | 採用PNG20枚、実際の編集入力PNG0枚、ファイル別SHA-256一覧 |
| originals-0.40.0-part-1 | 採用PNG48枚、実際の編集入力PNG0枚、ファイル別SHA-256一覧 |
| originals-0.40.0-part-2 | 採用PNG8枚、実際の編集入力PNG0枚、ファイル別SHA-256一覧 |
| originals-0.38.0 | 採用PNG46枚、実際の編集入力PNG2枚、ファイル別SHA-256一覧 |
| originals-0.37.0 | 公式通販を確認して追加した26点の採用PNG52枚、最終編集に使った自作AIの中間PNG3枚、ファイル別SHA-256一覧 |
| originals-0.18.0 | 今回の日本人モデル22枚の元PNG、編集参照だった旧自作AI WebP22枚、全prompt/採用記録など47ファイル |
| originals-0.16.0 | 全国追加時の元PNG23枚（採用20/棄却3）と生成・採用記録、26ファイル |
| originals-0.14.0 | 以前の人物/単体AI画像の原本ZIP。過去の設定・候補も含む履歴資料 |
| originals-0.13.0 | さらに前のAI画像原本ZIP。現在の画像方針の指示として扱わない |
| source-models-023 | 0.18.0 models-023納品時点の1198ファイル/118公開画像。今回の引継ぎ024を追加する前のsnapshot |
| proof-originals-0.16.0 | 上記0.16原本ZIPの検証記録 |
| proof-originals-0.18.0 | 上記0.18原本ZIPの検証記録 |
| proof-source-models-023 | 上記source ZIPの検証記録 |

小さい3つのproofは[delivery-proofs/](delivery-proofs/)にも同じbytesで保存しています。proofに記録されたWindowsの絶対パスは当時の検証環境の記録です。別PCでそのパスを作る必要はありません。1198という件数も、その過去snapshotの値です。

## SHAを検証して取得する

Nodeで実行します。ダウンロードにGitHub認証・API keyは不要です。

~~~sh
node scripts/fetch-handoff-asset.mjs --list
node scripts/fetch-handoff-asset.mjs originals-0.18.0
~~~

保存先は`artifacts/handoff-assets/`。登録されたGitHub ReleaseのURLだけへ接続し、redirectのhost/公開DNS・TLS、サイズ、SHAを検査します。同じファイルがあれば再照合して使い、異なるファイルがあれば上書きせず停止します。取得だけでZIP展開・アプリ反映・商品再公開を行いません。GitHubの画面から直接取得した場合も、一覧のSHA256と照合してください。

## 041の修正画像の編集元をたどる

[着用5枚の生成記録](image-generation-styling-v41.json)と[単体1枚の生成記録](image-generation-solo-v41.json)で、`reference.projectAssetId` は編集の起点となった旧画像のID、`reference.gitUrl` はそのWebPを開く固定コミットのリンクです。取得したファイルのSHA-256を、着用は `replaces.sha256`、単体は `supersedes.sha256` と照合できます。

`reference.finalEditInput` が `project-asset` の2件は旧画像を参照した記録です。`initial-edit-png` の4件は初回編集を経ており、`initialEdit` に指示文と出力PNGのSHA-256があります。中間PNG本体の保管先は確認できていません。別の環境で画像の履歴を確認するときは、まずGitで取得できる起点のWebPと生成記録を参照してください。 [照合結果](../specs/041-image-quality-corrections/validation.md#編集元の追跡)

## 商品追加053の採用原本と編集入力

v0.37.0の原本は `node scripts/fetch-handoff-asset.mjs originals-0.37.0` で取得できます。ZIP内の `manifest.json` のSHA-256を、[着用画像](image-generation-styling-v53.json)と[単体画像](image-generation-solo-v53.json)の `sourceArchivePath` および `sourceSha256` と照合してください。3枚の再生成では `reference.editInputs` に実際の入力PNGを記録しています。 [アップロードとZIPの照合記録](catalog-expansion-v37-originals-verification.json)

## 商品追加054の採用原本

v0.38.0の着用・単体画像の原本は `node scripts/fetch-handoff-asset.mjs originals-0.38.0` で取得できます。ZIP内の `manifest.json` と、[着用画像](image-generation-styling-v54.json)・[単体画像](image-generation-solo-v54.json)のパスとSHA-256を照合できます。再編集に使用した入力は `reference.editInputs` に記録しています。 [原本ZIPとReleaseの照合記録](verified-national-v38-originals.json)

## 商品追加055の採用原本

v0.39.0の画像原本は、対応するIDで取得できます。画像ごとの `sourceArchiveId` を[着用画像](image-generation-styling-v55.json)または[単体画像](image-generation-solo-v55.json)で確認し、ZIPの `manifest.json` とパス・SHA-256を照合します。実際に使った編集入力は `reference.editInputs` です。 [Releaseとファイル別の照合記録](verified-national-v39-originals.json)

~~~sh
node scripts/fetch-handoff-asset.mjs originals-0.39.0-part-1
node scripts/fetch-handoff-asset.mjs originals-0.39.0-part-2
~~~

## 商品追加056の採用原本

v0.40.0の画像原本は、対応するIDで取得できます。画像ごとの `sourceArchiveId` を[着用画像](image-generation-styling-v56.json)または[単体画像](image-generation-solo-v56.json)で確認し、ZIPの `manifest.json` とパス・SHA-256を照合します。実際に使った編集入力は `reference.editInputs` です。 [Releaseとファイル別の照合記録](verified-national-v40-originals.json)

~~~sh
node scripts/fetch-handoff-asset.mjs originals-0.40.0-part-1
node scripts/fetch-handoff-asset.mjs originals-0.40.0-part-2
~~~

## 商品追加059の採用原本

`node scripts/fetch-handoff-asset.mjs originals-0.41.0` で、採用した着用・単体22枚の原本を取得できます。ZIPの `manifest.json` に原本のパス、ファイル名とSHA-256があります。[着用の生成記録](image-generation-styling-v59.json)・[単体の生成記録](image-generation-solo-v59.json)には生成時の指示、原本の照合情報、公開用の変換と目視チェックを記録しました。 [ZIPの確認結果](empty-area-v410-originals.json)

## 商品追加060の採用原本

`node scripts/fetch-handoff-asset.mjs originals-0.42.0` で、採用した着用・商品単体画像の原本を取得できます。ZIP内の `manifest.json` で原本のパス、生成ファイル名、SHA-256を照合します。採用した指示文、原本・公開用変換の記録と目視結果は[着用の生成記録](image-generation-styling-v60.json)と[単体の生成記録](image-generation-solo-v60.json)にあります。 [ZIPの照合結果](empty-area-v420-originals.json)

## 商品追加061の採用原本

`node scripts/fetch-handoff-asset.mjs originals-0.43.0` で、採用した着用・商品単体画像の元PNGを取得できます。ZIPには原本のファイル名、生成ID、SHA-256を記録した `manifest.json` があります。実際の指示文と公開画像への変換、採用時の確認事項は[着用の生成記録](image-generation-styling-v61.json)と[単体の生成記録](image-generation-solo-v61.json)にあります。 [ZIP原本の検証結果](empty-area-v430-originals.json)

## 画像照合065の採用原本

`node scripts/fetch-handoff-asset.mjs originals-0.44.2` で、幸愛硝子2商品とMorphosphereの着用・単体6画像の元PNGと、北海道の着用画像2枚を再構図したときの入力画像を取得できます。出力ファイル名・ハッシュと入力IDは[着用の生成記録](image-generation-styling-v65.json)と[単体の生成記録](image-generation-solo-v65.json)にあります。過去のSNS動画に使われた画像は従来のURLに保管し、現在のサイトは新しいWebPを参照します。

## 画像照合066の採用原本

v0.44.3の着用41枚・単体95枚の採用元PNGと、再構図に使ったSORAの生成入力7枚を、ZIP3本で配布しています。画像の所在は[着用生成記録](image-generation-styling-v66.json)または[単体生成記録](image-generation-solo-v66.json)の `sourceArchiveId` と `pngArchivePath` を参照してください。ZIPの `manifest.json` とSHA-256を照合できます。

~~~sh
node scripts/fetch-handoff-asset.mjs originals-0.44.3-part-1
node scripts/fetch-handoff-asset.mjs originals-0.44.3-part-2
node scripts/fetch-handoff-asset.mjs originals-0.44.3-part-3
~~~

## 画像照合067の採用原本

v0.44.4で採用した元PNGの取得は[配布一覧](handoff-assets.json)から始めます。配布IDは `originals-0.44.4` を基本とし、分冊は末尾に `-part-<番号>` が付きます。各画像の取得先とZIP内のパスは[着用生成記録](image-generation-styling-v67.json)と[単体生成記録](image-generation-solo-v67.json)の `sourceArchiveId` と `pngArchivePath` を参照してください。

`node scripts/fetch-handoff-asset.mjs --list` で実際の配布IDを確認し、`node scripts/fetch-handoff-asset.mjs <配布ID>` で取得します。ZIP内の `manifest.json` と生成記録のSHA-256から、採用した元PNGや再編集の入力を照合できます。 [仕様067の検証](../specs/067-official-photo-followup/validation.md)

## 元PNGが必要なとき

現在の公開画像を編集参照にする場合は、Git内の`public/images/`と[人物生成manifest](image-generation-japanese-v23.json)を先に確認します。原本のPNGを使う場合だけ、0.18のZIPを別の作業用ディレクトリへ展開してください。AIツールがある環境で編集対象を表示してから使い、生成記録へ入力/出力/採否を残します。

023専用の`--originals`検証を再現する場合は、ダウンロード済みZIPを次の位置へ展開できます。`<repo-parent>/japanese-craft-jewelry-delivery/`は任意のcloneの親を基準にした相対配置で、前任者PCのパスではありません。

~~~powershell
Expand-Archive -LiteralPath artifacts/handoff-assets/japanese-craft-jewelry-originals-0.18.0.zip -DestinationPath ../japanese-craft-jewelry-delivery/generated-originals/0.18.0
New-Item -ItemType Directory -Path artifacts/checks -Force | Out-Null
$env:CHECK_JAPANESE_MODEL_REPORT_PATH='artifacts/checks/model-originals.json'
node --experimental-strip-types scripts/check-japanese-model-styling.mjs --originals
~~~

既存の展開先がある場合はその内容を確認し、別の空ディレクトリで照合してから扱ってください。元PNGなしの通常verify/モデル設定QAも可能です。旧22画像の退役や移行は完了済みなので、`apply-japanese-model-styling.mjs`を再適用しません。旧495入力の保全検査は当時のcheckout専用で、fresh cloneの必須手順にしません。

画像原本には棄却候補・旧US/UK設定などもあります。公開に採用する画像は現行registryと台帳だけで決め、原本ZIPをそのまま`public/`へコピーしないでください。公式写真の使用許諾や実物/着用試験の証拠でもありません。

## 現状の画面を確認する

023の公開後のChrome検証で撮影した[PCホーム](previews/home-desktop.png)と[スマホホーム](previews/home-mobile.png)をGitにも保存しました。今後の変更時は実際のサイトと照合し、古い画面を将来の見た目の正本として固定しません。

## 0.44.7の画像原本

`node scripts/fetch-handoff-asset.mjs originals-0.44.7` で、着用と単体の元PNG48枚を取得できます。ZIP内の `manifest.json` に生成時のファイル名とSHA-256があります。[着用の生成記録](image-generation-styling-v72.json)と[単体の生成記録](image-generation-solo-v72.json)で、商品ID、照合した写真、公開画像をたどれます。

## 0.44.8の画像原本

追加した着用と単体の元PNG62枚は、`originals-0.44.8-part-1` から `originals-0.44.8-part-4` までの4分冊です。[配布一覧](handoff-assets.json)からIDを選び、`node scripts/fetch-handoff-asset.mjs originals-0.44.8-part-1` のように取得します。[着用の生成記録](image-generation-styling-v73.json)と[単体の生成記録](image-generation-solo-v73.json)に、商品の仕様、照合した写真、原本と公開用WebPの対応を記録しました。

## 0.44.9の画像原本

追加した元PNG64枚は4分冊です。利用するファイルIDを[原本配布一覧](handoff-assets.json)で確認し、例えば `node scripts/fetch-handoff-asset.mjs originals-0.44.9-part-1` で取得できます。ZIP内には元PNGのSHA-256があります。 [着用画像の生成記録](image-generation-styling-v74.json) · [単体画像の生成記録](image-generation-solo-v74.json)

## 080 米沢サンゴ店

`node scripts/fetch-handoff-asset.mjs originals-080-yonezawa` で単体・着用イメージ2枚のPNGとSHA-256一覧を取得できます。[照合結果](research/material-review-080.md)。
