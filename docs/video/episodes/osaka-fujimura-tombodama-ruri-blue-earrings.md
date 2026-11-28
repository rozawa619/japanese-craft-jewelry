# SORA 大阪編 第1話｜藤村トンボ玉工房 トンボ玉ピアス ルリ色

2026-11-28（JST）。大阪・天王寺の藤村トンボ玉工房。着用原本では、淡いラベンダー色のトップスと低い位置にまとめた髪に、画面右の耳元の小さなルリ色のとんぼ玉が一つ見える。制作状況は `prompt_ready`。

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
