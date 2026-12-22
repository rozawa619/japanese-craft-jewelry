# SORA｜TikTok Shop アフィリエイト制作・運用台帳

更新: 2026-12-22 JST。根拠は12月20〜21日のユーザー提供の商品一覧・商品詳細・Instagram編集画面とチャット内の制作記録。外部公開・成果・入金は未照合。
本記録は既存の地域工芸動画・サイトの広告承認とは別のSNS向け試験運用。サイトの商品カタログ、広告resolver、通常の制作台帳、既存サイト画像は変更しない。

## 1. 方針と再開位置
- TikTok/Instagram: @ayanosesora。SORAの旅先で待ち合わせ・成人日本人AI女性・一人称デート・アクセサリーを中心とした世界観を維持。
- Shopの商品のためにブランドを変えない。工芸・日本製の根拠がないものは「旅のコーデ」「デートアクセサリー」として別枠紹介し、伝統工芸品・国産と表示しない。
- 2026-12-19〜20、クリエイター用TikTok Shopへの応募資格と商品マーケットプレイスへのアクセスを画面で確認。登録・本人確認・受取先の全条件は未照合。
- 試験として通常動画4本にShop動画1本程度を提案（固定ノルマではない）。適切な商品がないなら投稿しない。
- 第1弾 #29 AP0153: AI着用画像生成、動画案・指示文、TikTok/Instagram下書き、Instagramストーリーズ編集画面まで確認。実動画の全編・音声・公開・成果報酬は未確認。
- **次回の当初候補は一覧順位#35（揺れるドロップピアス＆イヤリング）**。12/20追記により第2弾はAP0576へ変更。商品詳細写真、色・品番・寸法・金具・販売者と報酬条件をユーザー提供画面で確認してから生成。#29を新作として重複提案しない。
- 現在の制作対象は第4弾 AP0461（ゴールド、15秒版）。最新の状態は末尾の追記を優先。今後「次のアフィリエイト動画」はこの台帳の順を使う。通常の「次の工芸動画」は既存の production-status.json を優先する。

## 2. 第1弾: SHEIL accessory AP0153
|項目|記録|
|---|---|
|識別|一覧順位29、SHEIL accessory（シェイル アクセサリー）、AP0153 / ap0153|
|商品|細いチェーンが縦長U字に垂れるチェーンフープピアス|
|選択色|ゴールド。シルバーも商品画面に掲載|
|価格・報酬|1,881円（税込表示）、282円/販売、約15%。当時の表示で変動あり|
|販売状況|一覧で先週27点販売、詳細画面で販売数47・評価5.0（5件）、管理画面で在庫86点。各画面の指標を混同しない|
|仕様|販売者の説明はサイズ6.8cm、重さ1g。測定方法・片耳重量・着用時の垂下長は未確認。素材・アレルギー安全性を断定しない|
|販売元|合同会社エス、大阪府。国内発送表示。原産国・日本製・工芸性は未確認|
|サンプル|無料サンプル表示あり、申請・受取・実物確認は未確認|
|Shop操作|管理一覧に商品追加済みを画面で確認。商品詳細で282円の報酬表示|
|外部リンク|Instagramストーリーズに vt.tiktok.com のリンクスタンプ追加済み。完全なURL・成果計測対象・有効期限・クリック後の帰属条件は未確認|
|公開|TikTok・Instagramリール・ストーリーズ・ハイライトの実公開URLは未確認。売上・入金未確認|
|画像|新規AI着用画像をチャットで生成済み。縦9:16、短い茶系ボブ、白系ニット、横浜の水辺のカフェ、ゴールドの縦長チェーン。京都編の雰囲気を参考としたが同一キャラクターの原本照合は未実施。原本バイナリはこのコミットに含まない|
|品質|ストーリーズ画面で顔・耳元・リンクが見える。画像の頬の濃い点、実物との寸法・金具・色の一致、動画全編の動き・音声は要確認。AI画像を実物・試着証明としない|

楽天の同一品番候補として https://item.rakuten.co.jp/sheil-store/ap0153/ が会話で提示されたが、この記録作成時に再照合していない。提携・SNS掲載条件・商品リンク発行の確認前は有効な広告リンクとしない。

