# Google Flow プロンプト標準テンプレート — SORA v2.9（Flow・Gemini両対応／サイト掲載原本優先）

2026-12-14更新。[制作仕様 v1.18](spec.md)、[新チャット引継ぎ](NEW_CHAT_HANDOFF.md)と[Google公式調査](research/flow-veo-prompting-2026-11-21.md)を先に読む。

**重要**：以前の長文テンプレートで重複した手首が防げなかったため、開始画像を検査して**短い1シーン/1動作**の指示に変更。Google公式は画像→動画で「画像が示す人物/風景を再説明せず動きに集中」を推奨する。「No / Don't」の長い否定命令も排除。これらは再現性の改善を狙う運用仮説で、重複ゼロを保証するものではない。

## 0. 開始画像と縦構図を確認する（必須）

- [県別商品正本の入口](../../src/data/README.md) から現行公開商品の `product.id`・`publishStatus`・`editorialImage.assetId`/`path` を参照する。旧 `catalog.json`/`editorial-images.json` は生成用データ。
- 新作選定前に元画像の9:16相当の中央範囲を見て、両目・口元・装身具全体に余白があるか確認する。収まる未使用候補を優先する。人物が片側に寄る原本では、人物側に縦枠を寄せた場合も確認し、episodeに収まりを記録する。装身具の個数、装着側、見える腕と、頬・口元・あごのほくろや濃い点も見る。
- FramesはFlowの実際の開始プレビューで両目・口元・装身具が余白付きで収まる場合に使う。見切れがある場合や確認できない場合は、対応モデルのIngredientsに同じ元画像を1枚指定する。指示文の前に想定モードを書く。 [冒頭の見切れを防ぐ手順](spec.md#冒頭の見切れを防ぐ手順)
- **ユーザーの明示した編集依頼がない限り、サイト掲載の女性原本画像をそのまま使う。** 9:16派生開始画像を勝手に作らない。画像の加工を明示依頼された時だけ、元画像と同じ顔・服・商品を保持する別ファイルとして作り、目視照合する。元の公開画像は上書きしない。
- ブレスレット編では、**片腕に1個、反対側に複製を作らない、手を動かさない**指示を優先する。ユーザーから加工依頼がなければ静止画再生成を行わず、元画像の見え方から構図を検討する。

## A. 通常版（音声あり・10秒の自然な連続動作）

- 縦9:16、10秒を選べるモデルなら10秒。使用モードは上の手順で選ぶ。
- `[...]` を置換する。Framesなら `first frame`、Ingredientsなら `sole visual reference` を指定する。モデルに応じて尺を調整する。
- **画像内の商品と顔の同一性が優先**。

```text
Use the supplied site image as the [first frame / sole visual reference], vertical 9:16, 10 seconds if supported.
One continuous boyfriend-POV shot in [LOCATION], Japan.

From 0.0 seconds, she is already in position. Show both eyes, her whole mouth and all of [ACCESSORY] with clear margins. Lock the framing, subject scale, background layout and lighting from the first frame to the last.
Keep her original facial features, hair, clothing and [ACCESSORY] as shown.
Soft, even light preserves her natural skin tone and fine texture. Both cheeks, the skin around her mouth and her chin stay free of visible moles and isolated dark spots throughout.
[POSITIVE COMPOSITION: for a bracelet, a close portrait with the single bracelet-wearing wrist visible near her torso and her other arm outside the composition.]

Motion: she meets the viewer's gaze with a charming, natural smile. Subtle breathing and facial expressions continue throughout; keep the jewelry-wearing hand relaxed and stable.
Camera: locked-off, natural eye level.
Audio: one clean, dry, close-miked female voice, natural conversational volume. The room is visual only. No echo, reverb, doubled voice, delayed repeats, room ambience, background conversation or music.

The woman says exactly once in natural, conversational standard Japanese:
[ONE SHORT CHARMING JAPANESE SENTENCE IN NATURAL KANJI/KANA SPELLING]
Use an affectionate but understated conversational tone, native Japanese pitch accent and sentence-appropriate intonation. Finish naturally within five seconds. Her voice ends cleanly with no reverberation tail or extra words. Use accurate lip sync during the line. After speaking, she reacts silently as if listening to her partner, with a gradually evolving smile, natural blinking and gentle breathing through the final frame. Continuous real-time motion, no freeze frame or repeated frame sequence.

Avoid: heavy skin smoothing, duplicated jewelry, extra limbs, distorted hands, captions, logos, jump cuts.
```

**発話テスト**：Google Cloudのガイドでは `The woman says: 発話` 形式（引用符なし）を紹介。DeepMindでは引用符ありの例もある。字幕が混入する/発音が変なら引用符の有無を単独変数として試す。生成プロンプトに訳・ローマ字・Meaningの解説を入れず、辞書的な読みは episode の人間向け欄に記録。

**反響対策（全新作・再生成）**：北海道編第5話でユーザーから反響の申告があったため、通常版の音声条件を更新。実際の音声を聴取して判定し、聴取できない場合は未確認とする。音声の失敗が続く場合は無音版と後録りへ。既存の各話指示文は履歴として保持する。

## B. 無音版（発音・反響の失敗を切り分ける）

Google Flowの **project Settings → Return silent videos** をON（公式ヘルプで確認）。映像だけを生成し、CapCut等の編集ソフトで自然な日本語音声を合成する。**口パクの同期は別工程**であり、無音のモデルの口の動きを自動で直したとはみなさない。

```text
Use the supplied site image as the [first frame / sole visual reference], vertical 9:16.
One continuous boyfriend-POV shot in [LOCATION], Japan.
From 0.0 seconds, she is already in position. Show both eyes, her whole mouth and all of [ACCESSORY] with clear margins. Lock the framing, subject scale, background layout and lighting from the first frame to the last.
Keep her original facial features, hair, clothing and [ACCESSORY] as shown.
Soft, even light preserves her natural skin tone and fine texture. Both cheeks, the skin around her mouth and her chin stay free of visible moles and isolated dark spots throughout.
[POSITIVE COMPOSITION]
Motion: she meets the viewer's gaze with a small, warm smile. Her hands remain still.
Camera: locked-off, natural eye level.
A quiet, natural smiling reaction with gentle breathing, natural blinks and subtle facial changes through the final frame, designed for a later Japanese voice-over. Continuous real-time motion, no freeze frame or loop.
Avoid: heavy skin smoothing, duplicated jewelry, extra limbs, distorted hands, captions, logos, jump cuts.
```

## C. 失敗時の順番

発話後のフリーズや背景変化も `revision_needed`。後半の呼吸・瞬き・微表情と固定背景を短い指示で改善し、再生成の全編を検品する。

1. 元画像の見える範囲を確認し、上の手順で使用モードを決める
2. 公開商品ID・サイト女性画像IDをTikTok台帳と照合し、短い指示文で1クリップ生成する。画像・モード・モデル・尺を記録する
3. **0秒・0.5秒・1秒で両目・口元・装身具を確認する。** 顔が見える後半も元画像と照合する。冒頭の見切れ、ほくろや濃い点のいずれかがあれば `revision_needed` とし、縦の開始画角とモードを見直す
4. 商品が複製された場合は構図と動きを変更する
5. 発音だけ悪い場合は短い1行と話者形式をテスト。反響があれば音声条件だけを近接収録風・無残響に修正して `revision_needed` とする。改善しなければ無音版と後録りに切り替える
6. 結果を `production-status.json` とepisodeに記録する。動画保存先と投稿URLも記録する

## 投稿文（Flowとは別）

TikTokキャプションは「問いかけ → 地域・商品 → 視聴者への質問 → AI注記 → 少数ハッシュタグ」。商品の事実と現行URLはサイトの台帳から確認。字幕・BGMは編集段階で追加する。

## D. Gemini アプリ代替生成（2026-12-07）

FlowとGeminiはクレジット状況に応じて選べる並列の生成手段とする。ユーザーがGeminiで生成した青森第3話は20秒となり後半で髪型・服装が変化した。原因は未確定。通常の新規生成と動画延長を区別する。

[Google公式 Gemini 動画生成ヘルプ](https://support.google.com/gemini/answer/16126339?hl=ja)（2026-12-07確認）：通常3〜10秒、Ultraは最大15秒、同一チャットでの動画編集、最大10秒の延長、アスペクト比選択（参照素材と同じ比率が初期値となる場合あり）。

各動画は新規チャットで、サイト原本1枚のみ添付。動画作成と縦9:16を選択できる場合はUIでも選択し、以前の動画は添付しない。Flow固有のIngredients/Frames用語は使わない。5秒以内に自然な発話を一度だけ、残りは無言でも自然な反応を最後まで継続。設定・生成尺・出力数を確認し、実際に検品できた事項だけ記録する。対策の有効性は未検証。FlowとGeminiに全編の臨場感・背景固定の基準を共通適用する。

```text
Create ONE new standalone 10-second video from the attached still image only. Vertical 9:16, single continuous take, fixed eye-level camera, boyfriend POV in [LOCATION], Japan. This is a fresh video, not an edit or extension of an earlier video.

Use a centered, slightly wider portrait from the first frame, keeping her entire head, both eyes, whole mouth and [ACCESSORY] fully visible with comfortable margins throughout. Preserve the original woman's face, hairstyle, outfit, and the exact jewelry shape, pattern, size, position and visible count. Match the source exposure, white balance and jewelry colors. Clear luminous skin with natural fine texture and a charming, relaxed smile; preserve her facial identity. Her hands remain outside the frame.

She looks at the viewer and says exactly once in natural conversational Japanese:

[JAPANESE LINE]

Finish the single sentence naturally within the first five seconds, with native Japanese pitch accent, sentence-appropriate intonation, a warm understated conversational tone and accurate lip sync. Then she closes her lips and reacts silently as if listening to her partner; her smile evolves naturally, with subtle breathing, natural blinking and facial micro-expressions through the final frame. Keep the background layout, visible objects, lighting and subject scale fixed throughout. Continuous real-time motion, no freeze frame or repeated frame sequence. Clean, dry, close-miked voice only; no echo, reverb, other voices, ambient sound or music.

One scene, one woman, one take. No extension, concatenation, repetition, camera movement, additional jewelry, subtitles or logos.
```

## E. 毎回の両ツール向け指示文（2026-12-07 ユーザー指定）

生成ツールの事前指定は不要。「次の動画を作ろう」では同じ商品・女性原本・セリフ・演出で、Flow版とGemini版の英語指示文を独立したコピペ用ブロックで毎回両方提示する。クレジット状況に応じてユーザーが選ぶ。両方とも縦9:16、選択可能なら10秒、固定カメラ、自然な日本語の一言を5秒以内に一度だけ、その後は無言の自然な反応を最後まで続ける。Flowは開始プレビューに応じたIngredients/Frames、Geminiは新規チャットで原本1枚のみ、新規の独立した1クリップ（延長・連結なし）。両方の指示文を該当episodeに保存し、生成ツール・モデル・設定は確認できた場合のみ記録する。未申告でも検品・紹介文作成を進め、ツールは未確認とする。


## 商品意匠の厳密一致（2026-12-09 ユーザー指示）

- 商品の同一性を画角・表情・演出より優先する。サイト掲載着用原本の装身具の輪郭、色、模様の数・配置・向き・間隔、素材感、相対サイズ、着用位置・個数を維持する。「似た工芸品」「同じ系統の模様」は不合格。開始フレームから終了まで再描画による置換・単純化・創作を禁止する指示を個別プロンプトに入れる。
- 原本と生成動画の装身具部分を拡大して、0秒・0.5秒・1秒・発話中・後半・終了付近で比較する。意匠の明確な違いは1フレームでも revision_needed、採用・公開を推奨しない。解像度不足などで模様を判別できない場合は未確認とし、一致済みとしない。
- 商品の意匠を具体的に記述する際は元画像を唯一の視覚的正本とする。曖昧な形容で別モチーフを誘発しない。装身具の大きな動きは抑え、人物の自然な微細動作は全編で維持し、実際の開始プレビューが収まればFrames、未確認・見切れ時はIngredients。繰り返し変形する場合は原本を保持する非生成的な合成・配置などをユーザー承認の上で検討する。生成指示だけで厳密一致を保証しない。
- 実商品自体との忠実性はサイトのAI着用原本との一致とは別の確認事項。公式商品資料と照合していない場合は実物と完全一致したと断定しない。


## ファン獲得を意識した原本忠実な演出（2026-12-09 ユーザー指示）

- 商品紹介だけでなく、視聴者が「また会いたい」「次の動画も見たい」と感じる一人称デートを目指す。ファン獲得の効果は未検証で、実績として扱わない。
- 成人女性の顔立ち、年齢感、髪型、服装、装身具を原本の範囲内に厳密に保つ。別人化、若返り、顔の造形変更、過剰な美肌加工を行わない。柔らかく明るい原本の光・色調、透明感のある自然な肌のキメ、優しい目元、自然な瞬き、親しみのある微笑み、恋人を見るような視線で魅力を引き出す。アクセサリーの意匠・色・光沢・相対サイズは最優先で維持する。
- 各話のセリフは、商品、場面、女性の雰囲気に合わせ、視聴者に直接話しかける、温かい・可愛らしい・少し親密な一言を選ぶ。過去の制作記録と照合し、同一表現や同じ趣旨の連発を避ける。商品説明の棒読み、過剰な甘さ、演技調を避け、自然な速度で5秒以内に一度だけ話し、その後は無言の自然な反応を最後まで続ける。
- 日本語のセリフは通常の漢字・ひらがな・必要なカタカナ混じりの自然な表記を原則とする。読み間違いが起きた語に限ってひらがな表記または自然な言い換えを試す。表記によるイントネーション改善は未検証。セリフごとに自然な日本語の高低アクセント、会話のリズム、語尾の抑揚を指定し、可愛らしく上品な自然な成人女性の声とする。英訳や別表記を併記せず、実際の発話文字列を1回だけ置く。近接マイク風・無残響・環境音なしを維持する。
- 検品では商品意匠・色調の厳密一致に加え、原本の顔立ち・肌・表情、視線、発話の自然さ・魅力を確認する。音声未聴取なら未確認。Flowを優先候補とするが、Gemini版も毎回用意し、同じセリフと視覚条件を適用する。

## 10秒全編の臨場感と自然な連続動作（2026-12-14 ユーザー指示）

- 10秒を選べる場合は10秒すべてを一人称デートのリアルタイムの1テイクとして使う。短い発話は冒頭5秒以内に一度だけ。残りの無言の時間も自然な呼吸、瞬き、視線の微調整、笑顔や目元の微細な変化で、目の前の恋人の返事を待つような生きた反応を最後のフレームまで継続する。
- 演出の目安は0〜1秒：目が合う、1〜5秒：自然な会話、5〜8秒：返事を待つ表情、8〜10秒：自然な余韻。厳密な秒単位の振付ではなく、各話のセリフと人物に合わせて自然に変える。全編に大きな動きや絶え間ない瞬きを強制しない。
- カメラ、画角、人物の相対サイズ、背景の配置・可視範囲、照明を0秒から終了まで固定する。原本の背景物が途中で出現・消失・移動する、途中ズーム・切替、静止画の保持、同じフレーム列のループ、不自然なフリーズは不可。環境音・BGM・字幕・ロゴなしの既存仕様は維持する。
- 商品の厳密な意匠、色、光沢、形、サイズ、位置、個数、顔立ち、髪、衣装を最優先で維持する。手元の装身具は着用腕・指を安定させ、顔や自然な呼吸の微細な動きまで止めない。全身を静止させる指定を避け、長い否定指示ではなく短い肯定的な連続動作指示を使う。原本を勝手に加工・再生成しない。
- Flow/Gemini両方の新作・再生成に適用。実プレビューに余白がある場合のみFrames、その他はIngredients。10秒非対応のモデルは実際の尺を明記し、静止画や延長・連結で10秒に水増ししない。
- 検品は0秒、0.5秒、1秒、発話中、発話直後、7〜8秒、終了付近に加え、可能なら実動画全編の連続再生・隣接フレーム変化を確認。背景や画角の変化、長い静止に近い区間、ループ、不自然な動きが認められた場合は revision_needed。フレーム差は補助指標であり、圧縮ノイズや自然な静かな表情と真の静止を区別する。実際に検査できない項目は未確認。第9話の[修正例](episodes/fukuoka-iwaya-yame-hand-carved-pink-blue-urushi-ring-no10.md)を参照。改善効果は実生成で確認する。

## 2026-12-30 追補：背景の初期欠落防止（Flow・Gemini共通）

各プロンプトの構図指示に次の短い文を入れる。背景のあるサイト原本を優先し、9:16の開始プレビューに元の環境が見えていることを確認する。

> From the very first frame, retain the original visible setting, background objects and lighting, with enough surrounding space to recognize the scene. Keep that same background visible throughout; no subject-only cutout, plain replacement backdrop or background appearing later.

原本が無地の場合は背景を新造しない。過剰な寄り・ぼかしも避ける。0秒の原本照合を必須とし、背景欠落は revision_needed。実プレビューを見られない場合は明記する。
