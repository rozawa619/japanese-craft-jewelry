# 112 検証

2027年1月2日。基点は `5cd66cea`。大阪の動画制作記録を引き継いだ。

公開用構成で `pnpm readiness`、`pnpm verify`、`pnpm check:seo`、`pnpm check:measurement`、`pnpm check:docs`、`pnpm check:sora-search` が通過。単体テスト226件、2,508 HTML、2,493正規URL、1,246作品詳細ページ。着用・単体の登録は各623枠。公式写真との一致を画像表示数から判定しない。

Chromium 1440px と WebKit 390px で変更対象27作品の日英108画面を検証。初回はWebKitで遅延読み込み中に画像のデコードを開始したため19画面が未判定。表示領域内で読み込み完了を待って再実行し、216画像のデコードと寸法、日英の注記180件、横幅と要素の重なりを確認した。
