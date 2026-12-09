# SORA｜旅先で待ち合わせ — 新チャットへの完全引継ぎ入口

**最終更新 2026-12-09（JST）｜アクセサリー副業プロジェクト**

新しいチャットや別のAIは、このページを最初に開き、**毎回GitHubの最新 `main` を読む**。進行中の回と次の作業は[制作台帳](production-status.json)の `currentEpisodeId` と `nextAction` で確認する。回ごとの記録は `episodePath`、現行指示文は `currentPromptVersion` を参照する。添付やTikTokを閲覧できない場合は該当項目を未確認として扱う。 [コピペ用の引継ぎ文](#6-新しいチャットや別のaiに渡す引継ぎ文)

## 0. 初めに開くURL（動画とサイトは別ワークフロー）

- **GitHubリポジトリ**：https://github.com/rozawa619/japanese-craft-jewelry
- **この引継ぎファイル**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/NEW_CHAT_HANDOFF.md
- **動画制作の手順入口**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/README.md
- **[動画SDD](spec.md)** と **[Flow共通テンプレート](flow-template.md)**
- **動画制作進捗**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/production-status.json
- **TikTok公開照合と重複防止**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/tiktok-publication-registry.json
- **京都編の7商品と制作順**。 [京都編の候補表](kyoto-series-plan.json)
- **Instagram公開先**は [@soracraftdiary](https://www.instagram.com/soracraftdiary/)。紹介文は[Instagramリール紹介文テンプレート](instagram-caption-template.md)を参照。
- **全体サイト作業の入口**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/START_HERE.md
- **サイト側のAI向け規則**：https://github.com/rozawa619/japanese-craft-jewelry/blob/main/AGENTS.md
- **日本語公開サイト**：https://rozawa619.github.io/japanese-craft-jewelry/ja/
- **英語公開サイト**：https://rozawa619.github.io/japanese-craft-jewelry/en/
- **現在のTikTok公開先**は [@ayanosesora](https://www.tiktok.com/@ayanosesora)。投稿ごとの照合状況は[TikTok公開台帳](tiktok-publication-registry.json)を参照。
- **京都府の公開ページ**。 [日本語サイト](https://rozawa619.github.io/japanese-craft-jewelry/ja/places/kyoto/)

### 再開メモ

**2026-12-08（JST）確認時点の台帳スナップショット。再開時は必ず最新 main を優先。** 現在は青森編。進行中は [第6話 福士工房 津軽塗三角イヤリング（青）](episodes/aomori-fukushi-tsugaru-blue-triangle-clip-on-earrings.md)。`currentEpisodeId`: `aomori-fukushi-tsugaru-blue-triangle-clip-on-earrings`、`currentPromptVersion`: `v1-ready`。Flow版・Gemini版とも準備済み。生成・音声・公開は未確認。次の作業は同じ原本でどちらかのツールから1本生成し検品すること。`nextPlannedEpisodeId` は未選定。「次の動画を作ろう」の場合は未使用候補を最新データで確認して新作を選ぶ。

| 青森編 | 制作状況 | 紹介文 |
| --- | --- | --- |
| [第1話 lanka こぎん刺しブローチ](episodes/aomori-lanka-tsugaru-kogin-mameko-brooch-ivory-mustard.md) | 生成済み・検品残あり | 日英TikTok・Instagramあり |
| [第2話 小林漆器 ビーズ×漆玉ネックレス](episodes/aomori-kobayashi-tsugaru-indigo-lacquer-bead-necklace-ac00248.md) | 生成済み・検品残あり | 両方あり |
| [第3話 KABA しかくネックレス](episodes/aomori-kaba-tsugarunuri-basic-square-karanuri-kincha-necklace.md) | 生成済み・検品残あり（Geminiの20秒動画を前半10秒に編集した候補あり） | 両方あり |
| [第4話 小林漆器 七々子塗／桜ブローチ](episodes/aomori-kobayashi-tsugaru-nanako-sakura-akane-brooch-ac00115.md) | 生成済み・検品残あり | 両方あり |
| [第5話 小林漆器 堆漆ネックレス](episodes/aomori-kobayashi-tsugaru-tsuishitsu-layered-urushi-pendant.md) | 指示文準備済み | 未作成 |
| [第6話 福士工房 青い三角イヤリング](episodes/aomori-fukushi-tsugaru-blue-triangle-clip-on-earrings.md) | 両ツール指示文準備済み | 未作成 |

青森の公開7商品中6商品に着手。未使用候補は福士工房「津軽塗ピック型ネックレス(赤)」（`fukushi-tsugaru-red-pick-necklace`、[商品ページ](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/fukushi-tsugaru-red-pick-necklace/)、[女性原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/styling-jp-fukushi-tsugaru-red-pick-necklace-v39.webp)）。候補であり、未選定。制作前に最新の公開・重複・原本画角を再照合する。

- 北海道編は全9商品に着手。生成済み・検品残あり6件、要修正3件： [第5話 Moreu](episodes/hokkaido-kotan-ya-akan-ainu-moreu-necklace.md)（反響、v2-ready）、[第6話 唐草リング](episodes/hokkaido-grand-galleria-obihiro-arabesque-silver-ring-rng15.md)（不自然な話し方、v2-ready）、[第9話 Rouge Veil](episodes/hokkaido-yukieglass-rouge-veil-earrings.md)（語尾の繰り返し、v4-ready、セリフを「今日、すごく楽しかった。」へ全面変更）。改善結果は未確認。
- 神奈川・京都・東京・千葉・大阪は既存制作記録を重複防止に使用。東京5件、千葉2件、大阪1件、神奈川総集編1件も要修正。京都候補表の過去の見切れ記録も参照。
- Geminiで20秒になった青森第3話は原因未確定。今後は新規チャット・原本1枚・独立した1クリップ、延長／連結なし。Flow・Geminiとも自然な一言を5秒以内に一度だけ。その後は無言。

制作台帳の状態集計：53件（unknown 1件、published 6件、generated_unreviewed 30件、prompt_ready 4件、revision_needed 12件）。制作記録数とSNS投稿数は別。要修正は `episodes[].status === "revision_needed"` で抽出する。

SNS紹介文：TikTok 43件、Instagram 46件。旧TikTokプロフィールの14投稿・11商品の照合記録あり（11月時点）。現行 [@ayanosesora](https://www.tiktok.com/@ayanosesora) の個別投稿URL照合は未確認。Instagram [@soracraftdiary](https://www.instagram.com/soracraftdiary/) の確認済みリールURLは公開台帳に0件。下書きは投稿済みではない。商品詳細のSNSリンクは確認済みの個別投稿URLのみを使用する（末尾の運用ルール参照）。

### 今後の全動画に共通する基準

2026-12-09追加：ファン獲得を意識し、原本の顔立ちと商品意匠・色を維持しながら、親しみのある可愛らしい表情、自然な声、視聴者の心に残る一言を毎回選ぶ。漢字・かな混じりを原則とする。最新の仕様 v1.17 とテンプレート v2.8 を優先。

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
- **出典ポリシー**：作成済みサイトに掲載されている商品・女性画像から動画を作る。サイト外の商品や架空のモデルを「サイト掲載済み」と言わない。商品情報は src/data/catalog.json と src/data/translations/ja.json、画像対応は src/data/editorial-images.json。

## 2. 新動画の標準ワークフロー（重要な最新ユーザー指示）

1. ユーザーが「次の動画」「次の女性」と言ったら、最新の [商品台帳](../../src/data/catalog.json) と [女性画像台帳](../../src/data/editorial-images.json) を照合して**未使用商品を1件選ぶ**。ユーザーがクレジット状況に応じFlowまたはGeminiで生成するため、着用原本・商品ページ・元画像の直接URL・同一エピソードのFlow版とGemini版のコピペ用指示文を別々に両方提示する。使用ツールを事前に聞かない。公開サイトの変更はサイト制作の依頼を受けたときに行う。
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

- 京都編の7商品は重複防止の対象。全都道府県の掲載商品は[商品台帳](../../src/data/catalog.json)を確認する。
- **京都はサイト掲載7商品、対応する女性元画像7点**。進行中の回と着手状況は[制作台帳](production-status.json)を参照する。 [京都編の台帳](kyoto-series-plan.json)
- 京都商品には工芸の種類が多い。**「七宝文様」の真鍮バングルは七宝焼と断定しない**。オリジナル画像を基準に毎回目視確認。
- 表は京都編の制作順。候補表の状態欄には初回選定時の記録が残るため、過去の登場作品は制作記録と公開台帳でも確認する。第1〜4話は2026-11-24に旧プロフィールでキャプションとサムネイルを照合した。第5〜7話の公開URLは未確認。

| 仮順 | サイト商品 | 商品ID | URL | 動画 |
| ---: | --- | --- | --- | --- |
| 1 | Morphosphere tint 群青パンジーピアス | morphosphere-ultramarine-pansy-pierced-earrings | [商品](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/morphosphere-ultramarine-pansy-pierced-earrings/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/morphosphere-blue-pansy-styling-v9.webp) | [制作状況と現行の指示文](episodes/kyoto-morphosphere-ultramarine-pansy-pierced-earrings.md) |
| 2 | 中嶋象嵌 ナシ型 桜・ラインドット ペンダント | nakajima-pear-sakura-pendant | [商品](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/nakajima-pear-sakura-pendant/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/nakajima-sakura-damascene-pendant-styling-v9.webp) | [制作状況と現行の指示文](episodes/kyoto-nakajima-pear-sakura-pendant.md) |
| 3 | 錺之 はなびし 銅のピアス | kazarino-hanabishi-copper-earrings | [商品](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/kazarino-hanabishi-copper-earrings/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/styling-jp-kazarino-hanabishi-copper-earrings-v23.webp) | TikTok公開カード照合済み |
| 4 | 染工房正茂 × Sextile 孔雀 友禅イヤリング | somemasa-peacock-clip-on-earrings | [商品](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/somemasa-peacock-clip-on-earrings/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/styling-jp-somemasa-peacock-clip-on-earrings-v23.webp) | TikTok公開カード照合済み |
| 5 | こよりみ 玉結び 水引イヤリング | coyorimi-tamamusubi-clip-on-earrings | [商品](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/coyorimi-tamamusubi-clip-on-earrings/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/coyorimi-tamamusubi-clip-on-earrings-styling-v13.webp) | 再生成で冒頭の見切れが改善。公開URLは未確認 |
| 6 | 昇苑くみひも 正絹 江戸打ち 二重巻きブレスレット 青 | showen-edo-uchi-silk-bracelet | [商品](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/showen-edo-uchi-silk-bracelet/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/styling-jp-showen-edo-uchi-silk-bracelet-v23.webp) | 青い組紐が右端で見切れるため要修正 |
| 7 | 錺之 七宝文様 真鍮バングル S | kazarino-shippo-pattern-brass-bangle | [商品](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/kazarino-shippo-pattern-brass-bangle/) / [人物原本](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/kazarino-shippo-pattern-brass-bangle-styling-v13.webp) | 生成済み。冒頭の顔とバングルを抜粋で確認。 [制作記録](episodes/kyoto-kazarino-shippo-pattern-brass-bangle.md) |

制作の再開時は[制作台帳](production-status.json)から進行中の回とその制作記録を開く。

## 5. このファイルに書かれていないことの扱い

- 公式サイト： https://rozawa619.github.io/japanese-craft-jewelry/ja/
- GitHub main 最新の公開商品・画像を毎回読む。静的なこのファイルの数値が後で古くなったら **GitHubの最新実データを優先**。
- 現行アプリの公開成功スナップショット： docs/deployment-results.json。GitHub docsのコミット更新だけを新しいアプリの公開成功と呼ばない。
- 音声付き10秒動画ファイルの中身は元クリップが利用可能なときだけ検証。キャプションを作ったという事実を投稿済みと混同しない。
- コネクタ権限・TikTokの公開制限などアクセス不能なものは正直に伝える。作業を実施できたことだけ完了と記録する。
- サイトの女性・商品は紹介用のAIイメージであり、商品の現物撮影や試着実証ではない。メーカー公認/認定/アフィリエイト実提携を勝手に示唆しない。

## 6. 新しいチャットや別のAIに渡す引継ぎ文

~~~text
「SORA｜旅先で待ち合わせ」の動画制作とTikTok・Instagram紹介文を引き継いでください。サイトの着用画像を使い、日本各地の工芸アクセサリーを一人称デート風の短いAI動画で紹介しています。

最初にGitHubの引き継ぎ書を開いてください。
https://github.com/rozawa619/japanese-craft-jewelry/blob/main/docs/video/NEW_CHAT_HANDOFF.md

そこから最新mainのAGENTS.md、動画SDD、Flow共通テンプレート、制作台帳、TikTok公開台帳、京都編候補表を確認してください。currentEpisodeId・nextActionで再開地点を、episodePath・currentPromptVersionで各話の現行指示文を確認してください。まず、現在の回・要修正の回・投稿照合の状況・次回候補の有無を短く教えてください。

「次の動画作ろう」と言ったら、catalog.json・editorial-images.jsonと制作台帳・公開台帳・候補表で、商品ID、女性画像ID、画像パスを照合してください。過去に差し替えた画像も照合し、未使用商品を1件選びます。原本の縦9:16相当の中央を見て、人物が寄っていれば人物側に移した画角も確認してください。着用原本をそのままチャットに表示し、商品ページ・元画像の直接URL・コピペ用のFlow版とGemini版の指示文を別々に両方出してください。クレジット状況に応じて私がどちらかで生成します。生成ツールを事前に聞かないでください。

Flowは縦9:16で、選べる場合は10秒。一人称デート視点の固定構図と、短い自然な日本語を一言。実際の縦開始プレビューで両目・口元・装身具全体が余白付きで収まればFrames、見切れやプレビュー未確認なら同じ原本1枚をIngredientsに使ってください。0秒から必要な余白を取り、手元が主役なら着用側の指先まで収めます。顔・髪・服と装身具の形・位置・見える数を保ち、柔らかな光と自然な微笑みで可愛らしく上品に見せてください。肌のキメを保ち、頬・口元・あごにほくろや単独の濃い点が出ないようにします。音声は自然な日本語の短いセリフ1回。近接マイク収録風のクリアな声とし、エコー・反響・残響・二重音声・環境音を禁止してください。室内設定は映像のみで、音響には反映しません。字幕とBGMは後編集です。Geminiは新規チャットに原本1枚のみ添付し、縦9:16・新規の独立した10秒動画1本（選択可能な場合）、延長・連結なしを指定してください。両版の同じセリフは自然な速度で5秒以内に一度だけ、残りは無言とします。

生成後は0秒・0.5秒・1秒、発話中、後半を原本と見比べて、見切れ・肌・装身具と、音声の反響・発音・追加セリフ・口の動きを確認してください。見切れ、ほくろや濃い点、装身具の形・位置・数の変化、声の反響があれば要修正として記録します。「TikTok紹介文作って」には、添付動画を該当話に照合し、セリフか場面から始まる日英の本文、地域・商品、質問、AI生成注記、5個前後のタグをコピペ用にまとめてください。TikTok・Instagram共通で海外への発見と購入関心を優先し、#SORA旅先で待ち合わせ、日本語の地域または工芸タグ1個、英語タグ3個（英語地域名、#JapaneseJewelry、該当工芸・品目）を基本とします。英語本文だけで海外対応済みとせず、タグ構成を出力前に確認してください。

「インスタ紹介文作って」と言われたら、添付動画の装いと商品を該当episodeに照合し、英語「Meet me in …」と日本語「…で待ち合わせ。」、AI生成の注記、タグ5個を1つのコピー用ブロックにまとめます。紹介文は該当episodeの「Instagramリール紹介文」節に、下書きの管理は制作台帳のinstagramCaptionに残します。Instagram投稿の確認には、実投稿URLと動画・商品の照合が必要です。

作業結果はGitHubの該当話と制作台帳に保存してください。添付が現在回と異なる場合も実際の該当話を更新し、現在回とnextActionを不用意に巻き戻さないでください。音声を聴取できない場合は音声内容・反響・発音・口パクを未確認とし、予定セリフを実際の文字起こしと混同しないでください。実ファイルを開けない場合は映像・音声を未確認とし、実投稿URLと商品・動画を照合できた場合にのみ公開確認済みとしてください。
~~~

## 7. 引継ぎの完成判定

- このファイル、SDD、Flow共通テンプレート、制作台帳、TikTok公開台帳をGitHubの最新 `main` から読めること
- 既存のサイト原本画像・商品情報・過去キャプション・Flow指示文がつながっていること
- 確定事項と未確認事項を混同していないこと
- サイト原本の9:16の収まりを提案前に確認し、生成後の見切れ・肌・音声反響の採用基準を適用できること

過去の添付動画が新しいチャットから開けない場合は、必要な動画を再添付して検品する。制作記録をもとに、確認済みの範囲と未確認事項を引き継ぐ。

## 8. Flow・Gemini並列運用（2026-12-07）

生成ツールの事前指定は不要。「次の動画を作ろう」では同じ商品・女性原本・セリフ・演出で、Flow版とGemini版の英語指示文を独立したコピペ用ブロックで毎回両方提示する。クレジット状況に応じてユーザーが選ぶ。両方とも縦9:16、選択可能なら10秒、固定カメラ、自然な日本語の一言を5秒以内に一度だけ、その後は無言。Flowは開始プレビューに応じたIngredients/Frames、Geminiは新規チャットで原本1枚のみ、新規の独立した1クリップ（延長・連結なし）。両方の指示文を該当episodeに保存し、生成ツール・モデル・設定は確認できた場合のみ記録する。未申告でも検品・紹介文作成を進め、ツールは未確認とする。

## 商品詳細のAI着用動画リンク（2026-12-07）

公開照合台帳の `knownPostLinks`（TikTok）と `instagramPostLinks`（Instagram）を商品詳細がビルド時に参照する。新規投稿は実際に個別投稿を確認してから、url、availability（listed_on_public_profile）、productId、imageAssetId、siteImagePath、observedOn、source、evidence を記録する。TikTokは旧/現行の登録プロフィールの個別動画URLのみ、Instagramは確認済みの公式運用アカウントの個別リールURL（https://www.instagram.com/reel/短縮コード/）のみ。商品・画像が一致しない場合、下書き、非公開、削除、未確認の投稿は表示しない（削除等が判明したらavailabilityを更新する）。画像と動画の対応は修正前の画像を台帳で追跡できる場合も許可する。紹介文を作成しただけでは投稿済みと扱わない。Instagramの確認済みURLは制作台帳のinstagramCaptionにも記録する。既存のTikTok14件は11月の照合記録であり、12月7日時点の再生可否は未再確認。


## ファン獲得を意識した原本忠実な演出（2026-12-09 ユーザー指示）

- 商品紹介だけでなく、視聴者が「また会いたい」「次の動画も見たい」と感じる一人称デートを目指す。ファン獲得の効果は未検証で、実績として扱わない。
- 成人女性の顔立ち、年齢感、髪型、服装、装身具を原本の範囲内に厳密に保つ。別人化、若返り、顔の造形変更、過剰な美肌加工を行わない。柔らかく明るい原本の光・色調、透明感のある自然な肌のキメ、優しい目元、自然な瞬き、親しみのある微笑み、恋人を見るような視線で魅力を引き出す。アクセサリーの意匠・色・光沢・相対サイズは最優先で維持する。
- 各話のセリフは、商品、場面、女性の雰囲気に合わせ、視聴者に直接話しかける、温かい・可愛らしい・少し親密な一言を選ぶ。過去の制作記録と照合し、同一表現や同じ趣旨の連発を避ける。商品説明の棒読み、過剰な甘さ、演技調を避け、自然な速度で5秒以内に一度だけ話し、その後は無言で微笑む。
- 日本語のセリフは通常の漢字・ひらがな・必要なカタカナ混じりの自然な表記を原則とする。読み間違いが起きた語に限ってひらがな表記または自然な言い換えを試す。表記によるイントネーション改善は未検証。セリフごとに自然な日本語の高低アクセント、会話のリズム、語尾の抑揚を指定し、可愛らしく上品な自然な成人女性の声とする。英訳や別表記を併記せず、実際の発話文字列を1回だけ置く。近接マイク風・無残響・環境音なしを維持する。
- 検品では商品意匠・色調の厳密一致に加え、原本の顔立ち・肌・表情、視線、発話の自然さ・魅力を確認する。音声未聴取なら未確認。Flowを優先候補とするが、Gemini版も毎回用意し、同じセリフと視覚条件を適用する。
