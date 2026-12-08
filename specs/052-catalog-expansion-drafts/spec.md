# 052 商品拡充 第一弾 — 2026-12-06

公開365点（全47県、各7点以上）を維持しつつ、7点の県から5県の別SKUを下書き登録。公開数の増加とは区別する。

| 県 | 商品ID | 価格（取得本文） |
| --- | --- | ---: |
| 京都 | nakajima-openwork-rose-drop-pendant-i420 | 22,000円 |
| 富山 | nousaku-takaoka-yui-hana-tin-pendant | 13,750円 |
| 愛知 | tamura-owari-enamel-wave-necklace | 33,000円 |
| 鳥取 | shiroitani-nichinan-fossil-rod-yosegi-earrings | 8,800円 |
| 大分 | mikai-bamboo-bungo-takada-taga-white-ring-m | 3,300円 |

商品・既存ID参照・販売リンク・日英の初期説明と一次情報はcatalog.json、translations/ja.json、sources.jsonに登録。画像なし、既存画像流用なし、通常リンクのみ。島根の雲玉h239d/h340dは取得本文で欠品表示のため除外。秋田のKVR_005はサイズ別の購入可否が不明瞭なので除外。

## 公開前の未完了
- 選択肢と現在の注文可否を販売元で再確認。取得本文のキャッシュと現時点の在庫を区別する。
- 日英本文、比較、選び方、購入根拠、訪問根拠またはfallbackを整備。
- 商品ごとの着用・単体AI画像を作成、原寸検品、登録、既存動画原本URL保護。
- pnpm verify、SEO・影響範囲のブラウザ検証、配信後の実URL確認。
- 完了後のみpublishedへ変更し、公開記録と引継ぎ件数を更新。

今回のブランチの登録数378、下書き13、公開対象365。未マージ・未配信。既存の公開商品や画像の変更なし。ローカルCI未実行。次の数量目安は全県8点以上（7点の27県に各1点）、次いで400点。件数合わせや未確認SKU公開は行わない。

## 第二弾（同日）

7点の県から追加8商品。第一弾と合わせて13県13商品。作業ブランチは登録386、下書き21、公開対象365。今回も未マージ・未配信。

| 県 | 商品ID | 取得表示価格 |
| --- | --- | ---: |
| 青森 | fukushi-tsugaru-ro-rod-pierced-earrings | 3,000円 |
| 佐賀 | ninomiya-kanzan-arita-tako-karakusa-brooch-buf080 | 4,950円 |
| 宮城 | lajemmica-sendai-driftwood-fine-silver-stud-earrings | 7,700円 |
| 奈良 | atelier-ozaki-naramachi-cobblestone-silver-gold-ring-14 | 36,000円 |
| 新潟 | kotaki-itoigawa-pale-green-jade-tube-necklace-yne0025 | 85,000円 |
| 山梨 | simprich-kofu-k10-agate-crystal-hoop-single | 29,700円（片耳） |
| 宮崎 | nori-jewel-miyakonojo-hand-engraved-scroll-drop-earrings | 22,000円 |
| 徳島 | applause-naruto-jal054-indigo-pearl-butterfly-earrings | 16,000円 |

- 既存商品のID・商品URLを照合。各商品を公開前に再確認し、日英本文・比較・ガイド・購入根拠・着用／単体画像を整える。
- 津軽塗はピアス在庫1・イヤリング欠品のためピアスのみ登録。甲府のフープは片耳価格・受注生産。翡翠は素材産地と販売拠点を区別。徳島と新潟は取得本文が以前のクロールであり、現時点の在庫と断定しない。真珠の欠品商品は除外。静岡の瓦耳飾りは選択肢別の購入可否未確定のため今回は登録しない。
- 商品画像の生成・原寸検品、ビルド・CI、公開は未実施。既存商品・画像・広告設定は維持。
- 13県の追加候補が公開できた場合、全県8点以上まで残り14県、公開400点まで残り22点。現在の公開数は365のまま。

## 第三弾（2026-12-06）

7県7点を追加。累計20県20点、作業ブランチ登録393・下書き28・公開対象365。全県8点に必要な残り7県は秋田、福井、栃木、静岡、和歌山、岡山、高知。20点がすべて公開できた場合は385点となり、400点まで残り15点。

| 県 | 商品ID | 取得表示価格 |
| --- | --- | ---: |
| 大阪 | fujimura-tombodama-dangle-clip-ons | 16,500円 |
| 福岡 | iwaya-yame-red-urushi-bangle-no1 | 33,000円 |
| 三重 | hamaco-ise-296584-akoya-silver-brooch | 15,000円 |
| 茨城 | tsumuring-yuki-tsumugi-gray-amazonite-pierced-earrings | 7,800円 |
| 滋賀 | fortunal-shigaraki-seaside-blue-ceramic-pierced-earrings | 4,200円 |
| 島根 | okaya-izumo-kurogaki-sankirai-wood-brooch | 15,400円 |
| 山口 | noichi-shunan-negaitama-pink-ryusui-glass-earrings | 2,200円 |

