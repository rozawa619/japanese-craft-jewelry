# 090 検証記録

## 調査と掲載

2026年12月15日（日本時間）に、未掲載の35県で46か所を確認した。計47都道府県・81か所となった。優先度の参考には、訪日外国人の2025年都道府県別訪問率を用いた。対象内の上位は広島4.1%、静岡・大分3.4%、岐阜3.3%、長野3.0%、石川2.2%、熊本2.0%。 [観光庁・インバウンド消費動向調査](https://www.mlit.go.jp/kankocho/tokei_hakusyo/gaikokujinshohidoko.html) · [調査結果を掲載する埼玉県の図表4](https://www.pref.saitama.lg.jp/documents/290221/yonkiplan.pdf#page=13)

- 広島では平和記念公園と宮島、長野では松本城周辺と木曽平沢、岐阜では飛騨高山と多治見など、旅程を組み分けられる県に2か所を載せた。店舗までの行き方、来店・体験の条件と確認日は、県別の `picks[].visit` に保存した。 [編集元と更新手順](../../src/data/features/README.md)
- 清水の長澤瓦商店では、会社本社と店舗兼工房の住所を区別した。能島160-3の訪問先と、清水警察署前停留所からの道順を照合した。 [作り手の店舗案内](https://nagasawaroof.buyshop.jp/about) · [同じ住所への公式訪問案内](https://fakuhaku.com/factories/2025nagasawaroof/) · [静鉄バスの停留所案内](https://transfer.navitime.biz/justline/pc/diagram/BusAboardMap?stCode=00250834)
- 新規の公式商品・店舗・交通・観光資料211件のうち210件が直接のHTTPS取得で成功した。宮島のFizz Glassの公式商品ページはこの検査から403を返したため、別の閲覧経路で公式の品名・青の選択肢を読み、広島県の観光案内で訪問先と体験条件を照合した。 [公式商品](https://fizzglass.stores.jp/items/60879709da019c3eeb2806c5) · [広島県観光連盟の案内](https://dive-hiroshima.com/explore/4195/)
- 日光は特定の作品を現地で見られる根拠が足りず、今回は既存の作品ページを維持し、栃木の訪問案内は益子を採用した。現在の店頭在庫は作品や店舗の公式案内から確認できる事実に含めず、必要な場合は読者が店舗に確認できるよう案内した。

## 公開前の検査

- 型検査218ファイル、テスト212件、文書検査が通過した。両ホスト向けに各2,342ページをビルドした。
- 両ホストのビルドで、日英94県ページと162の作品・店舗の組を確認した。新規46か所の日英92件に来店と体験の予約案内を記載した。リンク先の商品詳細には、案内と同じ店舗IDの訪問欄が1つあり、県の案内にも戻れる。
- WebP画像1,324枚のSHA-256は、両ホストのビルドと前版で一致した。店舗案内の写真は各作品の既存のAIイメージを使い、画像下にその旨を表示した。日英の正規URL・サイトマップ、広告と同意の静的検査も通過した。
- 両ビルドをEdgeの320・390・1,280pxで各294画面確認した。日英の産地一覧を開き、旅先検索と同じ7区分に47都道府県が並び、320pxでも横スクロールなしで操作できた。

## 公開後の照合

- v0.45.14（`5aa17f261b184b6616bc6ee9135eab880b7fc428`）のGitHub Pages配信、独自ドメイン向けビルド検証、Cloudflare Workers Buildsが成功した。 [GitHub Pages配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49510779941) · [独自ドメイン向けビルド](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49510779784)
- 実際の公開URLで案内・商品詳細・画像を含む686件と、サイトマップ2件の応答を同じビルドと照合した。独自ドメインの切替直後の照合では5件に差分があり、同じ通常URLを再取得してから全件を再照合し、一致した。
- サイトマップは独自ドメイン2,327件、GitHub Pages 2,326件で前版と完全に一致した。GitHub Pagesは公開ファイル全3,684件のSHA-256を照合し、差分は0件だった。
- Edgeでタッチ操作を再現し、両ホストの320・390px、日英計392画面を確認した。地方別一覧からの導線8通り、JavaScriptを無効にした導線4通り、通常スクロールで奈良の該当店舗名が画面内に入る操作を両ホストで確認した。すべての作品・店舗リンクは公開応答でも照合した。 [公開検証記録](../../docs/delivery-proofs/national-shop-guides-v0.45.14-live.json) · [公開ファイル照合](../../docs/delivery-proofs/pages-v0.45.14-sha256.json)

## 再現手順

1. `pnpm check` と `pnpm test` を実行する。テストは、県別JSONの登録漏れと、日英で作品・店舗の対応が一致することを確認する。
2. 両ホストの公開設定でビルドし、`node scripts/check-overseas-features.mjs` で店舗カード・往復リンク・出典・予約欄・サイトマップを確認する。
3. 公開後は `CHECK_OVERSEAS_LIVE=1` で `node scripts/check-overseas-browser.mjs` を実行する。環境に応じて `CHECK_OVERSEAS_BROWSER_JOBS=2` で画面幅と言語の確認を並行できる。スマホ幅320・390px、地方別一覧、商品詳細への移動、通常スクロール、JavaScriptを無効にした導線を検証する。

[要件](requirements.md) · [設計](design.md) · [作業](tasks.md) · [公開設定](../../docs/setup.md#本番同等のローカル検査)
