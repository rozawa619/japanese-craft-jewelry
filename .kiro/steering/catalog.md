---
inclusion: fileMatch
fileMatchPattern:
  - "src/data/prefectures/**/*.json"
  - "src/data/shared/**/*.json"
---
# 県別の商品と出典

[県別データの説明](../../src/data/README.md)で今回の県ID・商品IDと編集する正本を特定する。商品ごとの購入仕様・出典・画像は該当商品のファイルからたどる。共通ルールは[AGENTS.md](../../AGENTS.md)。

対象県は `pnpm check:prefecture kanagawa` の県IDを替えて確認する。サイト公開まで行う場合は[検証ガイド](../../docs/verification-guide.md)を参照する。
