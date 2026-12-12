# 仕様069までのサイト変更履歴

公開当時の経緯と参照先。現在の作業は[START_HERE](../../START_HERE.md)から再開する。

購入確認が残った21商品の別販路を調べました。藤村のイヤリングと汽水域のネックレス2点を優先し、別仕様・展示・現地在庫の未確認を商品別に記録しました。 [別販路の調査結果と公開確認](../research/purchase-alternatives-2026-12-12.md)

購入不可・要確認だった27商品を再調査しました。注文できる6商品は既存の公式URLの確認日を更新し、欠品・受付休止・取扱いなし・注文先不明を一覧に記録しています。 [仕様069](../../specs/069-purchase-availability-followup/spec.md) · [再確認結果](../research/purchase-unavailable-2026-12-12.md)

掲載中の商品は売り切れや販売終了でも、元の品番・色で紹介します。購入リンクの再照合、過去に非公開になった商品の復旧、掲載継続を検討するための一覧は[仕様068](../../specs/068-stable-catalog-availability/spec.md)を参照してください。 [購入不可・要確認一覧](../research/purchase-unavailable-2026-12-12.md) · [全購入リンクの点検台帳](../research/purchase-link-audit-2026-12-12.tsv)

実物写真の判定を保留していた197商品を、同じ品番・色の公式資料で再確認しました。判定、出典、差し替えた画像、保留の理由は県ID・商品IDで探せます。 [仕様067](../../specs/067-official-photo-followup/spec.md) · [再照合台帳](../research/official-photo-followup-2026-12-12.tsv) · [検証](../../specs/067-official-photo-followup/validation.md)

全国532商品の最初の照合と差し替えは[仕様066](../../specs/066-official-photo-comparison/validation.md)、当時の商品別判定は[初回の照合台帳](../research/official-photo-audit-2026-12-12.tsv)、商品リンクと店舗案内の修正は[仕様065](../../specs/065-image-source-accuracy/validation.md)にあります。

SNSプロフィールから独自ドメインの商品案内へ統一する手順と、アカウント側の設定状況は[集客導線の運用記録](../sns-referral-2026-12-11.md)を参照する。

依存関係のセキュリティ保守（css-whatの3件）は[修正・検証記録](../dependency-security-2026-12-11.md)。公開・Dependabotの状態はそこから確認する。

独自ドメインのCloudflare Web Analytics準備・有効化手順は[運用記録](../cloudflare-web-analytics-2026-12-11.md)。解析実通信・新公開の検証は別途確認する。

商品・工房・店舗・県内地図を都道府県ごとに編集できるようにしました。今回の保守を引き継ぐ場合は[仕様062](../../specs/062-prefecture-maintenance/spec.md)と[県別データの編集入口](../../src/data/README.md)を開いてください。

実際に配信している版とSHAは[公開記録](../deployment-results.json)を確認してください。v0.44.3では全国532商品の公式写真を調査し、差が確認できた95商品のAI画像136枚を更新しました。 [v0.44.3の公開検証](../../specs/066-official-photo-comparison/validation.md)

v0.44.1ではSORAのスマホ検索欄と日英の検索語を改善しました。 [公開検証](../../specs/064-sora-mobile-search/validation.md)

v0.36.1で日英の商品一覧を8点ずつ表示し、比較表を折りたたみました。 [公開検証](../../specs/052-compact-product-pagination/validation.md)

v0.35.0で47都道府県の県内地図を公開しました。 [仕様048](../../specs/048-prefecture-region-maps/spec.md)

v0.34.0では掲載4点だった37県に111点を追加し、47都道府県で各7点以上、計338点にしました。 [仕様047](../../specs/047-seven-per-prefecture/spec.md)

v0.33.0では37県に各1点を加え、全国各4点以上、計227点にしました。 [仕様046](../../specs/046-four-per-prefecture/spec.md)

v0.32.0では島根に雲玉の勾玉ピアスを追加し、島根を3点に戻しました。 [仕様045](../../specs/045-shimane-third-pick/spec.md)

