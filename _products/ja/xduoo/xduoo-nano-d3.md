---
layout: product
title: "xDuoo NANO-D3 製品レビュー"
target_name: "xDuoo NANO-D3"
company_id: xduoo
lang: ja
ref: xduoo-nano-d3
date: 2026-09-28
rating: [3.0, 0.6, 0.4, 1.0, 0.4, 0.6]
price: 9790
summary: "実用的なEQと低い出力インピーダンスを備える小型オフラインプレーヤーですが、負荷による歪みの変化と長期サポート情報の限界があります。"
tags: [DAP, Portable, Digital Audio Player, Lossless, DSD]
permalink: /products/ja/xduoo-nano-d3/
---

## 概要

xDuoo NANO-D3は、70gのオフライン型ポータブルプレーヤーです。メーカー説明書には、8GB内蔵ストレージ、256GBまでのmicroSD拡張、2インチ画面、物理操作、5バンドカスタムEQ、24bit/192kHzまでのPCM、DSD64〜DSD256ファイル対応、独立した3.5mmヘッドホン出力とライン出力が記載されています。20時間超という電池持続時間の再生形式、出力レベル、負荷条件は示されていません [1]。Audiophonicsでは生産終了とされる旧モデルですが、日本には新品販売が残り、xDuooは現在もバージョン1.6のファームウェアを配布しています [4][7][18]。

## 科学的有効性

$$ \Large \text{0.6} $$

Reference Audio Analyzerの測定では、ヘッドホン出力の40Hz〜15kHzの周波数特性は-0.1/+0.0dB、出力インピーダンスは0.1Ωです [2]。クリッピング前の最大出力は、15.8Ωで約1.25Vrms/99mW、30.5Ωで約1.26Vrms/51.8mW、無負荷で約1.4Vrmsです。この結果は、測定条件が示されていない説明書の32Ωで250mWという公称値を裏付けていません [1]。1kHzのクロストークは負荷に左右され、15.8Ωで-59.5/-60.2dB、100Ωで-70.9/-76.1dB、無負荷で-75.4/-98.6dBです。レポートの最大S/N比は106dBですが、32Ωへ1mW出力した場合は88.06dBです。通常の0.1〜1Vrms出力域のグラフでは、全高調波歪率は30.5Ωで約0.008〜0.01%、15.8Ωで約0.015〜0.03%です。クリッピング付近では歪みが増え、300Ωではより低くなります。

別途測定されたライン出力の最大値は0.9Vrmsです [3]。44.1kHz再生時の周波数特性は20kHz付近で約0.7dB低下し、0dBFS時のTHDは約0.01%です。混変調の図には残留成分があり、例えば-3dBFSのCCIF試験では18kHzと21kHz付近に約-80dBFSの成分が見られます。微小信号の図では、残留ノイズや高調波とともに-90dBFSの試験信号を確認できます。ただし、これらの図は積分されたSINAD、ダイナミックレンジ、IMD、有効ビット数を示していません。総じて良好ですが、低負荷時の歪み、左右間の漏れ、小出力時のノイズ余裕には制約があります。

## 技術レベル

$$ \Large \text{0.4} $$

Rockchip RKNanoDプロセッサーによるローカル再生とファームウェアEQ、TI LMH6643出力段、OCL回路を組み合わせています [1]。組み込みデジタル機能とアナログ回路の適切な統合ですが、現在の基準では成熟した技術です。本機固有の特許、自社設計の範囲、特に高度な実装を確定できる公開資料はありません。小型化は実用的ですが、現在の技術的先行性を示すものではありません。

## コストパフォーマンス

$$ \Large \text{1.0} $$

国内ではヤマダウェブコムに新品が**9,790円（税込・送料無料）**で掲載され、購入可能です。1人1台の条件があります [7]。米国では通常新品の販売を確認できず、軽度使用の開封済み品を価格の根拠としており、日本の新品とは状態が異なります [6]。

安価な実測済みプレーヤーには具体的な弱点があります。AGPTEK A30Xは独立テストで24bit/48kHzまでの対応で、低インピーダンス負荷では低音が大きく低下します [8]。FiiO ECHO MINIの米国販売価格は通常配送込み59.99 USD、参考換算約9,454円です [12][19]。DSD256、256GBカード、保存可能な5バンドEQに対応します [9]。実測の周波数特性や通常出力域の歪みは良好ですが、15.8Ωにおける1kHzクロストークは-53.4/-53.2dBで、NANO-D3の-59.5/-60.2dBより劣ります [11]。公称電池持続時間も40mV出力で15時間と、条件不明の対象の20時間とは異なります [10]。

外付けアンプで低負荷時の左右分離を改善する方法もありますが、安価なFiiO A1は15.8Ωで約1.04Vrmsからクリッピングし、NANO-D3の出力に届きません [14]。スマートフォンとUSB DACの組み合わせについても、JCALLY JM20MAXは出力が強い一方、低負荷時のクロストークとヘッドホン負荷による周波数特性の変化が実測で劣ります [13]。より高性能なE1DA 9038D6Kを使う方法では、DAC本体だけで129 USD、参考換算約20,329円です [15][16][17][19]。再生端末、プレーヤーソフト、USBケーブル、必要に応じた追加の電源、輸入費用などを加える前から対象より高く、確認できた価格では安価な完成構成になりません。これらの換算額は海外掲載価格の目安であり、日本への配送・輸入費用込みの購入価格ではありません。

現在確認できた選択肢の中では、この機能と測定性能の組み合わせを保つ最安の選択肢はNANO-D3自身となるため、CPは**1.0**です。比較は現存する旧製品の新品・中古販売と測定条件に依存し、個々の測定項目で本機が最良という意味ではありません。

