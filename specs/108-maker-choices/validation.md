# 検証

2026-12-31 JST。DESLIEの商品名と説明、対象の10号、石垣島の別ブランドの意匠、大寺幸八郎商店の錫の2作品を公式情報で確認。検索・訪問数の記録は公開対象外。

v0.45.29。沖縄の県別検査と全体の225テストに合格。2,508 HTML、259,044参照、広告リンク0、一覧156経路、日英の正規URL 2,493件、noindex 15件、解析・地図・広告の既存制御を確認。Chromium 390pxとWebKit 320pxの日英で、2つの作り手ページから各2作品に計16回タップし、詳細の正規URL、言語と横幅を検査した。検索表示やクリックの増減は未評価。

## 公開確認

2026-12-31 JST、[PR #61](https://github.com/rozawa619/japanese-craft-jewelry/pull/61) の `c846347` を公開。[独自ドメインの検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/52868113161)とCloudflareの同一コミットのビルド、[旧ホストの配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/52868113073)に成功。[Pages成果物4,020ファイル](../../docs/delivery-proofs/pages-c846347-sha256.json)のハッシュを記録した。

[本番の操作結果](../../docs/delivery-proofs/maker-choices-c846347-live.json)では独自ドメインと旧ホスト、WebKit 320pxとChromium 390px、日本語と英語の計8条件で各4作品に移動した。32回すべてで遷移先、表示言語、正規URLを照合し、横はみ出しはなかった。両ホストのサイトマップで作り手と作品の正規URLを確認。ブラウザの検査では解析送信を遮断し、実訪問数の変化は別途評価する。