## 3. 第1弾の制作案（当時の下書き）
- 横浜、夕暮れのカフェデート。縦9:16、10秒、固定カメラ、胸上の近景。顔と耳元の全体を冒頭から見せる。
- 0〜2秒：目を合わせ微笑む。2〜5秒：少し顔を傾け発話。5〜8秒：チェーンが自然に揺れる。8〜10秒：視線・瞬き・呼吸・微笑みを続ける。
- セリフ：「ねえ、この揺れるピアス、かわいくない？」
- 商品形状を参照し、チェーンの太さ・U字の輪・色・留め方を維持。石、追加チェーン、硬いフープ、別の装飾を足さない。実商品の垂下長が未確認なら拡大しない。髪で耳元を隠さない。
- 次回以降のFlow/Geminiは既存の spec.md / flow-template.md の最新基準（無残響の近接音声、環境音・音楽なし、5秒以内に発話、10秒全編の自然な動作）を適用。当時の指示文ではカフェ環境音を入れる案だったが、通常の最新仕様を優先。
- Shop用の新規着用画像はユーザーが明示的に依頼した場合のみ。既存サイト画像を人物参照にできる場合は出典・assetId/path・一致状況を記録。販売者写真の転載・AI入力・加工はアフィリエイト参加だけで許可済みとしない。許可がなければ観察できる形状・仕様から独自画像を作る。

### TikTok紹介文（下書き）
ねえ、この揺れるピアス、かわいくない？🤍

今日は横浜で待ち合わせ。
華奢なゴールドのチェーンが、動くたびに耳元でさりげなく揺れるデザイン。
SHEIL accessory｜AP0153
ゴールドとシルバー、どっちが好き？
気になったら商品リンクをチェックしてね。

Meet me in Yokohama. Delicate gold chain earrings for a romantic café date.

※PR・アフィリエイト広告を含みます。
※映像はAIで制作した着用イメージです。
#SORA旅先で待ち合わせ #ピアス #アクセサリー #デートコーデ #TikTokShop

### Instagramリール紹介文（英語を充実させるユーザー方針、下書き）
PR・アフィリエイト広告｜Affiliate ad
「ねえ、この揺れるピアス、かわいくない？」🤍

今日は横浜で待ち合わせ。
華奢なゴールドのチェーンが、動くたびに耳元でさりげなく揺れる。
シンプルなのに、ちょっと特別な雰囲気に。
きれいめなコーデにも、カジュアルな休日にも合わせやすい、大人のアクセサリー。

💎 SHEIL accessory｜AP0153
カラー：ゴールド・シルバー
あなたはどっちのカラーが好き？

Meet me in Yokohama, Japan. 🇯🇵
A cozy café, soft afternoon sunlight, and a little sparkle with every movement.
Today's accessory is a pair of delicate chain hoop earrings from SHEIL accessory.
The fine, elongated chains sway gently, adding an understated touch of elegance to any outfit. Their minimalist design pairs beautifully with both casual knitwear and sophisticated date-night looks.
✨ Delicate, elongated chain design
✨ Subtle movement and elegant sparkle
✨ Available in gold and silver
✨ For everyday styling and romantic outings
Which would you choose — gold or silver?
Let's explore Japan, one beautiful accessory at a time. 🤍

AIによる着用イメージ｜AI-generated visual representation.
#SORA旅先で待ち合わせ #JapaneseFashion #MinimalistJewelry #ChainEarrings #Yokohama

購入案内は確認済みのリンクを設置した場所に合わせて追記。プロフィールに商品リンクがなければ「プロフィールのリンクから」と断定しない。海外からの購入可否・配送は未確認。

## 4. Instagramストーリーズ操作記録
1. TikTokクリエイター商品マーケットプレイス → 管理 → 商品画像 → 商品詳細。上部の検索欄とカートの間の共有矢印からリンクコピー。管理の「…」にはリンク項目がなかった。報酬追跡用リンクの発行条件は公式の最新ガイドまたは管理画面で再確認。
2. Instagramプロフィールの「＋」→ ストーリーズ → 動画/画像 → スタンプ → リンク。URL欄には https:// から始まるURLだけを貼る。紹介文を貼って「有効なURLを入力してください」となったが、URLを貼り直して vt.tiktok.com スタンプを追加できた。
3. 「スタンプテキストをカスタマイズ」→ **ピアスを見る｜Shop now**。顔とアクセを隠さず下側へ配置。画面のリンク色はベージュ系。
4. Aaで紹介文を追加。実画面では黒背景で「今日のデートアクセサリー」「さりげなく揺れるゴールドピアス」「SHEIL accessory」「Delicate gold chain earrings.」「A little elegance for your everyday look.」「PR・Affiliate｜AI-generated」「AIによる着用イメージ」を表示。
5. 次回の推奨表記は読みやすい位置に **PR・アフィリエイト広告｜Affiliate ad** と **AIによる着用イメージ｜AI-generated**。Instagram公式のタイアップ投稿ラベル・必要なブランドパートナー指定は適用条件を最新公式規約と実画面で確認。設定済みとは扱わない。
6. 左下「ストーリーズ」で公開し、必要に応じハイライト **Jewelry Shop 💎** に追加する提案。実公開・ハイライト作成は未確認。
7. TikTok側は商品タグ、商用コンテンツ開示、AI生成ラベルを適用条件に沿って設定。Instagramリールの紹介文のURLは通常タップ不可なので、ストーリーズ/ハイライト/確認済みプロフィールリンクを使う。リンクの期限・遷移・報酬計測は定期確認。