## 信頼性・サポート

$$ \Large \text{0.4} $$

メーカーの元の説明書は、販売から12か月の保証、アクセサリーの除外、販売店経由の修理、保証後の部品代負担を記載しています [1]。旧在庫や中古購入への現在の適用は確認が必要で、現行の一般保証ページも本機の保証譲渡を裏付けていません [5]。バージョン1.6は現在も取得できます [4] が、既存ファイルの配布だけでは定期更新や将来のサポートを示しません。本機固有の故障率、MTBF、修理部品の保有期間、電池交換の可否、修理費用の資料は十分ではなく、特別に高い耐久性や低い信頼性を確定できません。

## 設計思想の合理性

$$ \Large \text{0.6} $$

ストレージ、充電池、画面、物理操作、EQ、低インピーダンスのヘッドホン出力は、オフラインでの携帯再生に直接役立ちます [1][2]。これらへの費用は機能と電気的性能に結びついています。EQは、高いサンプルレートやDSDの可聴上の利点とは独立して有用です。統合方法は一般的で、測定主導の開発、前機種からの体系的な改善、不要な費用の積極的な削減、革新的な開発手法を示す根拠は限られています。使い慣れた部品構成で単独再生を実現する設計です。

## アドバイス

NANO-D3は、保存した音楽と調整可能なEQを使いたい場合、特に低い出力インピーダンスを活かせる場合の小型プレーヤーです。負荷時の出力は控えめで、左右間の漏れや小音量時のノイズ余裕にも限界があります。実在庫、電池の状態、個々の販売品に適用される保証を確認してください。米国の価格基準は軽度使用品で、残存新品の入手性は地域により異なります。ここでの高いCP評価は機能と性能の全体を再現する費用を表し、一様に優れた音質を意味しません。

## 参考情報

[1] [xDuoo - NANO-D3説明書（ManualsLib転載）](https://www.manualslib.com/manual/1816486/Xduoo-Nano-D3.html) - 2026-09-28アクセス、2〜4ページに仕様・設計、12ページに保証
[2] [Reference Audio Analyzer - xDuoo D3 nanoヘッドホン出力](https://reference-audio-analyzer.pro/en/report/amp/xduoo-d3-nano.php) - 2026-09-28アクセス、44.1kHzの図、15.8Ω〜763Ωと無負荷。最大出力はdBV・電流・電力を照合
[3] [Reference Audio Analyzer - xDuoo D3 nanoライン出力](https://reference-audio-analyzer.pro/en/report/dac/xduoo-d3-nano.php/) - 2026-09-28アクセス、記載のある項目は44.1kHz再生・192kHz/24bit収録
[4] [xDuoo - Download Center](https://xduoo.net/downloads) - 2026-09-28アクセス
[5] [xDuoo - Warranty and After-Sales Service](https://xduoo.net/warranty) - 2026-09-28アクセス
[6] [eBay - NANO-D3開封済み品](https://www.ebay.com/itm/236990544525) - 2026-09-28アクセス、米国向け軽度使用品
[7] [ヤマダウェブコム - NANO-D3新品販売](https://www.yamada-denkiweb.com/4221953015/) - 2026-09-28アクセス、9,790円税込・送料無料
[8] [Archimago - AGPTEK A30X測定](https://archimago.blogspot.com/2024/02/review-agptek-a30x-music-player.html) - 2026-09-28アクセス
[9] [FiiO - ECHO MINI FAQ](https://fiio.com/echomini_faq) - 2026-09-28アクセス
[10] [FiiO - ECHO MINI仕様](https://www.fiio.com/echomini_parameters) - 2026-09-28アクセス
[11] [Reference Audio Analyzer - ECHO MINIシングルエンド出力](https://reference-audio-analyzer.pro/en/report/amp/fiio-snowsky-echo-mini-single.php) - 2026-09-28アクセス
[12] [Amazon US - FiiO ECHO MINI](https://www.amazon.com/dp/B0G5WXDW65) - 2026-09-28アクセス、黒、FiiODirect販売・Amazon発送、郵便番号10001への通常配送
[13] [Reference Audio Analyzer - JCALLY JM20MAXヘッドホン出力](https://reference-audio-analyzer.pro/en/report/amp/jcally-jm20max.php) - 2026-09-28アクセス
[14] [Reference Audio Analyzer - FiiO A1](https://reference-audio-analyzer.pro/en/report/amp/fiio-a1.php) - 2026-09-28アクセス
[15] [Linsoul - E1DA 9038D6K](https://www.linsoul.com/products/e1da-9038d6k) - 2026-09-28アクセス、輸入・通関手数料は別
[16] [Archimago - E1DA 9038D6K測定 Part I](https://archimago.blogspot.com/2022/12/review-e1da-9038d6k-dongle-dac.html) - 2026-09-28アクセス
[17] [Archimago - E1DA 9038D6K測定 Part II](https://archimago.blogspot.com/2022/12/review-e1da-9038d6k-dongle-dac_11.html) - 2026-09-28アクセス
[18] [Audiophonics - NANO-D3過去製品ページ](https://www.audiophonics.fr/en/dap-digital-audio-player-hifi/xduoo-nano-d3-dap-digital-hifi-music-player-24bit-192khz-dsd256-p-12697.html) - 2026-09-28アクセス、生産終了表記
[19] [ECB - ユーロ外国為替参照レート](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html) - 2026-09-28アクセス、直近9月25日：1 EUR＝1.1403 USD＝179.70円

(2026.9.28)
