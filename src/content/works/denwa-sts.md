---
order: 50
name: denwa-sts
year: "2026"
yearLabel: 2026年
kind: 電話アプリ
summary: Asterisk ARI 経由で着信音声を扱い、Gemma 4 E4B で応答を生成して読み上げる音声 STS 電話アプリです。
links:
  - label: GitHub repository
    href: https://github.com/shumizu418128/denwa-sts
    primary: true
  - label: 発表資料（COEFL Go-JP #5）
    href: https://www.docswell.com/s/shumizu418128/Z8NJDW-2026-12-15-193739
  - label: Presentation slides (COEFL Go-JP #5 English)
    href: https://www.docswell.com/s/shumizu418128/53J2DJ-2026-12-15-194010
---

## 概要

出向先で PBX（電話サーバー）の設計を担当することになり、専門用語や処理の流れを体で覚えるために制作しました。東京広域電話網のコミュニティに参加し、自宅環境に Asterisk と連携する電話サーバーを立てています。

電話をかけると、ずんだもんが応答します。応答の中身は Gemma 4 E4B（`llama-server` の `/v1/chat/completions` に音声を渡してテキストを得る）です。

## 仕組み

Go で書いた `denwa-sts` が Asterisk ARI の WebSocket で着信イベントを受け取り、通話ごとにセッションを起動します。ExternalMedia とブリッジで RTP 音声を受信し、VAD で発話区間を切り出して STS 応答へ渡します。

返答テキストは断片ごとに読み上げを始め、文字生成・音声合成・RTP 送出を channel でつなぎ、最初の一文ができたらすぐ音声化して待ち時間を短くしています。日本語は VOICEVOX（ずんだもん）、英語は Piper で合成し、文字種に応じて切り替えます。

## 発表

[COEFL Go-JP #5](https://gophers-ex.connpass.com/event/412782/) で「新卒4ヶ月、出向。Goで電話を作ることになりました」と題して、出向と PBX 学習の経緯、このアプリのデモ、goroutine と channel を使った並行処理の話をしました。英語版スライドも公開しています。

[golang.tokyo #45](https://golangtokyo.connpass.com/event/405552/) では同じ COEFL 登壇の予告として触れています。