## 5. 候補順（12/20までの選定、価格・報酬は提供一覧画面時点）
順位はShop内一覧の番号であり、恒久IDではない。次回詳細で商品番号と照合する。

|制作優先|一覧番号|商品（画像からの仮名称）|価格|報酬|先週販売数|状態|
|---:|---:|---|---:|---:|---:|---|
|1|29|チェーンフープ AP0153|1881円|282円|27|画像・指示文・投稿下書き済、ストーリーズ編集確認、公開未確認|
|2|35|揺れるドロップピアス＆イヤリング|1606円|241円|24|次回・詳細待ち|
|3|3|揺れるチェーンイヤーカフ|1226円|184円|262|未着手|
|4|18|揺れるスタッドピアス|1416円|212円|51|未着手|
|5|1|ペタルチェーンネックレス|1416円|212円|627|未着手|
|6|25|縦ラインのゴールドピアス|2480円|198円|29|未着手|
|7|27|華やかなスタッドピアス|1226円|184円|29|未着手|
|8|6|4点セットイヤーカフ|1396円|209円|131|未着手|
|9|12|華奢なフープ/ライン系|1216円|146円|94|未着手|
|10|19|リボンフープピアス|1226円|184円|49|未着手|

第2弾 #35の提案: 神戸の冬のイルミネーション、白いニット、ロングヘアの成人女性、耳元が見える構図。セリフ案「ねえ、今日のピアス、ちょっと大人っぽくない？」。商品詳細確認後に確定。生成・公開はまだ行っていない。

## 6. 毎回の記録と公開前ゲート
- 商品番号・販売者・色・金具・サイズ・価格・報酬・確認日、商品と女性の画像参照、画像生成の有無、指示文、生成動画・検品・TikTok/Instagramの下書きと公開URL、リンク発行/確認・広告開示・成果/入金を別々に更新する。
- 商品にない特徴や使用体験、根拠のない金属アレルギー安全性、製造国を作らない。AI着用イメージと広告を明確に開示。実物照合・素材利用権・TikTok Shop/Instagramの規約・必要な活動許可/受取条件を確認するまで未確認と記録。
- 公開用Gitには個人情報・会員ID・認証情報・報酬追跡用の実URLや支払情報・販売者写真の無許諾転載を保存しない。
- 既存の [アフィリエイト管理](../affiliate-management.md)・[サイト収益化チェックリスト](../monetization-checklist.md) の停止/承認ゲートを変更しない。本記録はSNSの試験準備であり、収益化全体の再開承認ではない。

## 7. 2026-12-20 追記：第2弾は AP0576 に変更

ユーザー提供の商品詳細画面で SHEIL accessory #ap0576（ロングイヤーカフ）、1,606円・報酬241円（約15%）、ゴールド/シルバー、無料サンプル表示を確認。ユーザーはサンプル条件が不明のため申請せず、そのまま紹介する方針。サンプル申請・受取・実物使用は未確認（依頼していない）。当初の#35ドロップピアス＆イヤリングとは同一商品と確定できないため別SKUで管理し、#35は保留のまま残す。

