---
layout: product
title: "MOONDROP River2 製品レビュー"
target_name: "MOONDROP River2"
company_id: moondrop
lang: ja
ref: moondrop-river2
date: 2026-09-26
rating: [3.3, 0.8, 0.4, 1.0, 0.5, 0.6]
price: 27900
summary: "独立した試作機測定で低ノイズ・低歪みを示すポータブルUSB DAC/アンプです。販売終了ページの掲載価格を基準に、より安価な完全同等品は確認できませんでした。量産機との同一性と現在の入手性には未確認点が残ります。"
tags: [DAC, Portable, USB-C, Balanced, Dongle]
permalink: /products/ja/moondrop-river2/
---
## 概要

MOONDROP MOONRIVER2（MoonRiver 2 / River2としても販売）は、2022年に発売されたポータブルUSB-CドングルDAC/アンプで、MOONDROPの同ライン第一弾製品です[5]。デュアルCirrus Logic CS43198 DACチップと2基のデュアルオペアンプチップをCNC切削のアルミ合金筐体に収め、3.5mmアンバランスと4.4mmバランスのヘッドホン出力、物理音量ボタン、2段階のゲイン設定を備えています[1]。DSD256に対応しますが、PCMについては公式本文の32bit/768kHzと発売時販売店資料の32bit/384kHzで表記が一致しません[1][5]。e☆イヤホンの掲載価格は27,900円（税込）ですが、販売終了・在庫なしと表示されており、現在購入できる価格ではありません。米国販売店Aposも原型を終売扱いとしていますが、これらの店舗の表示だけでメーカーの生産終了日やサポート終了日までは判断できません[6][11]。

## 科学的有効性

$$ \Large \text{0.8} $$

L7Audiolabが2022年3月15日に公開した独立測定は、量産市販機と確認された個体ではなく、明示的に試作機を対象としています。AES17 20kHzの測定帯域を用いた1kHzのダッシュボードでは、バランス出力が約4.03Vrms・200kΩ負荷でTHD+N 0.000147〜0.000150%、SINAD 116.5〜116.6dBです。アンバランス出力は約2.00Vrms・100kΩ負荷で0.000246〜0.000267%、111.5〜112.2dBでした。ダイナミックレンジのグラフは無補正で約129.2〜129.3dB、A特性で131.5〜131.8dBを示し、50mV出力時のS/N比は約93.5dBです。ノイズと歪みは優れた水準で、マルチトーン、相互変調歪み、ジッターのグラフにも目立った異常は見られません[2]。

負荷を変えた測定では電流制限が見られ、バランス出力は32Ωでクリッピング前に約270mW、アンバランス出力は32Ωで約2Vrms、すなわち約125mWに達します。これらはグラフの読み取り値であり、精密に表記された出力定格ではありません。周波数別の歪みは20kHzの測定帯域では低い一方、超音波帯域のノイズを含む90kHz帯域では上昇します。メーカー公称の周波数特性は6Hz〜85kHzで±1dBですが、これは可聴帯域の独立した周波数特性測定ではありません。同レポートではクロストークと出力インピーダンスの独立測定値も確認できません。出力負荷の制約と、試作機・量産機の同一性が未確認である点を踏まえても、得られた結果は高い性能を示しています[1][2]。

## 技術レベル

$$ \Large \text{0.4} $$

MOONRIVER2は、市販のDAC ICとアンプICを組み合わせた一般的な4チャンネル構成です[1][4]。デジタル変換、ゲイン制御、増幅の実装は適切ですが、成熟した技術の範囲にあります。MOONDROP独自の特許技術や特徴的な回路トポロジーは確認できず、回路開発をどこまで自社で行ったかも明らかではありません。Cirrus Logicのチップ内特許をMOONDROP独自の技術とみなすことはできません[4]。製品固有のノウハウをどこまで保有しているかは公開資料から判断できません。デジタル制御は通常の操作機能で、高度なソフトウェア統合に当たるものではありません。CNC筐体には保護と意匠の役割がありますが、それだけで音響技術の独創性を示すものではありません。

