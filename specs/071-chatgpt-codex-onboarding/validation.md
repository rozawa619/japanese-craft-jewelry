# 071 検証

2026-12-12（JST）、Windows、Node.js 24.24.0で確認した。

| 要件 | 確認と結果 |
| --- | --- |
| [R1](requirements.md#r1) | Codex CLI 0.177.1の診断で、更新したルートの `AGENTS.md` が作業時の指示として読み込まれることを確認。ChatGPTのGitHub接続は公式手順に照らした。接続アカウントを使った動作確認は未実施。 |
| [R2](requirements.md#r2) | pnpm 11.29.0で `pnpm check:docs` を実行し、文書147件のローカルリンク、見出し、コマンドの検査でエラー0件。 `docs/` 直下65件の役割、仕様文書4種、商品本文などのフォルダー構成を案内に記載した。 |
| [R3](requirements.md#r3) | 依存や環境ファイルがない新規クローンで `node scripts/check-handoff-portability.mjs --preflight` が成功。pnpm 11.25.0で `pnpm install --frozen-lockfile` とPages向けの `pnpm build` を実行できた。 |
| [R3](requirements.md#r3) | 公開ジョブ48966824065のGitHub Pages成果物をAPIから取得し、ZIPのSHA-256を[公開時の記録](../../docs/purchase-availability-followup-v69-live.json)と照合した。新規クローンで `node scripts/check-handoff-portability.mjs --dist` を実行し、生成された全3,213ファイルが[公開成果物](../../docs/delivery-proofs/pages-v0.44.6-sha256.json)とSHA-256で一致した。 |
| [R3](requirements.md#r3) | 隔離したテスト環境で、全ファイル一覧での成功、ファイル改変・アプリコミット不一致・一部の実URL検査記録を渡した場合の失敗、従来の全ファイル一覧との互換を確認。pnpm 11.29.0で `pnpm test` の185件が成功。 |

公開アプリはv0.44.6。両ホストの日英トップ4ページがHTTP 200を返し、canonical URLとページの言語が一致した。今回はGitHub上の文書と保守検査の更新として[引継ぎ台帳](../../docs/handoff-status.json)に記録した。

後続の[新規ChatGPTチャットでの検証](../../docs/research/chatgpt-handoff-test-2026-12-12.md)では、公開の入口URLから開発情報をたどれることを確認した。

[要件](requirements.md) · [設計](design.md) · [タスク](tasks.md)