- 商品写真から確認できる特徴：耳の外側に沿う複数の細いゴールド色のカフライン、一部に透明色の小さな輝く装飾、短いU字状チェーンと長い細い垂下チェーン。寸法・材質・金具の構造・販売単位は未確認。見える側の耳にのみ着用表現を作る。
- 制作案：神戸の冬のイルミネーション、成人日本人AI女性、ロングヘアを片側耳に掛け、アイボリーのニット、縦9:16、固定カメラ、10秒。セリフ「ねえ、このイヤーカフ、ちょっと大人っぽくない？」（5秒以内の発話に調整）。自然な揺れ・瞬き・微笑みを維持。実物未使用なので体験談は入れない。画像はAI着用イメージとして扱い、商品写真にない装飾を追加しない。
- 状態：商品選定・制作案準備。画像/動画の品質・公開・成果・正確なリンクは未確認。ゴールドを制作候補とし、生成結果と実物形状の確認後に投稿。広告とAI着用イメージの開示を明示。
- 次回の再開：AP0576の制作・検品を優先。完了後は保留中の#35または#3の詳細を確認。通常工芸動画の制作台帳・サイト本体は変更しない。

## 8. 2026-12-21 追記：第3弾 AP0220（シルバー）

- 第2弾 AP0576 は12/20にAI着用画像と動画を生成し、ユーザー添付動画の複数フレームを確認、日英TikTok/Instagram紹介文とストーリーズ文を準備した。全編・音声・厳密な商品一致・公開URL・成果・入金は未確認。無料サンプルは申請しない方針。
- 第3弾はユーザー指定の SHEIL accessory AP0220。商品画面でシルバー、税込1,416円、1販売あたり報酬212円（約15%）、評価4.8（24件）、販売数233個、高評価ランキング第12位、無料サンプル表示、国内発送・送料無料表示を確認。いずれも12/21時点の画面表示。旧一覧順位との同一性は未確認。
- 商品形状：小ぶりな銀色のフープ、前側に並ぶ透明色の石、フープ下の小さな装飾と短い細いチェーン、チェーン先端に小さな透明色のドロップ状装飾。素材・寸法・石の種類・アレルギー安全性・原産国は未確認。実物未使用。サンプル申請は実施していない。
- 制作案：東京・丸の内の冬のイルミネーション、架空の成人日本人女性、茶系のまとめ髪、ネイビーコートと白ニット。縦9:16、固定カメラ、10秒、恋人目線。セリフ「ねえ、耳元のキラキラ、気づいてくれた？」。0〜1秒笑顔、1〜4.5秒発話と微小な首の傾き、4.5〜7秒自然なチェーンの揺れ、7〜10秒自然な呼吸・瞬き・微笑み。無残響の近接音声、BGM・環境音・字幕なし。
- AI着用画像を新規生成し、Flow/Gemini共用の指示文を用意。画像の正確な留め具・石の個数・寸法や既存SORAキャラクターとの同一性は未確認。動画生成・公開・リンク発行・成果は未確認。次は生成動画を検品し、日英投稿文とストーリーズ文を準備する。画像バイナリは本コミットに含まない。
- 次の商品選定はAP0153/AP0576/AP0220を重複対象に含め、保留中の候補の品番を確認してから進める。通常の工芸動画・サイト本体・広告承認状態は変更しない。

## 9. 2026-12-21 追記：AP0220 昼間の東京駅版・動画確認・紹介文

- ユーザー指示：前回の神戸編と同じ印象になる夜景・イルミネーションの連続を避け、旅先、季節、時間帯、屋内外、風景・場面、髪型・衣装・表情にバリエーションを持たせる。
- AP0220の背景を丸の内の昼間・青空・東京駅の赤レンガ広場に修正。ネイビーコート、白ニット、まとめ髪、シルバー色のピアス、セリフ案「ねえ、耳元のキラキラ、気づいてくれた？」を維持。修正版のAI画像・動画指示文を作成。
- 添付動画は512×910、10.0秒、音声トラックあり。2秒間隔で抽出した5フレームを目視。東京駅風の背景、女性の顔と耳元が見え、後半に笑顔・瞬きが見える。音声の内容と全フレーム・商品細部の実物一致は未確認。公開・商品リンクの発行・成果・入金も未確認。
- 状態：動画生成済み・部分目視確認・日英投稿文準備済み。実商品と照合し、広告・AI開示およびリンクを確認して投稿する。

### TikTok紹介文（下書き）
【PR・アフィリエイト広告】

ねえ、耳元のキラキラ、気づいてくれた？🤍

今日は東京駅で待ち合わせ。

冬の青空の下、さりげなく輝くシルバーのピアス。
繊細なストーンと揺れるチェーンが、大人のデートコーデを華やかに。

💎 SHEIL accessory｜AP0220

こんなアクセサリー、好き？
気になった方は商品リンクからチェックしてね。

