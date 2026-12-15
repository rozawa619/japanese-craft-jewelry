# 091 検証記録

## 確認した旅先

2026年12月15日（日本時間）に、1か所だけ掲載していた24県を調査した。公式情報で既存の掲載作品と来訪先の関係を確認できた24か所を追加し、全国の案内は計105か所になった。下表は観光庁の2025年訪問率を基準に並べている。同じ率の県は参照表の順。 [観光庁の調査](https://www.mlit.go.jp/kankocho/tokei_hakusyo/gaikokujinshohidoko.html) · [都道府県別比較表](https://www.pref.saitama.lg.jp/documents/290221/yonkiplan.pdf#page=13)

| 県と編集元 | 既存のエリア | 追加したエリア |
| --- | --- | --- |
| [大分県](../../src/data/features/cities/oita.json) | 別府市・弓ケ浜 | 大分市・西大分港 |
| [和歌山県](../../src/data/features/cities/wakayama.json) | 高野山・小田原通り | みなべ町・JR南部駅前 |
| [栃木県](../../src/data/features/cities/tochigi.json) | 益子町・城内坂 | 宇都宮市・ユニオン通り |
| [埼玉県](../../src/data/features/cities/saitama.json) | 川越市・蔵造りの町並み | 秩父市・羊山公園周辺 |
| [岡山県](../../src/data/features/cities/okayama.json) | 倉敷・美観地区 | 瀬戸内市・備前おさふね刀剣の里 |
| [富山県](../../src/data/features/cities/toyama.json) | 高岡・オフィスパーク | 富山市・古沢 |
| [青森県](../../src/data/features/cities/aomori.json) | 弘前市・城東中央 | 青森市・千刈 |
| [三重県](../../src/data/features/cities/mie.json) | 伊勢・宇治浦田 | 四日市市・阿倉川 |
| [山形県](../../src/data/features/cities/yamagata.json) | 山形市・本町 Q1 | 米沢市・松が岬 |
| [茨城県](../../src/data/features/cities/ibaraki.json) | 笠間市・笠間焼の店 | 牛久市・牛久沼周辺 |
| [滋賀県](../../src/data/features/cities/shiga.json) | 草津・草津駅西口 | 大津市・中央 |
| [佐賀県](../../src/data/features/cities/saga.json) | 有田町・有田駅前 | 唐津市・京町商店街 |
| [鹿児島県](../../src/data/features/cities/kagoshima.json) | 鹿児島市・磯／仙巌園 | 屋久島町・宮之浦 |
| [岩手県](../../src/data/features/cities/iwate.json) | 久慈市・久慈琥珀博物館 | 雫石町・小岩井から長山へ |
| [福島県](../../src/data/features/cities/fukushima.json) | 会津若松市・大町 | 南相馬市・小高駅前通り |
| [山口県](../../src/data/features/cities/yamaguchi.json) | 山口市・大内御堀 | 周南市・徳山駅前 |
| [愛媛県](../../src/data/features/cities/ehime.json) | 大洲市・大洲城下町 | 宇和島市・津島町嵐 |
| [宮崎県](../../src/data/features/cities/miyazaki.json) | 都城市・広原町 | 高千穂町・道の駅高千穂 |
| [秋田県](../../src/data/features/cities/akita.json) | 仙北市・角館武家屋敷通り | 横手市・秋田ふるさと村 |
| [鳥取県](../../src/data/features/cities/tottori.json) | 鳥取市・青谷 | 日南町・福塚 |
| [福井県](../../src/data/features/cities/fukui.json) | 鯖江・丸山町 | 越前市・武生駅前 |
| [徳島県](../../src/data/features/cities/tokushima.json) | 鳴門市・撫養町南浜 | 北島町・中村 |
| [高知県](../../src/data/features/cities/kochi.json) | 高知市・桟橋通 | 土佐市・高岡町 |
| [島根県](../../src/data/features/cities/shimane.json) | 出雲・出雲大社正門前 | 松江市・松江城大手前 |

- すべての新規案内は、旧案内と異なる市町村のコードを持つことを照合した。既存の店舗カードはそのまま参照し、今回の作品画像には既存の「AIイメージ」を使用した。
- 山形・米沢の新田は、旧案内の404を確認し、作り手の現行ページへ更新した。通常の来訪前に工房へ確認し、工房ツアーと紅花染め体験は申込期限を分けて記載した。 [新田の公式案内](https://nitta-yonezawa.com/experience)
- 高知では土佐市の井上手漉き工房の訪問情報と、作り手の通販に掲載されたイヤリング「I3 01」が同一の作り手であることを確認した。店頭展示・販売は事前確認とし、工房の見学連絡と紙漉きの予約を分けて記載した。 [工房の案内](https://www.tosawashi-inoue.net/access-hors) · [作り手の商品ページ](https://www.tosawashishop.com/product-page/i3-01-niyodo-blue)
- 店舗・作品・交通・観光の参照先126件のうち124件を直接のHTTPS取得で確認した。秩父銘仙館と富山ガラス工房の商品ページは検査用の経路で403を返したため、別の閲覧経路で本文を取得し、それぞれ葉型の刺繍ブローチ、品番018262-2-126の緑色と照合した。 [秩父銘仙の公式商品](https://meisenkan.stores.jp/items/5f06ba6574b4e40d8bc282ec) · [富山ガラス工房の公式商品](https://toyama-garasukobo.shop/items/5dc0e5c5bc45ac058bd474ce)
- 鳥取では倉吉の候補も調べ、同一作品の根拠を明確に取れた日南町の工房を採用した。店頭の在庫は商品ページのオンライン在庫と区別し、希望の商品は訪問前に確認できるようにした。

## 公開前の検査

- 型検査218ファイル、テスト212件、文書検査が通過した。両ホスト向けのビルドでそれぞれHTML 2,342ページを確認した。
- 両ビルドの静的検査で、47都道府県の日英94ページに210の作品・店舗の組が出ることと、該当店舗へのリンク、県ページへの戻りリンク、予約欄、出典を確認した。両ビルドのWebP画像1,324枚は前版とSHA-256が一致した。広告と同意、日英のメタデータも既存の検査に合格した。
- ビルドごとに、Edgeのタッチ操作を使って320・390pxの日英表示と1,280pxの日英表示、各294画面を確認した。それぞれ追加24店舗の日英48通りを390pxでタップし、商品詳細の該当店舗に着くことを確かめた。

## 公開後の照合

- v0.45.15（`99bfa3a8dc508a539dd185d539d94d81a2e033b4`）のGitHub Pages、独自ドメイン向けのビルド検証、Cloudflare Workers Buildsが成功した。 [GitHub Pages配信](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49531022707) · [独自ドメインの検証](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/49531022715)
- 両ホストの案内・商品・画像など830件とサイトマップ2件を公開応答のバイトで照合した。切替直後に独自ドメインの4件に差分が出たため全件を再取得し、一致を確認した。サイトマップは独自ドメイン2,327件、GitHub Pages 2,326件で前版と一致した。
- GitHub Pagesの公開ファイルは、ビルド全3,684件とのSHA-256照合で差分0件だった。独自ドメインの秩父の英語ページを通常スクロールで操作し、44pxのリンクから商品詳細の銘仙館の店舗情報が画面内に来ることを確認した。
- 両ホストの日英392画面を、Edgeのスマホ幅320・390pxで確認した。追加店舗への直接リンクは390pxで24か所×日英×両ホストの計96通りをタップし、すべて商品詳細の該当店舗に移動した。JavaScriptを無効にした4通りの導線も確認した。 [公開検証記録](../../docs/delivery-proofs/second-shop-areas-v0.45.15-live.json) · [公開ファイル照合](../../docs/delivery-proofs/pages-v0.45.15-sha256.json)

## 再現手順

1. `pnpm check` と `pnpm test` を実行し、日英で作品と店舗の組み合わせが一致することを確認する。
2. 両ホストの公開設定で `node scripts/check-overseas-features.mjs` を実行し、店舗カードと出典、商品詳細の該当店舗へのリンク、戻りリンク、サイトマップを確認する。
3. `CHECK_OVERSEAS_LIVE=1` で `node scripts/check-overseas-browser.mjs` を実行し、320・390pxのスマホ幅、地方別一覧、各県のカードと該当店舗への移動を確認する。並行実行は `CHECK_OVERSEAS_BROWSER_JOBS=2` で指定できる。

[要件](requirements.md) · [設計](design.md) · [作業](tasks.md) · [公開設定](../../docs/setup.md#本番同等のローカル検査)
