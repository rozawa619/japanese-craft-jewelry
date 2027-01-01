# SORA 東京編 第6話｜SIRI SIRI ARABESQUE 銀糸のHOOP SV mini ピアス

2026-11-26（JST）。明るい笑顔と、髪に重なる透かしの輪が見やすい原本を選定。元の顔立ち・髪型・服を保ち、やわらかな目線で可愛らしさを出す。添付動画でフープの見切れを確認。制作状況は `revision_needed`。TikTokとInstagramの紹介文は下書き済み。公開は未確認。

- エピソードIDは `tokyo-sirisiri-silver-thread-hoop-mini`。商品IDは `sirisiri-silver-thread-hoop-mini`。
- 女性画像IDは `ai-styling-jp-sirisiri-silver-thread-hoop-mini-v23`。元画像は `public/images/styling-jp-sirisiri-silver-thread-hoop-mini-v23.webp`（1536×1024）。
- 公開商品ページの着用画像を確認。配信WebPは確認時のmain `3c6cb62ae8131f9ee1ff07294ca853f61efa4e7c` とバイト一致。Git blobは `8ac81754c8ba6cc337832ee0e9007d42e30bd06c`。
- 制作台帳、11月24日確認のTikTok公開台帳、京都編の候補、過去の制作記録で商品ID・女性画像ID・画像パスの重複なし。記録にある女性元画像も目視で照合した。
- 原本はロングのウェーブヘアにチャコール色のノースリーブ。画面右の耳に、フックから下がる淡い金色に見える透かし模様のフープが一つ写る。

