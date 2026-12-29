---
order: 50
name: denwa-sts
year: "2026"
yearLabel: 2026年
kind: 電話アプリ
summary: 電話をかけると、ずんだもんが応答する音声対話（STS）アプリです。Asterisk ARI を通じて相手の声を受け取り、Gemma 4 E4B が生成した返事を読み上げます。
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

出向先で PBX（電話サーバー）の設計を担当することになりました。専門用語や処理の流れを体で覚えたくて作ったのが、このアプリです。東京広域電話網のコミュニティに参加し、自宅に Asterisk と連携する電話サーバーを立てています。

電話をかけると、ずんだもんが応答します。`llama-server` の `/v1/chat/completions` に通話の音声を渡すと、Gemma 4 E4B が返事をテキストで生成します。

## 仕組み

Go で書いた `denwa-sts` は Asterisk ARI の WebSocket で着信の通知を受け取り、通話ごとにセッションを開始します。ExternalMedia とブリッジを使って RTP で音声を受け取り、VAD で相手が話している部分だけを切り出して Gemma 4 E4B に渡します。

通話中の待ち時間を短くするため、最初の一文ができたらすぐに読み上げを始めます。テキストの生成、音声合成、RTP での音声の送信を Go の channel でつなぎ、返事を少しずつ読み上げる仕組みです。文字の種類に応じて、日本語には VOICEVOX（ずんだもん）、英語には Piper を使います。

## 発表

[COEFL Go-JP #5](https://gophers-ex.connpass.com/event/412782/) で「新卒4ヶ月、出向。Goで電話を作ることになりました」と題して登壇しました。出向を機に PBX を学び始めた経緯を話し、アプリのデモを交えて goroutine と channel を使った並行処理を紹介しました。英語版のスライドも公開しています。

[golang.tokyo #45](https://golangtokyo.connpass.com/event/405552/) でも、COEFL Go-JP #5 での発表を予告した際にこのアプリを紹介しました。
