---
layout: product
title: "MOONDROP FreeDSP Mini 製品レビュー"
target_name: "MOONDROP FreeDSP Mini"
company_id: moondrop
lang: ja
ref: moondrop-freedsp-mini
date: 2026-09-26
rating: [3.4, 0.6, 0.6, 1.0, 0.5, 0.7]
price: 6750
summary: "EQを本体保存でき、Web/Android調整とCTIAマイクに対応する小型USB-C DAC/アンプ。メーカー測定値は良好ですが負荷条件に注意が必要で、安価な候補との全性能の同等性は未確認です。保証条件は購入先で異なります。"
tags: [DAC, Amplifier, USB-C, Portable, DSP]
permalink: /products/ja/moondrop-freedsp-mini/
---

## 概要

FreeDSP Miniは、Cirrus Logic製CS43198を使用したコンパクトなUSB-C DAC/ヘッドホンアンプで、3.5mm4極のCTIAヘッドセット端子を備えています。MOONDROPの第2世代DSPプラットフォームにより、Android/Webからの設定、EQの本体保存、元の周波数特性と目標特性に基づく自動調整、設定の共有が可能です。日本の公式販売店の通常価格は税込6,750円です[2]。

## 科学的有効性

$$ \Large \text{0.6} $$

MOONDROP公表値は、ダイナミックレンジ127dB、THD+N 0.00017%です。メーカーの研究開発拠点でAPx555を使用し、1kHz・A特性、無負荷・フルスケールで測定した値で、公称出力振幅は2Vrmsです。メーカー測定画像では、左右チャンネルのダイナミックレンジが127.772/127.794dB、2.026/2.023Vrms時のTHD+Nが0.000177/0.000170%です[1][2]。

別条件の16Ω負荷試験では、80.74/80.45mW時のTHD+Nが約0.92/0.84%で、THD+N 1%未満で片チャンネル80mWという公称出力と整合します。この出力で無負荷時の低歪みも得られることを示すものではありません。対応形式は最大32bit/384kHz PCMとDSD256です[1][2]。Mini本体の独立した実測レビューは確認できませんでした。周波数特性の精度、IMD、S/N比、クロストーク、出力インピーダンス、イヤホン負荷での低レベル時のノイズは未検証であり、高感度・低インピーダンスのイヤホンを接続した際の評価には限界があります。

## 技術レベル

$$ \Large \text{0.6} $$

主な開発上の特徴は、MOONDROP自身の制御・調整プラットフォームです。フィルター形式、周波数、ゲイン、Qの設定に加え、元の周波数特性と目標特性に基づく自動調整やコミュニティ設定を組み合わせ、量産コンバーターに一貫した設定環境を提供しています[1][3]。パラメトリックEQやブラウザー設定は競合製品にもあります[4][6]。公開資料からは、Mini独自の変換技術や、参入に大きな技術的障壁を伴う実装までは確認できません。

## コストパフォーマンス

$$ \Large \text{1.0} $$

日本の通常販売価格は税込6,750円です。e☆イヤホンでは在庫があり、新品の送料無料条件を満たします[2][15]。海外店の39.99 USDは参考情報として区別し、配送先別の送料・輸入税は別途確認が必要です[1]。比較条件はUSB-C接続、3.5mm CTIAマイク接続、本体保存型パラメトリックEQ、Android/Web操作、周波数特性に基づく自動EQ、PCM/DSD対応、出力、歪み・ノイズ性能です。安価な既製品から順に確認し、メーカー仕様に基づく比較は暫定として扱います。海外候補の円表示は2026年9月25日のECBレートによる参考換算で、日本への送料・税を含む購入総額ではありません[13]。

