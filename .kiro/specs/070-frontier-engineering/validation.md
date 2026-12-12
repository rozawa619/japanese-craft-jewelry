# 070 検証

[要件](requirements.md) · [設計](design.md) · [タスク](tasks.md)

2026-12-12 JST、Windows、Node.js 24.24.0、pnpm 11.25.0で実行した。配信ごとの環境変数は[セットアップ](../../../docs/setup.md#本番同等のローカル検査)を参照。

| 要件 | 検査 | 結果 |
| --- | --- | --- |
| [R1](requirements.md#r1) | `pnpm check:docs`、入口の確認 | 文書140件のローカルリンク1,478件、アンカー43件、コマンドを検証し、エラー0件。`START_HERE.md` のUTF-8サイズは14,496から6,786バイト。以前の履歴は[別ページ](../../../docs/archive/site-change-history-through-069.md)から参照できる。 |
| [R2](requirements.md#r2) | `pnpm check:docs`、YAMLの構文とソース配布対象の確認 | 仕様4文書とSteering 2文書の構成を確認。Steeringの2つのYAML設定を読み取り、6文書が[ソース配布](../../../scripts/lib/source-export.mjs)の対象に含まれることを確認。 |
| [R3](requirements.md#r3) | 全47県で `pnpm check:prefecture yamagata` の県IDを替えて実行 | 47県すべて成功。神奈川は浜松屋18Kの着用画像で通過し、県別検査と配信全体の検査が同じ単体画像条件を参照する。 |
| [R3](requirements.md#r3)・[R4](requirements.md#r4) | 両配信設定で `pnpm verify` と `pnpm check:seo` | 各設定でテスト185件、生成HTML 2,050ページ、日英SEO 2,034 canonicalページ、商品詳細画像の規則536件、広告・プライバシー4検査が成功。広告設定は `off`。 |
| [R4](requirements.md#r4) | GitHub Pages用の生成物と両ホストの実URLを確認 | Pages用の変更前後のローカル生成物3,213ファイルがファイル名・SHA-256とも一致。両ホストで各3商品の日本語・英語計6ページとWebP 6ファイルを確認。公開ページのcanonical、購入リンクの種別、広告と同意前の地図の読み込みも確認した。 |

## 公開と引継ぎ

この作業はGitの保守資料と検査コードの更新。サイトの再公開を省略し、公開版はv0.44.6。両ホストの実URL確認は直近の購入先確認で対象となった3商品を使った。[引継ぎ台帳](../../../docs/handoff-status.json)に今回の保守記録、[公開記録](../../../docs/deployment-results.json)に現行の公開コミットを記録する。

Kiroは[公式の仕様形式](https://kiro.dev/docs/specs/)と[Steeringの書式](https://kiro.dev/docs/steering/)に照らし、リポジトリ上の構成とYAMLを検証した。Kiro IDE・CLI上の読み込みと今回のブラウザー操作検査は未実施。
