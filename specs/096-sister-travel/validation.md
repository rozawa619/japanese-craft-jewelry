# 12月17日 JST・ローカル検証

対象 rozawa619/japanese-craft-jewelry、基点 373a650、codex/096-sister-travel-rebuild。main・本番・DNS・広告設定は未変更。公開記録は v0.45.15 / 99bfa3a のまま。

Node 24.24.0、pnpm 11.29.0。固定依存導入、pnpm verify（215テスト、2,342 HTML、広告リンク0）、check:measurement（外部送信を遮断した同意シミュレーション）、check:seo（2,327正規URL、15 noindex）、check:docs、pnpm audit（検出0件）。Chrome未導入につきブラウザ試験はローカルChromium。検索は別途20幅と4操作で合格。公開先556件で200・言語・canonical一致。旅行側の県94ページからSORAへの戻り先を確認。

英語47県で修正前に label-content-name-mismatch を再現し、修正後の同ルール違反0。check:browser 全体は途中で商品一覧の3:2枠と日本語URL比較の問題を再現して中断。該当箇所を修正し、対象を絞って再試験中。全件合格には数えない。