Meet me in Tokyo, Japan. 🇯🇵
Delicate silver-tone hoop earrings with sparkling stones and a gently swaying chain. A little elegance for your winter date.

※AIによる着用イメージ
Affiliate ad | AI-generated

#SORA旅先で待ち合わせ #ピアス #TokyoJapan #JapaneseFashion #SilverEarrings

### Instagram紹介文（下書き）
【PR・アフィリエイト広告｜Affiliate ad】

「ねえ、耳元のキラキラ、気づいてくれた？」🤍

今日は東京駅で待ち合わせ。

澄んだ冬の青空と、歴史を感じる赤レンガの駅舎。

ネイビーのコートに合わせたのは、繊細なストーンが輝くシルバーのフープピアス。

動くたびに揺れる華奢なチェーンが、耳元にさりげない華やかさを添えてくれる。

普段のお出かけにも、ちょっと特別な日のデートにも。

💎 SHEIL accessory｜AP0220
カラー：シルバー

あなたなら、どんなコーデに合わせたい？

――――――

Meet me in Tokyo, Japan. 🇯🇵

A crisp winter morning, a clear blue sky, and the beautiful historic red-brick architecture of Tokyo Station.

Today's accessory is a pair of elegant silver-tone hoop earrings from SHEIL accessory.

Featuring sparkling clear stones and a delicate dangling chain, these earrings add a subtle touch of glamour to a classic winter outfit.

Paired with a navy coat and an ivory knit sweater, they create a timeless and sophisticated look.

✨ Delicate silver-tone hoop design
✨ Beautiful sparkling accents
✨ A gently swaying chain
✨ Elegant styling for everyday outings and romantic dates

Would you wear these on your next date in Japan?

Let's explore Japan, one beautiful accessory at a time. 🤍

※AIによる着用イメージです。
AI-generated visual representation of the product.

#SORA旅先で待ち合わせ #ピアス #TokyoJapan #JapaneseFashion #SilverEarrings

### ストーリーズ用（下書き）
今日のデートアクセサリー 🤍

揺れるシルバーピアス
SHEIL accessory｜AP0220

A little sparkle for your winter date.
Elegant silver-tone hoop earrings.

PR・アフィリエイト広告｜Affiliate ad
AIによる着用イメージ｜AI-generated

リンクスタンプ表示名：ピアスを見る｜Shop now
AP0220専用の成果計測リンクを運営者側で発行・確認する。実URLはGitに記録しない。

## 2026-12-22 追記：第4弾 AP0461 ゴールド・15秒版

- ユーザー指定の SHEIL accessory AP0461 ホースシューネックレス。提供画面で税込1,881円、表示報酬282円/件（約15%）、評価4.6（32件）、販売数287個、ワンサイズ、ゴールド・ピンクゴールド・シルバーの画像、ジルコニアチャームの説明を確認。寸法・材質詳細・原産国・色別在庫・成果条件は未確認。無料サンプル表示あり、申請・受取なし。
- ゴールドを選択。小さな上向きU字の馬蹄型チャーム、透明色のジルコニア、両上端に直接接続する細いチェーン。AI着用画像を生成し、ユーザーの指示で顔と首元を同時に見せるアップ版へ修正。実物との厳密な寸法・石数・接続・人物原本一致は未確認。画像バイナリは未保存。
- 背景は前回の東京駅屋外から変更し、金沢の和カフェをイメージした木造室内・柔らかな窓光・秋色の景色。実在店舗や撮影地の証明ではない。トープ色Vネック、まとめ髪、固定カメラ、縦9:16。
- 今回のユーザー指定は15秒動画・発話約10秒・手の位置を固定し続けないこと。通常の工芸動画の10秒仕様は変更しない。
- 架空の贈り物デート設定。セリフ「ねえ、あなたがプレゼントしてくれたこのネックレス、すごく素敵。こういうデザイン、大好き。ありがとう。」 約1〜11秒で自然に一度だけ発話。2〜5秒で首元の手を自然に膝またはテーブルへ下ろす。5〜8秒で一瞬ネックレスを見て視線を戻す。8〜11秒に微笑みと感謝、11〜15秒は自然な呼吸・瞬き・微表情。全編で顔・ネックレス全体を見せ、手や髪で隠さない。音声は近接マイク風、無残響、BGM・環境音なし。
- 広告にする場合はAIによる架空の演出・広告であることを明示し、実際の購入・贈答・試着・使用体験があったとの誤認を避ける。商品一致、規約、利用許諾、広告開示、計測リンクは公開前に確認する。
- 状態：AI画像・15秒指示文準備済み。実動画生成・15秒対応の可否・検品・投稿文・公開・リンク・成果は未確認。次は動画検品と日英TikTok/Instagram/ストーリーズ文。AP0153/AP0576/AP0220/AP0461を重複防止対象にする。