[商品ページ](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/sirisiri-silver-thread-hoop-mini/) · [公開サイトの元画像](https://rozawa619.github.io/japanese-craft-jewelry/images/styling-jp-sirisiri-silver-thread-hoop-mini-v23.webp) · [GitHubの元画像](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/3c6cb62ae8131f9ee1ff07294ca853f61efa4e7c/public/images/styling-jp-sirisiri-silver-thread-hoop-mini-v23.webp)

## 開始構図の事前確認

原本1536×1024の中央576×1024（左端x=480）では、両目と口元は入るが画面右のフープの外周が見切れる。左端x=590に右へ寄せた範囲では、両目・口元・フックと輪全体が余白付きで入る。実際のFlowの開始プレビューは未確認。頬・口元まわり・あごに目立つほくろや単独の濃い点は見当たらない。

## Flow指示文 v1

**縦9:16、選べる場合は10秒。** 下記は **Ingredients** にサイト原本を1枚指定する設定。実際の縦の開始プレビューで枠を右へ寄せ、両目・口元・フックから輪の下まで余白付きで収まれば **Frames** を選び、冒頭の `as the sole visual reference` を `as the first frame` に置く。 [動画SDD](../spec.md#冒頭の見切れを防ぐ手順)

```text
Use the supplied site image as the sole visual reference. Vertical 9:16, 10 seconds if supported. One continuous, locked-off, eye-level boyfriend-POV shot during a quiet date in Tokyo.

At 0.0 seconds, both eyes, her whole mouth and the complete hoop at screen right are already in frame. Give the hook, openwork rim and bottom of the hoop clear margins. Keep her face and hoop together in the portrait composition, with her original head angle and the far ear covered by hair.

Preserve her exact facial features and face shape, long wavy brown hair and charcoal sleeveless top. Keep the original hoop's size, metallic tone, openwork pattern and position. Soft, even daylight brings out her bright eyes and natural smile. Keep natural skin texture and her cheeks, mouth area and chin free of visible moles and isolated dark spots.

Her head and shoulders stay steady and her hands stay out of frame. She holds gentle eye contact, speaks once and returns to her warm smile. Quiet room tone.

The woman says in natural, conversational Japanese:
ねえ、きょうのぴあす、きづいた？

Avoid: head turns, mirrored framing, extra jewelry, captions, logos and music.
```

## 生成後の確認

- 0秒・0.5秒・1秒で両目・口元と画面右のフープ全体が余白付きで収まるか確認する。
- 後半も片側にフープが一つ見えるか、元の輪と透かし模様を保っているか、頬・口元まわり・あごにほくろや単独の濃い点が見えないか原本と比較する。
- 見切れ、肌の黒点、位置や個数の変化があれば `revision_needed`。日本語の発音と口の動きも確認する。

## 添付動画の確認（2026-11-26 JST）

- 512×910、30fps、10秒。0秒・0.5秒・1秒の確認フレームでは、目元と口元は画面内にある。フープの透かし模様の外周は画面右端で見切れており、2秒・3.5秒・5秒・7秒・9.5秒のサンプルにも見切れがある。
- 後半に確認した頬・口元まわり・あごに目立つほくろや単独の濃い点は見当たらない。フープの見切れにより制作状態は `revision_needed`。
- TikTok紹介文用に確認した1.5秒・3秒・8秒・約9.97秒でもフープの外周の見切れが続く。
- 冒頭フレームは原本の中央576×1024（左端x=480）に近い。原本の左端x=590の縦枠では、両目・口元とフープ全体に余白がある。使われたFlowのモードとモデルは未確認。
- 自動文字起こしでは「ねえ、今日のピアス、気づいた？」に続く短い問いかけも検出。発音、口の動きとの同期、全編の最終確認、SNS公開は未確認。
- 再生成は同じ原本を使用。右寄せの縦開始プレビューで目元・口元とフックから輪全体まで余白付きで収まる場合はFramesを使う。見切れが残る場合はIngredientsで画角を広げ、冒頭と後半サンプルを再確認する。

## Instagramリール紹介文

2026-11-26（JST）作成。下書き。

```text
Meet me in Tokyo ✨
A lace-like hoop glints against her dark hair. Inspired by SIRI SIRI’s ARABESQUE HOOP SV mini earrings, made with gold-toned silver thread.

東京で待ち合わせ。
耳元で、レースのような透かしの輪がきらり。
金色に仕上げた銀糸を使った、SIRI SIRIのピアス「ARABESQUE HOOP SV mini」がモチーフです。

AIで描いた旅のワンシーン｜AI-generated video

#SORA旅先で待ち合わせ #東京 #フープピアス #Tokyo #JapaneseJewelry
```

## TikTok紹介文

2026-11-26（JST）に日本語・英語の下書きを作成。投稿は未確認。

```text
ねえ、今日のピアス、気づいた？✨

東京で待ち合わせ。
チャコールのトップスに、レースのような透かしのフープ。
京都で作られた銀糸を、籐工芸職人の技で編んだピアスです。

SIRI SIRI ARABESQUE 銀糸のHOOP SV mini ピアス

あなたなら、どんな服に合わせたい？

Meet me in Tokyo. SIRI SIRI’s ARABESQUE hoops are woven from Kyoto-made silver thread into a lace-like pattern.

※映像はAIで制作した着用イメージです。
AI-generated styling video.

#SORA旅先で待ち合わせ #東京 #銀糸 #フープピアス #JapaneseJewelry
```


## 2027-01-01 東京重点・原本v66修正版 v2（条件付き）

2027-01-01 JST; pre-write main 72e6f0a9a919e08fd2b850889ceb5b9cab7baf1f. User now prioritizes travel-heavy TOP10 without automatic regional expansion. Handoff, spec v1.18, Flow v2.9, canonical product/SNS/production/blocked registry reviewed. Compared six existing TOP4 portraits, including Tokyo Nakajima, SIRI SIRI, Nisshin, Hatakeyama, Chiba Sghr, Osaka Fujimura; SIRI SIRI, Hatakeyama and Fujimura have newer canonical source versions than their old episode records. Selected Tokyo rank 1 existing episode 6, no duplicate new product/episode. Existing source v23 and old artifact/caption history retained; canonical replacement candidate v66 (1536×1024), blob 48e1a0602ffa1fdb6bde48f8a2471c899048f53b; unblocked. Actual source reviewed: long brown wavy hair, charcoal sleeveless top, beige plain wall, bright smile; visible hoop at image right approximately x975–1075 y455–560. Center x480–1056 clips hoop outer edge; estimated right-shift crop x550–1126 keeps crown, eyes, mouth and full hoop with ~50px right margin. Actual preview unverified; Ingredients preferred, Frames only after actual preview passes. Plain original background retained; no invented travel setting. Official https://sirisiri.jp/products/arabesque-earrings-hoop-sv-mini confirms AR306, JPY29700 incl tax, 50×43mm, 3g/pair, gold-colored pure silver and rayon thread from Kyoto, hoop 14KGF, catch 10KYG and silicone; made in Japan, precise assembly location not asserted. Exact official photos visually reviewed https://sirisiri.jp/cdn/shop/products/ARABESQUE-Earrings-HOOP-SV-mini-earrings.jpg?v=1645679518 and https://sirisiri.jp/cdn/shop/products/1_0e289c17-fa05-45b8-af9d-888b74ace998.jpg?v=1768233135 plus same AR306 retailer wearing photo https://cdn.hapunaandco-store.jp/uploads/product/product_AR306_silver_202207151657888363155.jpg and detail https://cdn.hapunaandco-store.jp/uploads/product/product_AR306_silver_202207071657181419107.jpg. General circular open-center lace outline and warm metallic tone broadly consistent; v66 lower loops appear denser and more layered than official open scallops; exact loop count/attachment and relative dimensions not confirmed. Inspect actual preview against these photos; if material difference persists, hold and request source correction instead of paid generation. No full fidelity or publication approval. Official international guidance https://sirisiri.jp/pages/international-shipping names Tenso.com; exact item eligibility/destination/fees not confirmed. Prior affiliate TSV skipped due to rate limit, no verified commission or issued affiliate link. Ordinary editorial no inventory tracking. Previous dialogue deliberately reused for same-episode repair (not a new episode). No actual video, preview or audio checked this turn. No currentEpisodeId rollback.

新原本: https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/main/public/images/styling-jp-sirisiri-silver-thread-hoop-mini-v66.webp
商品: https://soracraftjewelry.com/ja/objects/sirisiri-silver-thread-hoop-mini/
セリフ: ねえ、今日のピアス、気づいた？ / Hey, did you notice my earrings today?
0–1s eye contact; 1–4s one question; 4–6s silently listen; 6–10s warm smile, blinking and breathing.

### Flow v2
~~~text
Animate the attached unchanged SORA v66 reference image into one continuous vertical 9:16 boyfriend-POV video, 10 seconds if supported. Fixed eye-level camera. From frame zero, frame slightly to the right so the crown, both eyes, mouth, visible ear and entire hoop have comfortable margins. Preserve her original long wavy brown hair, charcoal sleeveless top, facial features, natural skin and original beige setting and lighting. Keep the single visible champagne-toned silver-thread hoop exactly as shown, including its open center, delicate scalloped lace pattern, size and attachment. Keep the same head angle and hair away from the visible hoop. No mirrored composition. She makes warm eye contact and says exactly once in natural Japanese within five seconds:
「ねえ、今日のピアス、気づいた？」
Then she waits for your reply, smiles more brightly, blinks and breathes naturally until the final frame. Clean dry native Japanese voice and accurate lip sync. No repeated question or additional words, extra jewelry, new skin marks, camera movement, background replacement, music, ambient sound, captions, cuts, freeze or loops.
~~~

### Gemini v2
~~~text
Create one standalone vertical 9:16 fixed-camera boyfriend-POV clip from the attached unchanged SORA v66 image, 10 seconds if supported. Keep her whole head, face, visible ear and complete hoop in frame with room at the right edge. Retain the original woman, wavy hair, charcoal top, beige background and lighting from frame zero. Preserve the exact single visible openwork silver-thread hoop, scalloped pattern, size and placement. She smiles at you and says once in native Japanese:
「ねえ、今日のピアス、気づいた？」
Then she listens silently, smiles affectionately, blinks and breathes through the final frame. Clear dry voice and synchronized lips. No repeated question, extra jewelry, new skin marks, mirroring, head turn, zoom, background changes, captions, music, freeze or extension.
~~~

### 検品・生成条件
実物と編み目の密度・形状を再確認し、重大な差があれば生成保留。開始0秒で全頭頂・顔・耳・フープ全体を確認し、右端余白を確保。0.5/1/発話中/発話後/7–8/終端も見切れ・背景・追加ピアス・黒点・音声の二重発話をチェック。旧動画のrevision_neededは維持。実生成後に原本IDと動画対応を記録。

### 日英SNS更新下書き（動画検品後確定）
TikTok: ねえ、今日のピアス、気づいた？🤍 東京で待ち合わせ。SIRI SIRIのARABESQUE Earrings HOOP SV mini。京都の銀糸を籐工芸職人が編み、耳元にレースのような透かしを描きます。どんな服に合わせたい？ soracraftjewelry.comで「HOOP SV mini」を検索。
Meet me in Tokyo. SIRI SIRI's ARABESQUE hoops turn Kyoto-made silver thread into delicate lace-like jewelry. How would you style them? Find “HOOP SV mini” at soracraftjewelry.com.

Instagram: Meet me in Tokyo. 🤍 SIRI SIRI's ARABESQUE hoops turn Kyoto-made silver thread into delicate lace-like jewelry. How would you style them? Find “HOOP SV mini” via our profile link.
東京で待ち合わせ。SIRI SIRIのARABESQUE Earrings HOOP SV mini。京都製の銀糸を籐工芸職人が編んだ、レースのようなピアス。どんな服に合わせたい？ プロフィールのリンクから「HOOP SV mini」で検索。

Both captions append:
AIで描いた旅のワンシーン｜AI-generated video

これからも、日本の美しい風景と工芸の魅力を届けていきます。
あなたの応援が、新しい物語を紡ぐ力になります。
ギフトでの応援も大歓迎です🤍

Your support helps us create new stories and share the beauty of Japan. 🤍

#SORA旅先で待ち合わせ #銀糸 #Tokyo #JapaneseJewelry #HoopEarrings
検索語はタイトル由来、公開検索UI未確認。下書きのみ。