## コストパフォーマンス

$$ \Large \text{1.0} $$

オリジナルRiver2の現在購入できる新品価格は確認できません。そのため、比較にはe☆イヤホンの販売終了ページに残る27,900円（税込）を使用します[6]。代替製品には、USB-C入力、両方のヘッドホン端子、物理音量・ゲイン操作、公称対応フォーマットに加え、実測のノイズ、歪み、出力能力が求められます。

Fosi Audio DS3のバランス出力は33Ωで221mW、50mV時のS/N比は約90.5dBで、River2試作機の32Ω・約270mW、約93.5dBを下回ります[2][3]。FiiO KA15は出力に余裕がありますが、更新後のV1.0.5を使った測定でも50mV時のS/N比は84.8dBです[12]。TANCHJIM LUNAの海外掲載価格は約20,485円（129.99 USDの参考換算）で、両出力、物理音量操作、2段階ゲイン、公称32bit/768kHz PCM・DSD256対応を備えています[8][15]。バランス出力は33Ωで263mWに達しますが、実測THD+Nはバランス0.000157〜0.000164%、アンバランス0.000304〜0.000354%です。測定帯域の差もあり、関連する全条件での同等以上は確認できません。ただし、これらは可聴差を示すものではありません[2][7]。

出力を外部アンプで補う場合、TANCHJIM SPACEとTOPPING L30 IIアンプの合計掲載価格は約37,662円（89.99 USD＋149 USD＝238.99 USDの参考換算）で、接続ケーブル、ヘッドホン端子変換、携帯用電源を加える前からRiver2の基準価格を超えます[13][14][15]。海外価格の円換算は2026年9月25日のECBレートを用い、送料・輸入時の税や手数料を含む国内購入総額ではありません[15]。受動的な端子変換だけでは出力能力は増えず、減衰器によるノイズ低減には最大出力とのトレードオフや負荷との相互作用の確認が必要です。同等機能と実測性能を満たす、より安価な完成構成が確認できなかったため、River2自体を最安の比較基準として、過去の掲載価格に基づくCPを1.0とします。現在新品を購入できるという意味ではありません。

## 信頼性・サポート

$$ \Large \text{0.5} $$

e☆イヤホンは本機の保証期間を1年と記載しています。HiFiGoの別途のドングル製品保証は同店で購入した製品が対象で、工賃・部品ともに1年ですが、修理の送料・取扱費用は対象外です[6][9]。保証範囲は限定的ですが、バッテリーを持たず、USB-CケーブルをDAC本体ごと交換せずに取り替えられる構造には利点があります[1]。メーカーは現在も、2022年8月15日付のWindowsドライバーWHQL 6.0.01.4031.02の対象機種にオリジナルMOONRIVER2を掲載しています[10]。原型モデル専用のファームウェアパッケージがないことは、修理やソフトウェアサポートの終了を意味しません。修理対応の終了日、代表性のある故障統計、長期の部品供給期間は確認できず、特別な長寿命やサポート終了のいずれも断定できません。

## 設計思想の合理性

$$ \Large \text{0.6} $$

汎用DAC IC、専用の増幅回路、適切な電源供給によって低ノイズ・低歪みを目指しており、主要な電子回路の機能を実用的な音声再生に向けた設計です[1][4]。バランス・アンバランス接続、ゲイン選択、交換可能なケーブルは実用上の要望に対応しています。筐体には明確な意匠のテーマがありますが、それだけでコストの大半が機能と無関係だとは判断できません。参照した製品情報では、本来可聴効果のない素材変更によって聴感上の音が改善するという主張は確認できませんでした。同ラインの第一弾製品であり、世代間の進歩を比較できる前モデルはありません[5]。低ノイズ・低歪みという目標と実用的な操作機能には、一貫した設計上の意義があります。

## アドバイス