- 販売元の商品ページ本文に基づく候補登録。茨城・福岡は取得本文に在庫1の表示、大阪・三重は過去クロールを明記。滋賀・山口は金具選択の在庫確認が残る。福岡のITOHENタイピンは欠品で除外。福井KISSOは売切れ表示とカート表示の両方があり購入可否が不明瞭なため保留。静岡瓦耳飾りも選択肢別在庫未確定のため保留。
- 20候補すべてについて参照source ID、JA翻訳、商品リンクの存在を照合し不整合0。日英のproduct-storiesに20件（40言語別ストーリー）を追加。これはpnpm verifyの代替ではない。
- 第二弾head b47aed9779c12cc6d5536b2fce106468f75f7e4e の地図検証・外部リンク監査は成功を取得。第三弾のCI結果とは区別する。
- 別途、既存公開品 hamaco-ise-305534-akoya-diamond-platinum-pendant のURLが検索結果上で品番304650と表示される可能性を検出。キャッシュ差異・商品差し替えを公式本文で再確認するまで変更しない。
- 残り: 個別購入根拠の更新、日英Markdown・比較・選び方、着用/単体画像の作成と原寸検品・登録、CIと本番配信。画像生成結果のバイトをGitHubに登録する経路は未確立。既存画像・公開商品・広告設定は変更せず、PRはdraftのまま。

## 第四弾（2026-12-06）

残る7県に7候補を追加し、累計27県27点。作業ブランチ登録400点（公開365、下書き35うち新規27）。候補をすべて公開できれば392点、全47県8点以上、公開400点まで残り8点となる。

| 県 | 商品ID | 取得表示価格 |
| --- | --- | ---: |
| 秋田 | yadome-akita-filigree-shizuku-earrings-pi-ys03 | 15,400円 |
| 福井 | sur-sabae-basic6-cow-gray-acetate-pierced-earrings | 5,720円 |
| 栃木 | farwest-utsunomiya-eight-point-star-pendant | 14,800円（トップのみ） |
| 静岡 | euony-matsuzaki-glass-drop-clip-ons | 3,080円 |
| 和歌山 | reve-minabe-openwork-arabesque-silver-ring | 22,000円 |
| 岡山 | sakata-kibitsu-rough-hammered-wide-silver950-ring | 9,000円 |
| 高知 | inoue-tosa-washi-niyodo-blue-chain-pierced-earrings | 10,000円 |

- 日英商品詳細ストーリーは新規27点分登録済み。全27件のsource参照、JA翻訳、商品リンク一意性、ストーリー存在、47県の候補込み最低8点を確認。
- 秋田は公式STORESに残り2点の表示、新規merchantを登録。静岡のフープCとFlower Dropは売切れ表示で除外し、カート表示のある雫イヤリングを選択。福井・高知は金具選択肢別在庫、和歌山は号数と在庫、栃木はトップ素材・別売りチェーンを公開前に確認。岡山はセミオーダー。
- 第三弾head f44108a258375b15fcddaeddbaa901532d406a81 の地図検証と外部リンク監査はともに成功。第四弾CIは未確認。
- 既存公開商品は未変更。画像ファイルの登録経路は未確立であり、画像・原寸検品、日英Markdown、比較・選び方・個別購入根拠、公開前検証を完了するまでdraft維持。登録400点を公開400点とは扱わない。

## 公開準備 第五弾（2026-12-06）

- 新規27商品の日英Markdownを54ファイル、すべてdraftで登録。コミット 9802d2848e44065663c2be7c1d12bf0a5fbf1cea。
- [公開準備台帳](publication-preparation.json) に27商品の比較文、日英各3問の選び方、着用・単体画像の作成指示を保存。公開商品専用のselection-notes / product-buying-guides / purchase-evidenceにはまだ混ぜない。台帳内の10件の購入根拠候補は販売ページの本文に基づくが、注文操作なし・公開直前の再確認必須。
- 今回27URLを再取得試行。26ページ本文が取得でき、Atelier Ozakiの1ページは再取得できなかった。本文取得と現行在庫確認を区別する。福井など古いクロールや選択肢別在庫の不確実性は残す。
- JA訳の未確認仕様37箇所を明示nullに整え、新規矢留公式通販の言語・配送・返品説明を補完。候補27件の販売リンクとmerchant URLのhostは一致を確認。
- 第四弾CI: Audit published product and store links=completed/success、Verify prefecture map changes=completed/cancelled。これは第五弾の検査結果ではない。
- 未完了: 54画像の生成・実寸検品・バイト登録と生成台帳、個別購入条件再確認、公開用台帳への反映、visitの根拠又はfallback、pnpm verify、公開後確認。生成用コンテナとGitHubの書込み接続にバイナリ受け渡し経路がないため画像未登録。画像必須gateを緩めず、既存画像の使い回しをしない。登録400、公開365、下書き35は変わらない。