| 候補 | 通常表示価格・参考円換算 | 確認できた点と未確認の点 |
| --- | ---: | --- |
| CrinEar Protocol Micro | 1,574円（9.99 USD） | 本体保存型8バンドPEQとマイクに対応し、32Ωで30mWです。DSD256と同条件のダイナミックレンジは確認できません[4][5]。 |
| FiiO/Snowsky TINY B | 3,465円（21.99 USD） | EQ保存、アプリ/Web操作、マイク、PCM384/DSD256に対応します。16Ωの公称出力は68mWですが、仕様表には歪み限界の定義がなく、MiniのTHD+N 1%未満で80mWという条件を満たすとは確認できません[6][7][8]。 |
| Kiwi Ears Coda | 4,726円（29.99 USD） | Web EQとPCM384は公表されていますが、パラメトリックフィルター設定、DSD256、CTIAマイク、設定の本体保存は確認できません[9]。 |
| TRN Black Pearl | 5,829円（36.99 USD） | 本体保存型10バンドPEQのWeb/Android操作、PCM384/DSD256、3.5mmマイクに対応します。独立測定ではファームウェアV0.3でダイナミックレンジ127.4dB、THD 0.001%未満で16.2Ωに101.1mWを出力しています。3.5mm出力の無負荷・2.03Vrms時SINADは114.0/114.4dBですが、Miniと同じA特性の適用が記載されておらず、歪み・ノイズすべての同等性は確定しません[10][11][14]。 |

Black Pearlの測定記事では、棚型フィルターがピーク型として動作する問題も確認されています。ファームウェアV0.3の追補はノイズ処理の変更を記載していますが、このフィルター動作の修正は示していません[14]。外部ソフトでEQ係数を作成しても、棚型の補正を必要とする用途では別途残る機能上の制約です。

TINY BにA010アナログヘッドホンアンプを加える場合、掲載価格の本体小計21.99＋14.99＝36.98 USDは約5,828円で、追加配線と送料は別です。CTIA分岐・再結合ケーブルでマイク信号をアンプから迂回させる構成は考えられますが、同等の歪み・ノイズで16Ωに80mWを供給できるとは確認できません。A010の掲載SNRにも120dB超と100dBの食い違いがあります[8][12]。無料のブラウザーツールで読み込んだ周波数特性を目標特性へ近づけ、出力したPEQ係数を対応DACへ設定することで、自動EQや共有機能は補完できます[16]。ただし、Black Pearlで確認されたフィルター動作そのものを修正するものではありません。接続元で処理するだけでも、接続先を変えて使える本体保存型の補正にはなりません。調査した単品・完成品の組み合わせでは、すべての条件を満たすより安い構成を確認できませんでした。この範囲ではMiniを暫定的な最安の同等機能・性能の選択肢として、国内価格6,750円に対するCPを1.0とします。Black Pearlの測定条件が異なることは、音が劣る証拠ではありません。

## 信頼性・サポート

$$ \Large \text{0.5} $$

LinsoulはDAC/アンプ本体に1年保証を付け、付属品を対象外としています[1]。保証は購入経路で異なり、国内のe☆イヤホンではMiniの保証期間を「無し」と掲載しています[15]。小型のUSBバスパワー構成にはバッテリーや可動機構がありませんが、端子や短いケーブルは摩耗・破損への注意が必要です。サポートは主として販売店経由です。周波数特性ライブラリの継続的な追加は、Mini本体の定期的なファームウェア保守を示すものではありません。更新期間の約束、長期の修理・部品供給期間、統計的な故障率は確認できず、特別な長寿命や不具合のない実績は前提にできません。

## 設計思想の合理性

$$ \Large \text{0.7} $$

量産コンバーターと小型のUSB給電構成を採用し、変換・増幅とヘッドホンの周波数特性調整へ費用を配分する設計です。CTIAヘッドセット対応と本体保存型DSPは、再生と通話の実用上の必要を満たします[1][3]。元の周波数特性と目標特性からソフトウェアがフィルターを生成し、本体に保存します。これにより、別の処理機や常時動作する接続元のEQソフトを必要とせず、対応する接続先を変えても周波数特性の補正を利用できます[1][3]。設定共有は、作成した補正の再利用を容易にします。