## 2026-12-22 追記：AP0461 15秒動画・SNS紹介文

- 添付 675888402_1797928189169102.mp4 を確認。512×910、15.0秒、音声トラックあり。3秒間隔の5枚を目視し、冒頭付近で首元に手があり、以降の確認フレームでは手が下がり、表情・視線の変化と馬蹄チャームが確認できる。音声の内容・発話時間・全フレーム・実商品の厳密な寸法/石数/素材一致は未確認。
- 状態：生成済み・部分目視確認・TikTok/Instagram/ストーリーズの日英投稿文準備済み。公開・計測リンク・成果・入金は未確認。贈り物はAIの架空のデート演出であり実購入・実使用体験として紹介しない。

### TikTok（下書き）
【PR・アフィリエイト広告】

あなたからのプレゼント、大切にしたいな。🤍

今日は金沢で待ち合わせ。

首元に輝く、小さな馬蹄モチーフのネックレス。
繊細なジルコニアと華奢なゴールドチェーンが、さりげない華やかさを演出。

大切な人へのプレゼントにも、自分へのご褒美にも。🎁

💎 SHEIL accessory｜AP0461

あなたなら、誰にプレゼントしたい？
気になった方は商品リンクからチェックしてね。

Meet me in Kanazawa, Japan. 🇯🇵
A delicate horseshoe necklace with sparkling cubic zirconia. A beautiful gift for someone special or a little treat for yourself.

※AIによる架空のデートシーン・着用イメージです。
Affiliate ad | AI-generated fictional scene.

#SORA旅先で待ち合わせ #ネックレス #JapaneseFashion #HorseshoeNecklace #GiftIdeas

### Instagram（下書き）
【PR・アフィリエイト広告｜Affiliate ad】

あなたからのプレゼント。🤍

今日は金沢で待ち合わせ。

柔らかな光が差し込む和カフェで、ふたりだけの穏やかな時間。

首元を彩るのは、繊細なジルコニアが輝く馬蹄モチーフのネックレス。

幸運の象徴として親しまれているホースシュー。
華奢なチェーンと上品な輝きが、シンプルな装いに特別感を添えてくれる。

大切な人への贈り物にも、自分への小さなご褒美にも。🎁

💎 SHEIL accessory｜AP0461
カラー：ゴールド・ピンクゴールド・シルバー

あなたなら、どのカラーを選ぶ？

Meet me in Kanazawa, Japan. 🇯🇵

Soft afternoon sunlight, a peaceful traditional Japanese café, and a romantic moment shared with someone special.

Today's featured accessory is a delicate horseshoe necklace from SHEIL accessory.

The horseshoe, traditionally associated with good luck, is decorated with sparkling cubic zirconia and connected to a fine, elegant chain.

Its understated design complements both everyday outfits and sophisticated date-night looks.

✨ Elegant horseshoe motif
✨ Sparkling cubic zirconia accents
✨ Delicate, minimalist chain
✨ Gold, rose gold and silver color options
✨ A thoughtful gift for someone special

Sometimes, the smallest gifts hold the most beautiful meanings.

Which color would you choose for someone you love?

Let's explore Japan, one beautiful accessory at a time. 🤍

※AIによる架空のデートシーン・着用イメージです。
AI-generated fictional romantic scene and product visualization.

#SORA旅先で待ち合わせ #ネックレス #JapaneseFashion #HorseshoeNecklace #GiftIdeas

### ストーリーズ（下書き）
大切な人へのプレゼントに 🤍

幸運を象徴する馬蹄ネックレス
SHEIL accessory｜AP0461

A little sparkle, a little luck.
A beautiful gift for someone special.

PR・アフィリエイト広告｜Affiliate ad
AIによる演出・着用イメージ｜AI-generated

リンクスタンプ：ネックレスを見る｜Shop now
AP0461専用の報酬計測URLを本人が発行・確認。実URL・動画バイナリはGitに保存しない。公開前にAI演出である旨を動画でも明瞭に開示し、商品一致・広告表示・適用規約を確認。
