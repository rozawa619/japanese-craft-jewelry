# 045 検証記録

日英の商品・島根の産地ページと公開導線を対象とします。注文受付と取扱店の根拠は[一次情報の照合](../../docs/research/shimane-craft-jewelry-2026-12-02.md)に記録しました。

## 照合方法

- 本番と同じ公開設定で `pnpm verify`、`pnpm check:seo`、`pnpm readiness`、`pnpm check:docs` を実行します。起動・プレビューは[セットアップ](../../docs/setup.md)を参照してください。
- 安定したプレビューに対し `pnpm check:travel` を実行し、両言語の県ページと掲載点数を確認します。島根では「出雲」エリアの雲玉を開き、着用と単体のAI画像、石の選択名、公式商品と店舗のURL、地図の許可と撤回、出典の開閉、言語切替を確認します。
- 公開後はGitHub Actionsの配信SHAを取得し、日英の公開ページ、画像と検索向けファイルをローカルビルドと照合します。

## 2026-12-02 JSTの結果

| 検証 | 結果 |
| --- | --- |
| 公式通販・現地店舗 | ローズクォーツと通常ピアス金具で注文受付を確認。公式通販ページに店舗併売の案内あり。店頭の日別在庫は未確認。 [一次情報](../../docs/research/shimane-craft-jewelry-2026-12-02.md) |
| ローカル | `pnpm verify` で型・出典・160テスト・994 HTML・画像・プライバシー検査が成功。 `pnpm check:seo` で978の正規URLと日英対応を確認。公開設定と文書リンクも検査。 |
| 全国とTop10 | 47都道府県が各3点以上、Top10の各都道府県が7点以上、合計190点。全国の旅先検索は320・390・1440pxで125項目に合格。 |
| 島根の日英導線 | ローカルChromiumと公開WebKitを390px、タッチありで検査。各20項目合格。出雲から商品詳細への遷移、横はみ出し、公式リンク、画像・AI表記、言語切替、出典の開閉を確認。旧N-15詳細は公開日英とも404。 |
| トップからの旅先検索 | 公開WebKitの390pxで、日本語と英語それぞれ「中国・四国 → 島根 → 出雲 → 雲玉の商品詳細」へ到達。 |
| 地図 | 初期状態のGoogle通信0と、地図表示の許可・撤回を検査。iframe動作はネットワークをモックして確認し、公式埋め込みURL自体は別途HTTP 200を確認。 |
| GitHub Pages | アプリ `53cf8f7e53e4fe01f4d8e67d946ee69aa52682af`。2026-12-02 14:44 JSTに配信完了。 [GitHub Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/46819186938) |
| 公開ファイル | 新商品・島根・技法の日英ページ、日英トップ、2枚の画像、サイトマップ、robots.txtの12応答がHTTP 200でローカルビルドとSHA-256一致。前版のWebP 379枚（表示376枚と京都の動画原本3枚）の出力もバイト一致。 [ビルド・公開照合](../../docs/shimane-v45-build-manifest.json) |

初回の公開WebKit検査は画像の読み込み中に可視状態とデコードを照合し、日英の一覧で停止しました。画面の読み込み、カードの表示位置、画像の読み込み完了を待つ形に直し、同じ配信版で日英とも再検査しました。アプリの追加修正はありません。実機iPhoneとSNS内ブラウザーは未検証です。

[日本語の島根一覧](https://rozawa619.github.io/japanese-craft-jewelry/ja/places/shimane/) · [日本語の商品](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/ungyoku-izumo-magatama-h843d-earrings/) · [英語の商品](https://rozawa619.github.io/japanese-craft-jewelry/en/objects/ungyoku-izumo-magatama-h843d-earrings/)
