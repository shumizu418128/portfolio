---
order: 60
name: ビト森杯運営BOT
year: "2021"
yearLabel: 2021年から
kind: Discord BOT
image: /media/bitomori.jpg
imageAlt: 第3回ビト森杯 supported by Japan Loopstation Community の配信サムネイル
showFullImage: true
summary: ビト森杯への参加申し込みや問い合わせを受け付ける Discord BOT です。設定画面の画像から、ノイズキャンセリングがオフかどうかも確認します。
links:
  - label: GitHub repository
    href: https://github.com/shumizu418128/beatbox_forest_image
---

イベント「ビト森杯」の運営用に、make some noise! とは別の BOT を作りました。

参加申し込みや問い合わせの受付など、運営に必要な事務手続きを担います。

ノイズキャンセリングがオフになっているかどうかは、設定画面の画像から判定します。当時はまだ ChatGPT がなかったので、OpenCV と Tesseract OCR を使って画像を解析するプログラムを書きました。

次回の開催のめどが立たないため、現在は開発を止めています。
