# SORA 大阪編 第1話｜藤村トンボ玉工房 トンボ玉ピアス ルリ色

2026-11-28（JST）。大阪・天王寺の藤村トンボ玉工房。着用原本では、淡いラベンダー色のトップスと低い位置にまとめた髪に、画面右の耳元の小さなルリ色のとんぼ玉が一つ見える。添付の冒頭は顔とピアスが収まる。後半でガラス玉の縁の見え方が変わるため、制作状況は `revision_needed`。

- 商品IDは `fujimura-tombodama-ruri-blue-earrings`。女性画像IDは `ai-styling-jp-fujimura-tombodama-ruri-blue-earrings-v44`。元画像は `public/images/styling-jp-fujimura-tombodama-ruri-blue-earrings-v44.webp`（1536×1024）。
- 確認時のmain `a0520a99706809e42eae735f9406bad7e97025ae` と配信コミット `933685df021fb142d4f2b77c4dd60caf738155e2` で同一のWebP。Git blobは `31784e56efe5277834fb257cf6fa04da33d0d0d9`。 [公開記録](../../deployment-results.json)
- 制作台帳・TikTok公開台帳・京都編候補表で商品ID・女性画像ID・画像パスを照合。藤村の銀のブローチ、千葉のコルミオ、東京のPage Blueの着用原本とも比較し、重複は見つからなかった。現行のTikTokプロフィールの投稿一覧は未照合。

[商品ページ](https://rozawa619.github.io/japanese-craft-jewelry/ja/objects/fujimura-tombodama-ruri-blue-earrings/) · [公開サイトの元画像](https://rozawa619.github.io/japanese-craft-jewelry/images/styling-jp-fujimura-tombodama-ruri-blue-earrings-v44.webp) · [GitHubの元画像](https://raw.githubusercontent.com/rozawa619/japanese-craft-jewelry/a0520a99706809e42eae735f9406bad7e97025ae/public/images/styling-jp-fujimura-tombodama-ruri-blue-earrings-v44.webp)

## 開始構図の事前確認

原本の中央576×1024（左端x=480）ではピアスは映るが両目と口元は枠外。人物がいる画面左側へ移した縦枠（左端x=170）では、両目・口元・ピアス全体と、頭上と髪の左右の余白を確認した。0秒から顔と耳元を一緒に縦画面内に置く。Flowの実際の縦の開始プレビューは未確認。

## Flow指示文 v1

**Ingredients** にサイト原本1枚を指定。縦9:16、選べる場合は10秒。 [Flow共通テンプレート](../flow-template.md)

```text
Use the supplied site image as the sole visual reference. Vertical 9:16, 10 seconds if supported. One continuous, locked-off, eye-level boyfriend-POV shot during a quiet daytime date in Tennoji, Osaka.

From 0.0 seconds, use a centered head-and-shoulders portrait from above her full hairstyle to her upper chest. Frame both eyes, her whole mouth and the complete blue earring together. Leave clear background above her hair, beside her face at screen left and beyond her bun and earring at screen right. Hold this framing throughout.

Preserve her original adult face, dark hair swept into a low bun and pale lavender top. Keep the original gentle three-quarter angle, with one small round ruri-blue glass earring visible on the same ear at screen right. Preserve its color, size and position. Keep her head still and her jewelry visible.

Use soft, even daylight and a sweet, natural smile. Keep fine skin texture visible. Her cheeks, mouth area and chin stay clear of visible moles and isolated dark spots. She meets the viewer’s gaze and softly says this exact line once in natural Japanese:

きょうは、このあおにしてみたよ。

She settles into a soft closed-mouth smile. Quiet room tone. No captions, music or added jewelry.
```

## 生成後の確認

- 0秒・0.5秒・1秒で、両目・口元・画面右のピアス全体と、頭上と左右の余白を確認する。
- 発話中と後半も、ルリ色の小さな丸いガラスが同じ耳の位置に一つ見えること、髪が重ならないこと、顔立ち・衣装・肌のキメとほくろや濃い点の有無を原本と照合する。
- 発音・追加のセリフ・口の動きを確認し、検品結果と公開照合の状態を制作台帳に記録する。

## 添付動画の画角確認

2026-11-30（JST）。10秒の添付（512×910、30fps）を着用原本 `styling-jp-fujimura-tombodama-ruri-blue-earrings-v44.webp` と照合した。低い位置のまとめ髪、淡いラベンダーのトップス、画面右側の耳の小さな瑠璃色のとんぼ玉が一致する。

- 0・0.5・1秒で両目・口元・ピアス全体が画面内に入り、頭上と左右に余白がある。
- 2・3.5・5・7・9.5秒でも、同じ耳に丸い瑠璃色のピアスが一つ見える。確認した範囲の頬・口周り・あごに目立つほくろや濃い点は見当たらなかった。
- 通し再生、発話・発音・追加の台詞・リップシンク、実際のFlow設定と投稿照合は未確認。
- 拡大で見比べると、3.5秒と9.88秒でガラス玉の周りに原本と冒頭より太い白っぽい縁が見える。玉の位置と見える数は同じ。原本のルリ色の丸玉と縁・金具の見え方を全編で保つよう要修正。

## Instagramリール紹介文

2026-11-30（JST）。投稿用下書き。

```text
Meet me in Tennoji, Osaka 💙
Today I paired a soft lavender top with a tiny bead of deep-blue glass.
Inspired by Fujimura Tombodama Workshop’s ruri-blue earrings.

大阪・天王寺で待ち合わせ。
淡いラベンダーの服に、瑠璃色のとんぼ玉をひと粒。
藤村トンボ玉工房の「トンボ玉 ピアス（ルリ色）」をモチーフにしました。

AIで描いた旅のワンシーン｜AI-generated video

#SORA旅先で待ち合わせ #大阪 #とんぼ玉 #Osaka #JapaneseJewelry
```

## TikTok紹介文

2026-11-30（JST）下書き。ラベンダー色のトップスと耳元のルリ色を手がかりに作成。実際のセリフと投稿URLは未確認。

```text
ねえ、耳元の青に気づいた？ 💙

大阪・天王寺で待ち合わせ。
淡いラベンダーの服に、小さなルリ色のガラスをひと粒。

藤村トンボ玉工房｜トンボ玉ピアス ルリ色
あなたなら、ラベンダーと白、どっちの服に合わせる？

Meet me in Tennoji, Osaka. A tiny bead of deep blue glass adds a touch of color to this lavender look, inspired by Fujimura Tombodama Workshop’s ruri-blue earrings.
Would you pair it with lavender or white?

※映像はAIで制作した着用イメージです。
AI-generated styling video.

#SORA旅先で待ち合わせ #大阪 #天王寺 #とんぼ玉 #JapaneseJewelry
```