## アドバイス

設定を保存したまま対応する接続先を切り替えたい方や、Web/Androidでの調整とCTIAヘッドセットマイクを必要とする方に適しています。iPhoneでもAndroidで設定した内容を利用できますが、iOSアプリからの直接設定には対応していません。Webツールの指定環境はChrome 131以降またはEdge 135以降です[1][3]。購入前にヘッドセットの配線規格と設定用端末を確認してください。無負荷時の公表測定値だけでは、すべてのイヤホンでのノイズや歪みは保証できません。保証と返品条件も購入先ごとに確認する必要があります。

## 参考情報

[1] Linsoul Audio - MOONDROP FreeDSP Mini：通常価格・保証・メーカー仕様 - https://www.linsoul.com/products/moondrop-freedsp-mini - 2026-09-26アクセス
[2] 水月雨公式楽天市場店 - FreeDSP Mini：国内価格・メーカーAPx555測定画像 - https://item.rakuten.co.jp/moondrop/freedspmini/ - 2026-09-26アクセス
[3] MOONDROP - MOONDROP HUB：対応機種・ブラウザー調整画面 - https://hub.moondroplab.tech/ - 2026-09-26アクセス
[4] CrinEar - Protocol Micro：EQ保存・マイク・出力仕様 - https://crinear.com/protocol-micro - 2026-09-26アクセス
[5] Linsoul Audio - CrinEar Protocol Micro：通常価格 - https://www.linsoul.com/products/crinear-protocol-micro - 2026-09-26アクセス
[6] FiiO - TINY：PEQ・操作・対応形式 - https://www.fiio.com/tiny - 2026-09-26アクセス
[7] FiiO - TINY parameters：メーカー仕様画像 - https://www.fiio.com/tiny_parameters - 2026-09-26アクセス
[8] Bloom Audio - FiiO TINY A/B：新品価格・在庫 - https://bloomaudio.com/products/fiio-tiny-a-b - 2026-09-26アクセス
[9] Linsoul Audio - Kiwi Ears Coda：通常価格・メーカー仕様 - https://www.linsoul.com/products/kiwi-ears-coda - 2026-09-26アクセス
[10] TRN - Black Pearl：メーカー公表機能・負荷別仕様 - https://trn-audio.com/trn-black-pearl.html - 2026-09-26アクセス
[11] Linsoul Audio - TRN Black Pearl：通常価格 - https://www.linsoul.com/products/trn-black-pearl - 2026-09-26アクセス
[12] Walmart Business - A010ヘッドホンアンプ：価格・販売者仕様 - https://business.walmart.com/ip/Headphone-Amplifier-A010-Portable-Headphone-Amp-3-5mm-Audio-Rechargeable-Two-Stage-GAIN-Switch-HiFi-Headphone-Amplifier-Compatible-MP3-4-Phones-Compu/5313470305 - 2026-09-26アクセス
[13] European Central Bank - 2026-09-25ユーロ外国為替参考レート：EUR/USD 1.1403、EUR/JPY 179.70（1 USD＝157.59011円） - https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html - 2026-09-26アクセス

[14] jkim, Audio Science Review - TRN Black Pearl：実測とファームウェアV0.3の追補 - https://www.audiosciencereview.com/forum/index.php?threads/review-of-trn-black-pearl-portable-usb-dac-headphone-amp-with-10-band-peq.64331/ - 2026-09-26アクセス
[15] e☆イヤホン - FreeDSP Mini：国内在庫・販売店の保証条件 - https://www.e-earphone.jp/collections/moondrop/products/657117 - 2026-09-26アクセス
[16] Pragmatic Audio - ヘッドホン測定・EQツール：周波数特性の取込・AutoEQ・PEQ出力 - https://www.pragmaticaudio.com/headphones/ - 2026-09-26アクセス

(2026.9.26)