既存ユーザーには、正常に動作し、可聴ノイズなく必要な音量を得られるなら、出力限界の範囲内で本機を使うことを支持する測定結果があります。低感度のヘッドホンでは、特にアンバランス接続時の必要出力を確認してください。残存在庫を検討する場合は、実際の販売価格、保証の適用、接続機器との互換性、購入する個体の対応サンプルレートを確認する必要があります。過去の掲載価格を基準とした評価が良好でも、現在の入手性や試作機と量産機の同一性に関する不確かさは残ります。後発のRiver2派生機は別製品として評価する必要があります。

## 参考情報

[1] MOONDROP - MOONRIVER2 USB DAC/AMP 公式製品ページ・仕様画像 - https://moondroplab.com/en/products/moonriver2 - 参照日 2026-09-26

[2] L7Audiolab - Measurements of MoonDrop MoonRiver2 USBDAC/HPAmp (Prototype) [中国語] - https://www.l7audiolab.com/f/moondrop-moonriver2/ - 参照日 2026-09-26、測定公開日2022-03-15。試作機のダッシュボード、負荷別出力、測定帯域、ダイナミックレンジ、相互変調歪み、マルチトーン、ジッターのグラフ

[3] Audio Science Review - Fosi DS3 Portable DAC & HP Amp（amirm） - https://www.audiosciencereview.com/forum/index.php?threads/fosi-ds3-portable-dac-hp-amp.73260/ - 参照日 2026-09-26、公開日2026-09-09。負荷別出力と50mV S/N比のグラフ

[4] Cirrus Logic - CS43198 製品情報 - https://www.cirrus.com/products/cs43198/ - 参照日 2026-09-26

[5] HiFiGo - Moondrop Releases Moonriver 2 Portable DAC/AMP - https://hifigo.com/blogs/news/moondrop-releases-moonriver-2-portable-dac-amp - 参照日 2026-09-26、公開日2022-03-25。発売時価格・対応フォーマットの記載

[6] e☆イヤホン - MOONRIVER2 - https://www.e-earphone.jp/products/252172 - 参照日 2026-09-26。販売終了表示、税込掲載価格、1年保証

[7] Audio Science Review - Tanchjim Luna Portable HP Amp & DAC Review（amirm） - https://www.audiosciencereview.com/forum/index.php?threads/tanchjim-luna-portable-hp-amp-dac-review.58272/ - 参照日 2026-09-26、公開日2024-11-06。出力ダッシュボード、33Ω出力グラフ、スイープ測定ノイズに関する測定者の注意事項

[8] HiFiGo - TANCHJIM Luna Dual Flagship CS43198 Portable USB DAC/AMP - https://hifigo.com/products/tanchjim-luna - 参照日 2026-09-26。通常版の表示価格、在庫、機能の記載

[9] HiFiGo - 保証・返品ポリシー - https://hifigo.com/pages/warranty-refund-policy - 参照日 2026-09-26

[10] MOONDROP - ダウンロードページ - https://moondroplab.com/en/download - 参照日 2026-09-26

[11] Apos - MOONDROP MoonRiver2、残存掲載価格・販売終了表示 - https://apos.audio/products/moondrop-moonriver2 - 参照日 2026-09-26

[12] Audio Science Review - FiiO KA15測定（jkim）、V1.0.5更新後の測定を含む - https://www.audiosciencereview.com/forum/index.php?threads/fiio-ka15-portable-dac-headphone-amp-review.62928/ - 参照日 2026-09-26

[13] HiFiGo - TANCHJIM SPACE、掲載価格・機能 - https://hifigo.com/products/tanchjim-space - 参照日 2026-09-26

[14] TOPPING公式ストア - L30 II、掲載価格・機能 - https://www.topping.store/products/topping-l30-ii-nfca-headphone-amplifier - 参照日 2026-09-26

[15] European Central Bank - Euro foreign exchange reference rates、2026-09-25（1 EUR＝1.1403 USD＝179.70円） - https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html - 参照日 2026-09-26

(2026.9.26)