v0.31.0では大阪1点、福岡・奈良・山梨・北海道・愛知に各2点を加え、Top10の10都道府県すべてを7点以上にしました。 [仕様044](../../specs/044-top10-seven-craft-jewelry/spec.md) · [公開検証](../../specs/044-top10-seven-craft-jewelry/validation.md)

v0.30.0では大阪に藤村トンボ玉工房の帯留め兼用ブローチ、千葉に松戸のつまみ細工と館山の銀のペンダントトップを追加しました。大阪6点、千葉7点、全国47都道府県178点を掲載しています。 2026-11-27 11:08 JSTに配信が完了しました。 [仕様043](../../specs/043-osaka-chiba-craft-jewelry/spec.md) · [公開検証](../../specs/043-osaka-chiba-craft-jewelry/validation.md)

v0.29.2では、トップの群青パンジーや京都の孔雀柄イヤリングを含む着用イメージ6枚を修正しました。スマートフォンの見出しと購入案内も整え、当時は47都道府県175点を掲載していました。2026-11-27 10:36 JSTに配信が完了しました。 [仕様042](../../specs/042-site-visual-review/spec.md) · [公開検証](../../specs/042-site-visual-review/validation.md)

v0.29.1では公開画像の着用5枚と単体1枚の手元・留め位置・構図を修正しました。 [仕様041](../../specs/041-image-quality-corrections/spec.md)

v0.29.0では、東京に江戸切子、東京銀器、東京七宝、江戸刺繍、江戸漆器の5点を追加し、東京は10点、全国47都道府県は176点になりました。旅先検索では堀口切子の予約制工房がある江戸川・松江を選べます。2026-11-24 23:07 JSTに[GitHub Actions](https://github.com/rozawa619/japanese-craft-jewelry/actions/runs/45410363699)の配信が完了しました。 [仕様040](../../specs/040-tokyo-craft-jewelry/spec.md) · [一次情報](../research/tokyo-craft-jewelry-2026-11-24.md) · [公開検証](../../specs/040-tokyo-craft-jewelry/validation.md)

全国掲載と旅先検索の基盤は[仕様035](../../specs/035-national-travel-discovery/spec.md)です。v0.24.1でスマートフォンの初期画面に検索への通常リンクを追加し、選択後の商品プレビューのリンクの高さを44px以上に修正しました。当時のWebKitエミュレーションの結果は[035の検証記録](../../specs/035-national-travel-discovery/validation.md)に残しています。

このリポジトリとGitHub上の資料から、Japanese Craft Jewelryの保守を再開できます。公開版と配信元は[公開記録](../deployment-results.json)で確認できます。[仕様028](../../specs/028-purchase-routes/spec.md)で、公式通販と取扱店への案内を商品ごとの購入根拠に合わせました。

[仕様034](../../specs/034-kyoto-video-jewelry/spec.md)で、京都の公開動画と照合した4商品を日英のSORAプロフィールに追加し、神奈川7商品の購入案内を公式情報と再照合しました。034当時のスマートフォン相当の操作結果は[034の検証記録](../../specs/034-kyoto-video-jewelry/validation.md)を参照してください。

[仕様033](../../specs/033-sora-video-jewelry/spec.md)で、SORAの日英プロフィールページに動画で紹介した商品の一覧を追加しました。TikTokとInstagramのプロフィール向けURLも仕様033で確認できます。

[仕様032](../../specs/032-purchase-selections/spec.md)で、販売ページの選択名とカタログの掲載名を商品詳細・商品カードに表示しました。対象と照合結果は[032の検証記録](../../specs/032-purchase-selections/validation.md)で確認できます。

[仕様031](../../specs/031-product-image-disclosure/spec.md)で、商品画像から実物の確認へ進む日英の案内を整えました。商品詳細の主購入リンクとスマートフォンの固定欄、商品カードに表示します。 [検証記録](../../specs/031-product-image-disclosure/validation.md)

ガラスと木の素材ページは[仕様030](../../specs/030-material-guides/spec.md)を参照してください。SORAのTikTok・Instagramプロフィールから案内する日英URLと、特集商品の変更箇所は[仕様029](../../specs/029-sora-profile-links/spec.md)にまとまっています。
