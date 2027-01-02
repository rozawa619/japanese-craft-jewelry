# SORA｜旅先で待ち合わせ — 新チャットへの完全引継ぎ入口

SNSから商品詳細へのリンクは[計測手順とUTM規則](../monetization-analytics.md)に従い、投稿ごとにリンクと商品IDを対応付けます。GA4の稼働状況は[収益化チェックリスト](../monetization-checklist.md)で確認してください。

**最終更新 2026-12-14（JST）｜アクセサリー副業プロジェクト**

新しいチャットや別のAIは、このページを最初に開き、**毎回GitHubの最新 `main` を読む**。進行中の回と次の作業は[制作台帳](production-status.json)の `currentEpisodeId` と `nextAction` で確認する。回ごとの記録は `episodePath`、現行指示文は `currentPromptVersion` を参照する。添付やTikTokを閲覧できない場合は該当項目を未確認として扱う。 [コピペ用の引継ぎ文](#6-新しいチャットや別のaiに渡す引継ぎ文)

## TikTok Shop アフィリエイト別枠（2026-12-20 追記）

- **[TikTok Shop制作・運用台帳](tiktok-shop-affiliate-log.md)** を参照。通常の地域工芸動画とは別に、ユーザーが明示的に依頼したShop商品を扱う。
- 第1弾 #29 SHEIL accessory AP0153 はAI画像・制作指示文・日英投稿文を準備し、Instagramストーリーズのリンクスタンプと文字を追加した編集画面まで確認。実公開・成果計測・報酬は未確認。
- 2026-12-21現在、第2弾 AP0576 は動画添付・日英投稿文準備済み、第3弾 **AP0220（シルバー）** はAI着用画像・動画指示文準備済み。次の作業は動画生成・検品。詳細と未確認事項は専用台帳末尾の最新追記を優先。通常動画の currentEpisodeId は変更しない。
- Shop商品は工芸性・日本製を根拠なく主張しない。画像権利・実商品照合・広告/AI開示・アフィリエイトリンク計測を個別に確認する。サイトの広告有効化・カタログ追加とは別。

## 0. 初めに開くURL（動画とサイトは別ワークフロー）

- **GitHubリポジトリ**：https://github.com/rozawa619/japanese-craft-jewelry
- **この引継ぎファイル**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/NEW_CHAT_HANDOFF.md
- **動画制作の手順入口**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/README.md
- **[動画SDD](spec.md)** と **[Flow共通テンプレート](flow-template.md)**
- **動画制作進捗**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/production-status.json
- **TikTok公開照合と重複防止**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/tiktok-publication-registry.json
- **京都編の7商品と制作順**。 [京都編の候補表](kyoto-series-plan.json)
- **現在のInstagram公開先**は [@ayanosesora](https://www.instagram.com/ayanosesora/)（2026-12-11のプロフィール画面で確認）。旧アカウント名の投稿記録は履歴として保つ。紹介文は[Instagramリール紹介文テンプレート](instagram-caption-template.md)を参照。
- **全体サイト作業の入口**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/START_HERE.md
- **並行作業の分担**：動画制作・検品・SNS実画面・流入計測はこちら。サイトの課題と修正は別AIに [サイト引継ぎ](../SITE_PARALLEL_AI_HANDOFF_2026-12-12.md) を渡し、同時作業時は最新mainと他者変更を保護する。
- **サイト側のAI向け規則**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/AGENTS.md
- **日本語公開サイト**：https://soracraftjewelry.com/ja/
- **英語公開サイト**：https://soracraftjewelry.com/en/
- **SNSプロフィールからの商品案内**： [媒体別リンクと登録状況](../sns-referral-2026-12-11.md)。実リンク設定を確認してから紹介文で「プロフィールから」と案内する。
- **現在のTikTok公開先**は [@ayanosesora](https://www.tiktok.com/@ayanosesora)。投稿ごとの照合状況は[TikTok公開台帳](tiktok-publication-registry.json)を参照。
- **京都府の公開ページ**。 [日本語サイト](https://soracraftjewelry.com/ja/places/kyoto/)

### 再開メモ

**2026-12-12（JST）確認時点。再開時は必ず最新 main を優先。** 訪日者の訪問率TOP10都道府県を優先する方針に変更済み。現行は[福岡編第1話 ITOHEN 小倉織 ねじり飴ピアス ライラック](episodes/fukuoka-itohen-kokura-ori-lilac-twisted-candy-earrings.md)。未着手のTOP10県の優先順は福岡、奈良、山梨、愛知。選定時に最新順位・制作記録・未使用商品を再照合する。

- currentEpisodeId: `fukuoka-itohen-kokura-ori-lilac-twisted-candy-earrings`
- currentPromptVersion: `v1-ready`
- nextAction: 原本1枚でFlow優先（実プレビューに余白が収まる場合のみFrames、それ以外はIngredients）またはGemini新規チャットで生成し、商品・顔・音声を検品する。`prompt_ready`、日英SNS紹介文は下書き済み。生成・公開未確認。
- セリフ：「ねえ、今日はどこまで歩こうか？」
- [公式サイト誘導動画](site-promo-2026-12-12.md) は別作品として完成済み、SNS投稿未確認。県別制作台帳の各話と混同しない。

### 秋田編の旧再開時点の履歴（2026-12-10、状態は最新台帳で再確認）

| 秋田編 | 状態 | 注意点 |
| --- | --- | --- |
| [第1話 矢羽根ブローチ](episodes/akita-tomioka-kakunodate-kavers-yabane-raden-brooch-s.md) | generated_unreviewed / v2-ready | Flowで改善、細部・音声・公開未確認 |
| [第2話 紅白市松とんぼ玉](episodes/akita-ruri-yokote-red-white-ichimatsu-glass-necklace.md) | revision_needed / v3-ready | 色・顔・追加ピアス、修正結果未確認 |
| [第3話 あきた米3粒](episodes/akita-yadome-akita-three-rice-grain-silver-filigree-necklace.md) | revision_needed / v2-ready | 原本比約2.2倍のペンダントと襟元変化。ユーザーが新規生成しても改善しなかったと明言。添付ミスと扱わない |
| [第4話 コバルトブルーピアス](episodes/akita-grain-akita-cobalt-blue-plate-glass-stud-earrings.md) | prompt_ready / v1-ready | 原本と両ツール指示文準備済み |

2026-12-12確認時、全制作記録65件（published 6、generated_unreviewed 34、prompt_ready 4、revision_needed 20、unknown 1）。制作記録数と実投稿数は別。最新の各話と下書きは台帳・episodeを優先し、旧TikTok照合14件と現行アカウントの未照合を区別する。Instagramの確認済み個別URLは公開台帳上0件。過去の地域・修正記録は削除せず台帳から参照。

**データ構造変更（サイトv0.44.0）**：旧 src/data/catalog.json と editorial-images.json はmainの取得時に404となる。現行の正本は [県別データの入口](../../src/data/README.md) と `src/data/prefectures/<県ID>/products/<商品ID>.json` 内の product・ja・editorialImage・links・purchaseEvidence。makers.json、stores.json、shared/catalog-order.json を必要に応じて読む。旧パスの404だけで作業を止めない。公開保留の商品は除く。

### 今後の全動画に共通する基準

**2026-12-14 最新ユーザー指示：10秒をフルに使い、その場にいるような臨場感を維持する。** カメラ・画角・背景・照明は固定。発話は5秒以内に一度だけ、発話後も返事を待つような自然な呼吸・瞬き・微表情を最後まで続ける。静止画保持、ループ、背景の途中変化は要修正。詳細は[仕様 v1.18](spec.md#10秒全編の臨場感と自然な連続動作2026-12-14-ユーザー指示)と[テンプレート v2.9](flow-template.md)へ。

2026-12-09追加：ファン獲得を意識し、原本の顔立ちと商品意匠・色を維持しながら、親しみのある可愛らしい表情、自然な声、視聴者の心に残る一言を毎回選ぶ。漢字・かな混じりを原則とする。最新の仕様 v1.18 とテンプレート v2.9 を優先。

1. **商品を選ぶ前に、原本の縦の収まりを見る。** 未使用候補の原本で9:16相当の中央範囲を確認し、両目・口元・装身具全体に余白がある画像を優先する。人物が片側に寄る場合は、人物側に枠を寄せた画角も確かめ、収まりをepisodeに記録する。
2. **Flowの開始プレビューを確認してからモードを選ぶ。** 実際の縦9:16プレビューに必要な範囲が収まればFrames。見切れが残るときや実プレビューを確認できないときは、同じサイト原本1枚をIngredientsに指定する。プロンプトで両目・口元・装身具全体を0秒から余白付きで収め、手元が主役なら着用側の指先まで入れる。全編で画角を固定する。
3. **自然な肌のキメを保ち、ほくろや濃い点が見えない状態を指示する。** 頬・口元まわり・あごのほくろや単独の濃い点の有無を元画像と見比べる。顔立ち・髪・服・装身具を原本に合わせ、柔らかな光と自然な微笑みで可愛らしく上品に見せる。
4. **音声の反響を防ぐ。** 全新作と再生成では、自然な日本語の短いセリフを1回、近接マイク収録風のクリアな声で指定。室内は映像のみで、エコー・残響・二重音声・環境音・音楽を禁止。実聴取できない場合は未確認と記録する。
5. **生成後の0秒・0.5秒・1秒、発話中、後半を検品する。** 両目・口元・装身具や必要な手元の見切れ、ほくろや単独の濃い点、装身具の形・位置・見える数の変化があれば `revision_needed` として記録する。添付を確認できない場合は該当検査を未確認とし、次の作業を制作台帳と各話の記録に残す。

詳細は最新版の[動画SDD](spec.md#冒頭の見切れを防ぐ手順)と[Flow共通テンプレート](flow-template.md)を参照。東京編第2話の[実例と再生成指示](episodes/tokyo-rinzen-leaf-glass-pendant.md)に、元画像の中央切り出しと頬の黒点を確認した経緯を保存している。

## 1. コンセプトと収益化の立ち位置

- **ブランド名**：SORA｜旅先で待ち合わせ
- **作品世界**：各都道府県を旅して、サイトのアクセサリーを着けた日本人の成人女性と一人称のデートをするような雰囲気。視聴者は恋人目線。1本約10秒、女性から自然な日本語で問いかけ、親しみやすい微笑みと商品を見せる。女性は商品ごとにサイト掲載の異なる設定であり、単一主人公の使い回しではない。
- 神奈川・京都・東京・千葉・大阪・北海道を経て青森編を制作。制作地域と進行中の回は最新の[制作台帳](production-status.json)の `seriesFocus` と `currentEpisodeId` で確認する。
- **事業**：国内・海外向け日本工芸アクセサリーの紹介メディア。最終的にアフィリエイト収益化を目指す。現時点のサイトは紹介中心で、実アフィリエイト提携は未申請、通常リンク。存在しない商品/契約/承認/アクセス実績を捏造しない。
- サイトの公開版と商品数は[公開記録](../deployment-results.json)で確認する。
- **出典ポリシー**：作成済みサイトに掲載されている商品・女性画像から動画を作る。サイト外の商品や架空のモデルを「サイト掲載済み」と言わない。商品・画像情報は src/data/prefectures/<県ID>/products/<商品ID>.json の product・ja・editorialImage を参照。

## 2. 新動画の標準ワークフロー（重要な最新ユーザー指示）

1. ユーザーが「次の動画」「次の女性」と言ったら、最新の [県別商品・女性画像台帳の入口](../../src/data/README.md) を照合して**未使用商品を1件選ぶ**。ユーザーがクレジット状況に応じFlowまたはGeminiで生成するため、着用原本・商品ページ・元画像の直接URL・同一エピソードのFlow版とGemini版のコピペ用指示文を別々に両方提示する。使用ツールを事前に聞かない。公開サイトの変更はサイト制作の依頼を受けたときに行う。
2. **新しい開始画像は作らない。** サイトの女性画像（public/images 配下の元WebP）を**そのまま画面に表示**し、画像の直接URLとサイト商品ページURLを渡す。画像編集、若返り、服の色変更、Canva、縦9:16の追加クロップはユーザーが明示的に依頼した場合のみ。過去には画像を再生成すると別人化、ブラウスの色やブレスレットの数が変わった。ユーザーはこの試行錯誤を繰り返したくない。
3. **重複チェックを先に行う。** TikTok投稿照合台帳、制作台帳、過去エピソードを読み、**商品IDと女性元画像の assetId/path を両方確認**する。制作済み/投稿済み/投稿疑い/予約済みのいずれかと重なれば、ユーザーの再制作指示がない限り候補から外す。顔が同じに見える別ファイルも手で見比べる。
4. [今後の全動画に共通する基準](#今後の全動画に共通する基準)を適用する。Flow・Geminiとも縦9:16、10秒を選べる場合は10秒。1ショットの一人称デート視点で手の動きを抑え、装身具の左右と数を保つ。
5. **音声**：若い成人日本人女性の自然な標準日本語、短文で正しい抑揚。誤読しやすい外来語は避け、通常の漢字・かな混じりの魅力的なセリフ1行。誤読する語だけひらがなを試す。過去の「ブレスレット」が「ブレスレ」になる問題があった。読みの英訳/ローマ字を大量に同じ生成プロンプトへ書かない。近接マイク収録風の無残響の音声を標準とし、エコー・二重音声・環境音を生成しない。改善しない場合は映像無音＋後付け日本語音声（別途口パク要調整）。
6. **Flow・Gemini生成時に字幕・ロゴ・BGMを入れない**。字幕、説明文、音楽、URL誘導は後編集。完成動画が来たらその実ファイルを確認し、商品・女性との一致、装身具の重複、音声を可能な範囲で検査する。
7. TikTokは添付を該当話の原本と照合し、セリフや場面から始まる日英の本文に、地域・商品・視聴者への質問・AI生成注記・5個前後のタグを入れる。Instagramは[共通テンプレート](instagram-caption-template.md)に沿い、各話の「Instagramリール紹介文」に全文、制作台帳の `instagramCaption` に下書きと公開URLの確認状況を記録する。
8. 作業後は同じチャットのうちにGitHubの[制作台帳](production-status.json)と各話の制作記録を更新する。生成済み、全編確認前、要修正、公開照合済みを区別する。投稿を確認した場合は実投稿URLと商品・動画の対応を[TikTok公開台帳](tiktok-publication-registry.json)へ記録する。

### Flowの過去の失敗と改善

- **見切れと頬の黒点**。東京編第2話では、元画像の中央を縦に切り出した画角と0秒がほぼ一致し、右側の目とチェーンが見切れた。後半の確認フレームで、元画像に見えなかった頬の黒点が現れた。SDD v1.13では、候補を出す前の縦画角確認と、生成後の肌の採用基準を追加した。 [東京編第2話](episodes/tokyo-rinzen-leaf-glass-pendant.md)
- **両手にブレスレットが出現**：長い No/Don't 連発でも直らなかった。元画像で片手首だけ映る構図と装身具1点、手を動かさない映像指示を優先。ユーザーが画像を改変してほしいと頼まなければ元画像を変更しない。
- **女性が別人に変わる**：画像を新たに生成し直す方式は不採用。元のサイト画像を厳密に使う。
- **服の色/形の不一致**：服の色を勝手に変えない。質感や顔を改変する希望があっても限定的編集で、元画像との比較が必要。
- **日本語が非ネイティブ風/「ブレスレ」**：口語の短いセリフ・音声を分ける代替を検討。Veo/Flow公式ガイド調査は docs/video/research/flow-veo-prompting-2026-11-21.md に記録。
- **声の反響**：北海道編第5話でユーザーから申告。原本・画角・商品・セリフを維持し、音声の近接収録・無残響を指定したv2に修正済み。原因・改善結果は未確認。[Moreuの制作記録](episodes/hokkaido-kotan-ya-akan-ainu-moreu-necklace.md)。以後の全新作に反響防止を適用する。
- **映像の重複**：商品IDだけでは不十分。同じ女性画像を別のピアス/イヤリング品番で再利用するケースもある。

## 3. 制作済み・未確認の厳格な区別（神奈川県）

- 神奈川県IDの公開商品8点のうち、**7商品はTikTok公開を確認**。残るDahliacyan オレンジムーンストーンの透かし彫りピアスは動画のサンプル確認済みで、投稿URLが未確認。重複防止のため8点とも新作候補から外す。 [神奈川の確認記録](kanagawa-coverage-audit-2026-11-22.md)
- 補足：箱根丸山物産の寄木の耳飾り **4点**はサイトで販売店関連として掲載しているが、商品データの県IDは空欄。製造地/作り手を神奈川と断定しない。
- 丸山の「寄木イヤリング C」と「寄木ピアス C」は **同じ女性画像**。「イヤリング D」と「ピアス D」も **同じ女性画像**。とくに D はFlow指示文だけ準備済みで、実動画・TikTok投稿を確認していない。
- 2026-11-22は当時の公開プロフィール（@soracraftdiary）で動画10本を確認し、キャプションとサムネイルを7商品に照合。以前共有された動画は浜松屋の寄木ペンダントを紹介する芦ノ湖のカフェ編。公開動画の全編・音声と、箱根60秒総集編の完成・公開は未確認。 [TikTok公開台帳](tiktok-publication-registry.json)
- 以前ユーザーがTikTok/Instagram用に10秒動画を多数アップロードして投稿文を依頼。**チャット添付のMP4が次チャットへ移るとは限らない**。GitHubの記録はクリップの存在と検査内容を伝えるが、MP4本体や実投稿の完全コピーではない。未確認を「完了」にしない。
- 箱根60秒総集編の計画と、鎌倉・箱根の11場面をまとめた1分50.1秒の神奈川総集編は、それぞれの制作記録を参照する。 [神奈川総集編](episodes/kanagawa-compilation.md)
- 制作状況は[各話の制作台帳](production-status.json)、公開照合は[TikTok公開台帳](tiktok-publication-registry.json)で確認する。

## 4. 京都府シリーズ

- 京都編の7商品は重複防止の対象。全都道府県の掲載商品は[県別商品台帳の入口](../../src/data/README.md)を確認する。
- **京都はサイト掲載7商品、対応する女性元画像7点**。進行中の回と着手状況は[制作台帳](production-status.json)を参照する。 [京都編の台帳](kyoto-series-plan.json)
- 京都商品には工芸の種類が多い。**「七宝文様」の真鍮バングルは七宝焼と断定しない**。オリジナル画像を基準に毎回目視確認。
- 表は京都編の制作順。候補表の状態欄には初回選定時の記録が残るため、過去の登場作品は制作記録と公開台帳でも確認する。第1〜4話は2026-11-24に旧プロフィールでキャプションとサムネイルを照合した。第5〜7話の公開URLは未確認。

| 仮順 | サイト商品 | 商品ID | URL | 動画 |
| ---: | --- | --- | --- | --- |
| 1 | Morphosphere tint 群青パンジーピアス | morphosphere-ultramarine-pansy-pierced-earrings | [商品](https://soracraftjewelry.com/ja/objects/morphosphere-ultramarine-pansy-pierced-earrings/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/morphosphere-blue-pansy-styling-v9.webp) | [制作状況と現行の指示文](episodes/kyoto-morphosphere-ultramarine-pansy-pierced-earrings.md) |
| 2 | 中嶋象嵌 ナシ型 桜・ラインドット ペンダント | nakajima-pear-sakura-pendant | [商品](https://soracraftjewelry.com/ja/objects/nakajima-pear-sakura-pendant/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/nakajima-sakura-damascene-pendant-styling-v9.webp) | [制作状況と現行の指示文](episodes/kyoto-nakajima-pear-sakura-pendant.md) |
| 3 | 錺之 はなびし 銅のピアス | kazarino-hanabishi-copper-earrings | [商品](https://soracraftjewelry.com/ja/objects/kazarino-hanabishi-copper-earrings/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/styling-jp-kazarino-hanabishi-copper-earrings-v23.webp) | TikTok公開カード照合済み |
| 4 | 染工房正茂 × Sextile 孔雀 友禅イヤリング | somemasa-peacock-clip-on-earrings | [商品](https://soracraftjewelry.com/ja/objects/somemasa-peacock-clip-on-earrings/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/styling-jp-somemasa-peacock-clip-on-earrings-v23.webp) | TikTok公開カード照合済み |
| 5 | こよりみ 玉結び 水引イヤリング | coyorimi-tamamusubi-clip-on-earrings | [商品](https://soracraftjewelry.com/ja/objects/coyorimi-tamamusubi-clip-on-earrings/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/coyorimi-tamamusubi-clip-on-earrings-styling-v13.webp) | 再生成で冒頭の見切れが改善。公開URLは未確認 |
| 6 | 昇苑くみひも 正絹 江戸打ち 二重巻きブレスレット 青 | showen-edo-uchi-silk-bracelet | [商品](https://soracraftjewelry.com/ja/objects/showen-edo-uchi-silk-bracelet/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/styling-jp-showen-edo-uchi-silk-bracelet-v23.webp) | 青い組紐が右端で見切れるため要修正 |
| 7 | 錺之 七宝文様 真鍮バングル S | kazarino-shippo-pattern-brass-bangle | [商品](https://soracraftjewelry.com/ja/objects/kazarino-shippo-pattern-brass-bangle/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/kazarino-shippo-pattern-brass-bangle-styling-v13.webp) | 生成済み。冒頭の顔とバングルを抜粋で確認。 [制作記録](episodes/kyoto-kazarino-shippo-pattern-brass-bangle.md) |

制作の再開時は[制作台帳](production-status.json)から進行中の回とその制作記録を開く。

## 5. このファイルに書かれていないことの扱い

- 公式サイト： https://soracraftjewelry.com/ja/
- GitHub main 最新の公開商品・画像を毎回読む。静的なこのファイルの数値が後で古くなったら **GitHubの最新実データを優先**。
- 現行アプリの公開成功スナップショット： docs/deployment-results.json。GitHub docsのコミット更新だけを新しいアプリの公開成功と呼ばない。
- 音声付き10秒動画ファイルの中身は元クリップが利用可能なときだけ検証。キャプションを作ったという事実を投稿済みと混同しない。
- コネクタ権限・TikTokの公開制限などアクセス不能なものは正直に伝える。作業を実施できたことだけ完了と記録する。
- サイトの女性・商品は紹介用のAIイメージであり、商品の現物撮影や試着実証ではない。メーカー公認/認定/アフィリエイト実提携を勝手に示唆しない。

## 6. 新しいチャットや別のAIに渡す引継ぎ文

~~~text
「SORA｜旅先で待ち合わせ」の動画制作・検品・TikTok/Instagram紹介文を引き継いでください。日本各地の工芸アクセサリーを、サイト掲載の架空の成人日本人女性の着用原本を使った一人称デート風AI動画で紹介します。国内外のファン獲得と将来のアフィリエイト収益化が目的です。

【最初に読むもの】
https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/NEW_CHAT_HANDOFF.md
最新mainのAGENTS.md、START_HERE.md、docs/video/production-status.json、spec.md、flow-template.md、tiktok-publication-registry.json、instagram-caption-template.md、kyoto-series-plan.json（いずれもdocs/video配下）、対象episodesを確認してください。currentEpisodeId・nextAction・currentPromptVersion・seriesFocusを優先し、最初に現在回・要修正・未使用候補・SNS照合状況を簡潔に報告してください。
サイトv0.44.0以降、旧catalog.json/editorial-images.jsonは正本ではありません。src/data/README.md、src/data/prefectures/<県ID>/products/<商品ID>.jsonのproduct・ja・editorialImage・links・purchaseEvidence、県別makers.json/stores.json、shared/catalog-order.jsonを使用してください。公開済み商品だけを選び、保留品を除外します。

【現在の状況：2026-12-12時点の参考】
訪日者の訪問率TOP10地域を優先し、福岡編第1話 ITOHEN 小倉織 ねじり飴ピアス ライラックがcurrentEpisodeId、prompt_ready/v1-ready。セリフ「ねえ、今日はどこまで歩こうか？」。原本・両ツール指示文・日英TikTok/Instagram紹介文の下書き準備済み。生成・公開は未確認。未着手TOP10県の優先順は福岡、奈良、山梨、愛知。後続は最新台帳を確認。公式サイト誘導動画は別作品として完成済みで投稿は未確認。常に最新mainを優先し、過去回を勝手に完了にしないでください。

【次の動画作ろう】
未使用商品1件を選び、商品ID・女性画像assetId/path・過去画像差し替え・制作/公開/候補台帳と過去episodeを照合。類似した顔・画像も目視確認。アフィリエイト適格性は根拠がある候補を優先し、未申請/未提携と区別。サイトの着用原本を加工せずチャットに直接表示し、商品ページとraw画像の直接URLを出す。9:16の中央・必要なら人物側に寄せた範囲を確認。Flow/Gemini両方の独立した英語コピペ用プロンプトを毎回出す。生成ツールは私が選ぶので事前に質問しない。新作指示なら前回の要修正を残したまま次へ進む。

【共通制作基準】
縦9:16、可能なら10秒、一人称デート、固定カメラ・自然な目線。0秒から頭・両目・口元・装身具全体に余白。原本の顔立ち、髪、服、年齢感、明るさ、色調を維持。原本の範囲で可愛く上品に、透明感のある肌と自然なキメ、優しい視線、魅力的な微笑み。ほくろや濃い点を追加しない。顔の造形を作り変えない。
商品は最優先。模様、色、光沢、形、相対サイズ、位置、個数、素材感を原本と厳密に合わせる。見やすさのための拡大、別模様、余分なピアス等は禁止。装身具の大きな動きは抑え、人物の自然な微細動作は最後まで続ける。原本を再生成・加工するのは明示依頼時のみ。
視聴者がまた会いたくなる、温かく可愛らしい、少し親密なセリフを毎回変える。商品・場面・女性の雰囲気に合わせ、過去の重複を避ける。漢字・かな混じりの自然な日本語を原則とし、誤読語のみひらがな等を試す。両ツールで同じセリフ1回、5秒以内。ネイティブの高低アクセントと自然な抑揚、上品で可愛らしい成人女性の声。発話後も無言の自然な呼吸・瞬き・微表情を最後まで続ける。背景・照明・画角は固定し、静止画保持やループを避ける。近接マイク風のクリアな声、反響・残響・エコー・二重音声・語尾反復・環境音なし。字幕・BGM・ロゴは後編集。
Flowを優先候補とするが両版提示。実際の9:16開始プレビューに余白付きで収まる場合のみFrames、見切れ/未確認時はIngredients。Geminiは新規チャットに原本1枚、独立した10秒1本、延長・連結・複数シーンなし。過去に20秒になり髪・服が変化した。Neon指定で動画品質が上がると断定しない。長い指示で直らなければ短い原本アニメーション指示や別モードを試し、同じ失敗にクレジットを浪費しない。合成などは私の明示承認後。

【検品】
実際の添付を原本と照合。0秒・0.5秒・1秒、発話中、発話直後、7〜8秒、終了付近を確認。可能なら全編を連続再生し、背景の変化、静止画保持・ループ、不自然な停止も要修正とする。装身具を拡大し、顔に対する相対サイズ、模様・色・光沢・形状・位置・数・服・髪・肌・見切れ・手腕・尺を確認。明確な商品差異は不採用/要修正。判別不能は未確認。音声を聴取できない場合は実発話・発音・反響・反復・口パク未確認。予定セリフと実際の発話を混同しない。新規生成とユーザーが述べた場合は、その申告を尊重し、映像が似ていても添付ミスと決めつけない。

【TikTok紹介文作って／インスタ紹介文作って】
添付実動画と商品・女性原本を照合し、完成本文を1つのコピペ用ブロックにする。TikTokは自然なセリフまたは場面、地域、工房名・正確な商品名、魅力、視聴者への質問、日英両方、AI生成注記。Instagramは英語「Meet me in …」から、日本語「…で待ち合わせ。」、商品・工芸紹介、AI注記。両方ともタグ5個を基本に、#SORA旅先で待ち合わせ、日本語の地域/工芸1個、英語3個（地域、#JapaneseJewelry、工芸/品目）を使い海外リーチを重視。AIで描いた旅のワンシーン｜AI-generated video。原本と異なる動画は採用を勧めず、商品説明は実商品を根拠にする。
現在のInstagramはプロフィールのリンク、TikTokはクリックできる専用サイト欄がないためプロフィール記載の soracraftjewelry.com を手入力するよう案内。公式サイトの「動画で見た商品を探す」で該当商品に一致する検索語を日英で検証して記載する。生成前の紹介文は下書きと明記し、実動画確認後に確定する。

【GitHub記録】
作業ごとに最新mainの制作台帳と該当episodeを更新。両プロンプト、原本、商品、検品、紹介文、修正、次の作業を記録し、過去履歴を保持。添付が現行回と異なる場合は該当回のみ更新し進行を巻き戻さない。生成・検品・下書き・実投稿を区別。実投稿URLと商品/画像を照合できた場合のみ公開台帳とサイトSNSリンクに登録。公開サイトそのものの変更は別依頼時。過去の添付MP4は新チャットで開けない場合があるため未確認とし、必要なら再添付を依頼する。

TikTok：https://www.tiktok.com/@ayanosesora
Instagram：https://www.instagram.com/ayanosesora/
日本語サイト：https://soracraftjewelry.com/ja/
英語サイト：https://soracraftjewelry.com/en/

以上を引き継ぎ、まず最新の制作状況を簡潔に教えてください。その後は短い指示だけで進めてください。
~~~

## 7. 引継ぎの完成判定

- このファイル、SDD、Flow共通テンプレート、制作台帳、TikTok公開台帳をGitHubの最新 `main` から読めること
- 既存のサイト原本画像・商品情報・過去キャプション・Flow指示文がつながっていること
- 確定事項と未確認事項を混同していないこと
- サイト原本の9:16の収まりを提案前に確認し、生成後の見切れ・肌・音声反響の採用基準を適用できること

過去の添付動画が新しいチャットから開けない場合は、必要な動画を再添付して検品する。制作記録をもとに、確認済みの範囲と未確認事項を引き継ぐ。

## 8. Flow・Gemini並列運用（2026-12-07）

生成ツールの事前指定は不要。「次の動画を作ろう」では同じ商品・女性原本・セリフ・演出で、Flow版とGemini版の英語指示文を独立したコピペ用ブロックで毎回両方提示する。クレジット状況に応じてユーザーが選ぶ。両方とも縦9:16、選択可能なら10秒、固定カメラ、自然な日本語の一言を5秒以内に一度だけ、その後は無言の自然な反応を最後まで続ける。Flowは開始プレビューに応じたIngredients/Frames、Geminiは新規チャットで原本1枚のみ、新規の独立した1クリップ（延長・連結なし）。両方の指示文を該当episodeに保存し、生成ツール・モデル・設定は確認できた場合のみ記録する。未申告でも検品・紹介文作成を進め、ツールは未確認とする。

## 商品詳細のAI着用動画リンク（2026-12-07）

公開照合台帳の `knownPostLinks`（TikTok）と `instagramPostLinks`（Instagram）を商品詳細がビルド時に参照する。新規投稿は実際に個別投稿を確認してから、url、availability（listed_on_public_profile）、productId、imageAssetId、siteImagePath、observedOn、source、evidence を記録する。TikTokは旧/現行の登録プロフィールの個別動画URLのみ、Instagramは確認済みの公式運用アカウントの個別リールURL（https://www.instagram.com/reel/短縮コード/）のみ。商品・画像が一致しない場合、下書き、非公開、削除、未確認の投稿は表示しない（削除等が判明したらavailabilityを更新する）。画像と動画の対応は修正前の画像を台帳で追跡できる場合も許可する。紹介文を作成しただけでは投稿済みと扱わない。Instagramの確認済みURLは制作台帳のinstagramCaptionにも記録する。既存のTikTok14件は11月の照合記録であり、12月7日時点の再生可否は未再確認。


## ファン獲得を意識した原本忠実な演出（2026-12-09 ユーザー指示）

- 商品紹介だけでなく、視聴者が「また会いたい」「次の動画も見たい」と感じる一人称デートを目指す。ファン獲得の効果は未検証で、実績として扱わない。
- 成人女性の顔立ち、年齢感、髪型、服装、装身具を原本の範囲内に厳密に保つ。別人化、若返り、顔の造形変更、過剰な美肌加工を行わない。柔らかく明るい原本の光・色調、透明感のある自然な肌のキメ、優しい目元、自然な瞬き、親しみのある微笑み、恋人を見るような視線で魅力を引き出す。アクセサリーの意匠・色・光沢・相対サイズは最優先で維持する。
- 各話のセリフは、商品、場面、女性の雰囲気に合わせ、視聴者に直接話しかける、温かい・可愛らしい・少し親密な一言を選ぶ。過去の制作記録と照合し、同一表現や同じ趣旨の連発を避ける。商品説明の棒読み、過剰な甘さ、演技調を避け、自然な速度で5秒以内に一度だけ話し、その後は無言の自然な反応を最後まで続ける。
- 日本語のセリフは通常の漢字・ひらがな・必要なカタカナ混じりの自然な表記を原則とする。読み間違いが起きた語に限ってひらがな表記または自然な言い換えを試す。表記によるイントネーション改善は未検証。セリフごとに自然な日本語の高低アクセント、会話のリズム、語尾の抑揚を指定し、可愛らしく上品な自然な成人女性の声とする。英訳や別表記を併記せず、実際の発話文字列を1回だけ置く。近接マイク風・無残響・環境音なしを維持する。
- 検品では商品意匠・色調の厳密一致に加え、原本の顔立ち・肌・表情、視線、発話の自然さ・魅力を確認する。音声未聴取なら未確認。Flowを優先候補とするが、Gemini版も毎回用意し、同じセリフと視覚条件を適用する。

## 2026-12-30 ユーザー指示：制作順と開始背景

- TOP10都道府県の公開商品を優先して全件制作着手を目指し、次に着手途中の県を埋めてから新規県へ進む。制作記録・生成・検品・公開の区別を保持し、品質保留は別管理する。原本修正待ち・実物照合待ちの商品は合格扱いせず、改善や新しい根拠がなければ同じ候補を再提案しない。
- 背景が最初からない動画ができているとの報告あり。開始プレビューから原本の背景・環境が識別できる状態を確認し、0秒から最後まで保持。人物だけの切り抜きや無地化は禁止。原本が無地なら背景のある別商品原本を優先し、既存画像の改変は行わない。詳細は spec.md と flow-template.md の同日追補参照。


## 2026-12-30 ユーザー指示：地域の完成優先
TOP10地域の全公開商品を優先して制作・検品し、その後は着手済みで未完の県を埋めてから未着手県へ進む。地域内の未制作商品だけでなく未検品・要修正回も残件として扱う。既存の公開・制作記録は保持し、公開下書き商品は分母に含めない。原本の画角や実物再現性に問題があるものは修正待ちとして別管理し、改善後に戻る。一時的な欠品のみでは除外しない。完成扱いの水増しや同一商品の重複制作を避ける。詳細と2026-12-30暫定カバー状況は [TOP10・着手済み県の優先順位と原本改善待ち](research/top10-and-started-regions-2026-12-30.md) を参照。新県を優先する以前の候補案より本方針を優先する。


## 2027-01-01 ユーザー指示：旅行者の多い地域の動画充実を最優先
「県を広げるより、旅行者が多い県から動画を充実させたいです。」以前の地域完成優先をさらに厳格化する。訪日外国人訪問率の現行順位（src/config/region-selection.ts）を基準に、まずTOP10、特に東京・大阪・千葉・京都など上位地域の動画の厚みを増やす。未制作商品だけでなく、既存の指示文準備済み・要修正・未検品動画を完成・公開へ進めることも重視する。TOP10の原本が保留だからという理由だけで新しい県へ広げない。新規制作可能な原本が不足する場合は、上位地域の原本改善要件を具体化し、サイト担当へ引き継ぐ。必要に応じ上位地域で掲載に適した工芸商品の追加候補を調査するが、サイトの画像や商品データを動画担当が勝手に変更しない。下位地域の着手済みシリーズは記録を保持し、上位地域の充実を優先する。生成・公開の品質基準、商品忠実性、重複回避、AI開示、在庫非優先の方針は維持。新県への自動的な拡大は行わない。既存の岡山編などの履歴は削除せず、現在回を巻き戻さない。


## 2027-01-01 ユーザー指示：未動画化を優先、修正版は後回し
「修正したのは後で良い。まだ動画にしていないのをメインにお願い。」旅行者の多いTOP10地域を優先する方針は維持し、実際に動画生成されていない公開商品を第一優先とする。正式episode未登録の商品、および指示文準備済みでも実生成が未確認の商品を対象に、個別episode・SNS台帳も確認して重複を避ける。既に生成済みの動画（要修正・未検品を含む）の再制作・リニューアルは後回し。原本改善済みでも既生成品を新作として選ばない。未動画化商品の原本が不適合なら保留し、TOP10内の次の適格商品や追加掲載候補の調査へ進む。品質基準を緩めず、新県へ自動拡大しない。既存の修正版指示文・履歴・状態は保持する。先行方針中の既存動画完成優先との競合は本指示を優先する。


## 2027-01-01 ユーザー指示：サイト掲載済み商品の動画制作に限定
「サイトの情報の動画に絞って。」動画制作ではSORAサイトに現に掲載済みで、使用可能な既存の女性AI着用原本がある公開商品だけを選ぶ。TOP10地域・未動画化商品を優先し、既存動画の修正は後回し。新規掲載商品・未掲載商品の調査提案、サイト担当への新商品追加依頼を「次の動画作ろう」の代替にしない。女性原本を直接表示し、公式実物との照合、画角確認、Flow/Gemini用指示文を揃える。適格候補がなければその旨と具体的な阻害要因を簡潔に報告し、未掲載品・不適合原本・新規生成画像で穴埋めしない。既存の調査・制作記録は保持し、サイト商品や原本を勝手に変更しない。本方針は先行記載の追加掲載候補調査より優先する。


## 2027-01-01 ユーザー指示：TOP10以外の着手済み県を優先
TOP10の制作可能な未動画化商品が不足しているため、当面はTOP10以外へ進む。既に制作着手している県のサイト掲載済み・使用可能な女性原本のある公開商品から未動画化を優先する。既生成品の修正は後回し。新県への拡大や未掲載商品の追加提案より着手済み県の充実を優先し、品質・重複・公開確認の基準は維持する。今回の指示は先行するTOP10限定方針より優先する。


## 2027-01-02 最新引継ぎスナップショット（作業開始時に再取得必須）
確認main: `32d57bfbdfb3e77ff25b849cea9f69ecf2b1a713`。制作記録 139件。状態別 {"unknown":1,"published":6,"generated_unreviewed":68,"prompt_ready":6,"revision_needed":58}。地域別（episode ID先頭で集計、公開商品カバー率ではない） {"hakone":3,"kamakura":2,"kanagawa":6,"kyoto":3,"tokyo":12,"chiba":10,"osaka":14,"hokkaido":9,"aomori":8,"akita":10,"fukuoka":11,"nara":11,"yamanashi":9,"aichi":9,"toyama":4,"nagano":2,"shiga":3,"mie":2,"wakayama":3,"gifu":2,"saga":1,"ehime":3,"okayama":2}。
currentEpisodeId: `okayama-aoki-okayama-blue-pearl-hakkin-white-gold-akoya-necklace` / generated_unreviewed。次の作業は Check actual Japanese audio, AI label and live item/search before ordinary editorial release; actual post URL separately verified.。currentEpisodeIdと直近に生成・検品した回、最後に調査した候補を混同しない。seriesFocusに古いTOP10優先設定が残っていても、2027-01-01の最新ユーザー指示（TOP10以外の既着手県・サイト掲載済み・未動画化優先、修正後回し）を適用する。
直近調査： [愛媛 天成真珠5珠プラチナネックレス](research/2027-01-02-ehime-tensei-five-akoya-preflight.md) は研究記録のみ、正式episode未登録・生成保留（両端の金具、頭上余白、公開ページ確認）。原本v46。新しい根拠がなければ再提案しない。愛媛Enju E6、KB18、岐阜ネモフィラ、青森クローバー、大阪藤村等は並行チャットでepisode追加済みなので再制作を避ける。必ず最新個別記録を照合する。候補のresearchと正式episodeを区別する。prompt_readyでも過去生成記録がある場合は未動画化とみなさない。
TikTok個別URL登録 14件（旧アカウント照合記録）、Instagram個別URL登録 0件。現行@ayanosesoraの全件照合・実投稿総数・成果は未確認。公開下書きを投稿済みと扱わない。通常紹介は在庫追跡不要、日英ギフト応援文を追加、広告案件は別管理。サイト収益化の停止とSNS個別広告を区別する。
新チャットはまずこの引継ぎ書、最新制作台帳、個別episode、research、SNS台帳、正本商品JSONと表示制限を読む。新作提案は未動画化の掲載商品と使用可能なサイト原本、公式実物照合、9:16画角、日英セリフ、Flow/Gemini、検品項目を揃える。適格候補が見つからなければ正直に保留を報告し、未掲載品や不適合画像で穴埋めしない。並行作業の変更を保持し、保存直前・直後にmainを再確認する。
