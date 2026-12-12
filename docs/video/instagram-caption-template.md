# Instagramリール紹介文テンプレート

「SORA｜旅先で待ち合わせ」のリール用。日本の旅先と、映像に登場する工芸アクセサリーを英語・日本語で紹介する。

## 作り方

1. 添付動画やユーザーの指定に対応するepisodeを選ぶ。指定がないときは[制作状況](production-status.json)の `currentEpisodeId` を確認する。
2. 動画から見える特徴を一つ選ぶ。地名はepisode、商品名・工房・技法は `productIds` が指すサイト掲載情報を使う。商品が着想元の場合は「〜をモチーフに」「inspired by」と書く。未確認の名称や素材は、映像から確認できた色・形・装いの描写に置き換える。
3. 英語の短い誘いと映像・アクセサリーの紹介に続けて、日本語の「［地名］で待ち合わせ。」と見どころを書く。場所や品名が判明しているときは文中で自然に伝える。
4. AI注記とハッシュタグを最後に置く。タグは約5個を維持し、海外への発見・工芸ジュエリー購入関心を優先する。共通の `#SORA旅先で待ち合わせ` 1個、日本語の地域または工芸タグ1個、英語タグ3個（地域、日本のジュエリー、該当工芸・品目）を基本とする。英語タグの例は `#JapaneseJewelry`、`#JapanTravel`、`#Kyoto`、`#JapaneseCraft`、`#UrushiJewelry`。商品と映像に合うものを選び、根拠のない Handmade 等の主張や無関係タグは避ける。
5. 公式サイト掲載商品はAI注記の前に日英で商品詳細へのCTAを添える。Instagramは登録済みプロフィールリンクから、商品名・工房名による検索に誘導する。TikTokは専用Webサイト欄がまだないため、プロフィール記載の `soracraftjewelry.com` をブラウザで開き「動画で見た商品を探す」から検索する案内に分ける。TikTokでクリック可能なリンクがあると誤記しない。媒体・設定は [SNS運用記録](../sns-referral-2026-12-11.md) を参照し、変更時は再確認する。
6. 検索語は公開商品正本に基づく短い固有名（工房名＋色名/品名等）を使い、可能ならローカルの日英SORA検索で該当商品IDに一致することを確認する。生成前に紹介文を先に準備した場合は下書きと明記し、実動画の映像・音声・商品照合後に確定する。

## コピー用の書式

下の［　］を置き換える。投稿用には完成した本文を1つのコードブロックで渡す。

```text
Meet me in [place in English]
[One line about the scene and the accessory in English.]
Discover the piece via the link in my bio. Search for [unique English search term].

［地名］で待ち合わせ。
［色、服、背景など、映像に映る見どころを一文。］
［工芸やアクセサリーの紹介を一文。］
プロフィールのリンクから「［商品を特定できる検索語］」で探してみてね。

AIで描いた旅のワンシーン｜AI-generated video

#SORA旅先で待ち合わせ ［日本語の地域または工芸タグ］ ［英語の地域タグ］ #JapaneseJewelry ［英語の工芸・品目タグ］
```

## 保存と確認

- 対象の `episodePath` に `## Instagramリール紹介文` を設け、作成日とコピペ用の本文を置く。更新は同じ節に反映する。
- [制作状況](production-status.json)の対象episodeに `instagramCaption` を記録する。作成済みは `status` を `draft`、`postUrl` を `null` とする。投稿先のInstagramリールを確認できたら `status` を `published` にし、そのURLを `postUrl` に入れる。
- 動画の制作状態・TikTokの投稿情報は台帳の既存欄で管理する。
- 出力前に、対象動画の地名・アクセサリーと一致すること、日英の順序とAI注記、英語タグ3個を基本とするタグ構成、置換欄が埋まっていることを確認する。
- 生成前の下書きは制作・検品・公開を示さない。SNS投稿の最終実行はユーザーの指示と実際の公開状態の確認を前提にする。

## 保存済みの投稿例

- [鎌倉・銀の透かし彫りをイメージしたブレスレット](episodes/kanagawa-dahliacyan-rhodochrosite-bracelet.md#instagramリール紹介文)
- [鎌倉・陽雅堂のもみじブローチ](episodes/kanagawa-yogado-kamakura-bori-maple-brooch.md#instagramリール紹介文)
