# 070 保守資料の置き場所と検証設計

- [START_HERE](../../../START_HERE.md)から、各作業の正本、検査、履歴へ進む。永続ルールは[AGENTS.md](../../../AGENTS.md)にあり、KiroのSteeringは作業別の案内に絞る。 [R1](requirements.md#r1)
- 新規の仕様3文書をKiroが読む `.kiro/specs/` に置き、仕様内の `validation.md` にSORAの受入検査を残す。[従来の仕様索引](../../../specs/README.md)と相互参照する。 [R2](requirements.md#r2)
- 文書検査は、新規のKiro Markdownと公開の保守ガイドも対象にして、ローカルのリンク・見出し・コマンドを検証する。県別検査は本体と同じ商品単体画像の条件を読む。浜松屋18Kの着用画像のみの例外も、商品の既存基準に沿う。 [R3](requirements.md#r3)
- Gitの文書・保守ツールの整備には[引継ぎ台帳](../../../docs/handoff-status.json)に専用の参照を追加する。[公開記録](../../../docs/deployment-results.json)の既存リリースと並行作業の領域は現行手順に従う。 [R4](requirements.md#r4)

## 代替案と決定

既存仕様や県別JSONを一括で新形式へ移すと、過去の検証や他のAIが参照するパスを多数更新する必要がある。新規仕様からKiro形式を使い、既存パスは索引につなぐ。保守の判断やコマンドをMarkdownに残すことで、特定のIDEやクラウドに依存せず同じ手順を使える。 [開発手順](../../../docs/frontier-engineering.md)
