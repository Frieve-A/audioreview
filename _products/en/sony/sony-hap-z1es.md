---
layout: product
title: "Sony HAP-Z1ES Product Review"
target_name: "Sony HAP-Z1ES"
company_id: sony
lang: en
ref: sony-hap-z1es
date: 2026-12-06
rating: [3.1, 0.9, 0.5, 0.8, 0.6, 0.3]
price: 1998
summary: "Stereophile measured distortion products at −103 dB or lower and 132 dB channel separation from Sony's 2013 hard-disk player, but its copy-in library depends on Sony software whose provision ends in February 2027, and a 1,540.00 USD streamer bundle matches its measured performance."
tags: [DSD, Discontinued, Hard Disk, Hi-Res, Music Server, Sony]
permalink: /products/en/sony-hap-z1es/
---
## Overview

The Sony HAP-Z1ES is a hard-disk audio player that Sony announced on 2013-09-26 as one of six high-resolution home-audio models, alongside the TA-A1ES integrated amplifier and the HAP-S1, a hard-disk player with a built-in amplifier [1][2]. It went on sale in Japan on 2013-10-26 [1]. Music is stored on an internal 1 TB hard disk, and the rear panel carries RCA and XLR line outputs, an IR remote output, a 10/100/1000 LAN port, one USB port for external storage and an AC inlet [3]. The front panel has a 4.3-inch LCD [1], and the unit measures 430 × 130 × 390 mm and weighs 14.5 kg [4]. Both line outputs run at a fixed level ("You can't adjust the volume of the HAP-Z1ES's analog outputs" [5]), so the player needs a preamplifier or an integrated amplifier. Music is copied from a PC over the network with Sony's HAP Music Transfer software [6][1]. The player handles DSD at 2.8 and 5.6 MHz, WAV up to 192 kHz/32-bit, FLAC, ALAC and AIFF up to 192 kHz/24-bit, and MP3, AAC, WMA and ATRAC files, all in two channels [7]. The US list price was 1,999.99 USD [8]. Sony Japan's product page marks the model as production ended, and the Sony Store has ended its sales [9].

## Scientific Validity

$$ \Large \text{0.9} $$

Stereophile measured one sample (Vol.37 No.5, published online 2014-05-02; Audio Precision SYS2722; John Atkinson) [10]. The test signals were LPCM WAV files (16/24-bit, 44.1–192 kHz) played from the internal hard disk with DSD Remastering engaged, from the balanced outputs unless noted. The firmware version, oversampling mode and DSEE state were not stated; the review was published before the firmware that added Precision mode (13741R, released in Japan on 2014-10-16) [11].

- **Harmonic distortion:** with a 50 Hz tone at 0 dBFS into 100 kΩ, the third harmonic was −116 to −117 dB (0.00014–0.00017%); into 600 Ω it was −110 dB (0.0003%). With a 19.1 kHz tone, the second and third harmonics were −103 dB and −109 dB (combined 0.000792%) [10].
- **Intermodulation:** with a 19+20 kHz signal at 0 dBFS peak into 100 kΩ, Stereophile found "very little distortion", with the second-order difference product at −121.3 dB (0.0000861%, read from graphs), and noted that the "noise floor took on a rather granular appearance" [10].
- **Channel separation:** "132dB in both directions, and still 114dB at 20kHz" [10].
- **Noise and spurious tones:** Stereophile placed the resolution "almost at the 20-bit level", and the player resolved a −120 dBFS tone. A 120 Hz spurious tone reached −139 dB in the left channel, and the rest of the low-frequency noise floor was "free from spuriae" [10].
- **Frequency response and filter:** the response stays within ±0.05 dB across the audio band (read from graphs). With 44.1 and 96 kHz data it "drops like a stone just below each Nyquist frequency", and with 192 kHz data it is −10 dB at 92 kHz. The filter is linear phase and "totally suppresses the image at 25kHz", and the internal PCM-to-DSD conversion raises the ultrasonic noise floor "only to a moderate extent" [10].

Stereophile concluded: "This is impressive measured performance from a well-engineered, truly high-resolution digital component." [10] The measurements cover LPCM files with DSD Remastering on, from one 2014 sample, and report individual harmonic and intermodulation products rather than THD+N, SINAD, S/N or dynamic range.

A hobbyist measurement conflicts with these results. nobody-audio tested one unit on 2021-07-30 with a Pico oscilloscope, playing 192 kHz/24-bit files into 22 kΩ, and reported THD of 0.241% (left) and 0.234% (right), THD+N of −35.6 and −36.8 dBc, channel separation of about 70 dB that the author calls "not exact", and broadband noise that the author considers inaudible [12]. The cause of the difference was not established; unit variation, a defect in that unit and the hobbyist test chain are all unverified. Stereophile's laboratory data are given priority here.

Sony's specifications (manufacturer values) give THD of 0.0015% or less, dynamic range of 105 dB or more, frequency response of 2 Hz–80 kHz (−3 dB) and an output of 2.0 Vrms (50 kΩ) [4].

Stereophile's results put distortion, crosstalk and noise at very low levels throughout the audio band, but they rest on one 2014 sample in one processing mode and an unexplained hobbyist conflict, so the score is 0.9.

## Technology Level

$$ \Large \text{0.5} $$

Sony's DSD Remastering engine converts all PCM to a DSD signal equivalent to 5.6 MHz, using a high-performance DSP and an audio IC that Sony developed itself. Sony says the engine combines the DSD processing it built up while creating the SACD format with DSD up-conversion from studio mastering, and uses oversampling (8x for 44.1/48 kHz, 4x for 88.2/96 kHz and 2x for 176.4/192 kHz input) and noise shaping [13]. An off setting arrived with firmware 10345R on 2013-12-16 [11]; with it, "the HDD AUDIO PLAYER plays back the signal of sound sources without converting to a DSD signal" [14].

The D/A stage uses separate DAC chips for the left and right channels, with four filter units per channel combined differentially with a one-clock delay [13]. Phile-web identifies the chips as two Burr-Brown PCM1795 32-bit DACs in a fully balanced analog circuit, and describes a filter chain made of the PCM1795's internal analog FIR filter, a moving-average filter formed by running the DACs differentially with a one-clock delay, and an op-amp low-pass filter [15]. Texas Instruments specifies the PCM1795 at "Dynamic Range: 123 dB THD+N: 0.0005%" (chip-maker values) [16]. The TEAC UD-501 of 2012 also used one PCM1795 per channel [17].

The digital filter is a single-stage oversampling design [18]. Firmware 13741R added a Precision mode that Sony says gives an "improved S/N feeling"; it does not apply to DSD [18][11]. DSEE, Sony's processing for compressed sources, is set to "[Auto] (factory default setting)"; for lossless PCM, "Only the fine sound restoration feature of the DSEE function will be applied", and "The DSEE function does not work for DSD (DSDIFF, DSF) format files" [19].

The clock uses a crystal oscillator that Sony describes as having very low phase noise [13]. Sony's phase-noise graph states no carrier frequency, instrument or measurement conditions [20], and Stereophile's J-Test showed no jitter-related components, although Stereophile calls the test "not formally diagnostic" for a player like this, where the clock is not embedded in the data [10]. The digital and analog circuits have separate power supplies, each with its own large transformer [13], and the 120 Hz spurious tone at −139 dB is consistent with this [10]. The chassis uses Sony's frame-beam construction, aluminium side panels, a 2.0 mm plus 1.6 mm steel base and what Sony calls eccentric insulators [13].

The measurements support part of this design: the 132 dB channel separation is consistent with the separate per-channel chips, and the linear phase and image suppression with the filter design [10]. DSD Remastering on against off, Precision mode, DSEE, the chassis and the insulators have no published measurements.

The 2013 platform tops out at DSD 5.6 MHz and PCM 192 kHz [7], with 2.4 GHz-only Wi-Fi (IEEE 802.11b/g/n) and a 1 TB drive [4]. In 2026 Stereophile measured "a state-of-the-art 21 bits" of resolution, 0.000507% second plus third harmonics at 19.1 kHz (read from graphs) and 113 dB channel separation at 20 kHz from the Eversolo DMP-A6 Master Edition Gen2 streaming DAC [21].

Sony's in-house audio IC and its DSD processing know-how count in its favor, but the measured results of this 2013 platform are now matched by current streamers, so the score is 0.5.

## Cost-Performance

$$ \Large \text{0.8} $$

The HAP-Z1ES is no longer sold new in the US: Crutchfield listed it new and in stock at 1,998.00 USD (Internet Archive capture of 2020-11-11) [22], and B&H listed it at the same price as a special order with no discount shown (capture of 2021-05-09, the latest dated US offer) [23]. Sony's US page kept a list price of 1,999.99 USD while marking the item no longer available [8]. Its price basis is the last US retail price, 1,998.00 USD. This price is used as the purchase price.

The comparison is a bundle with the same functions and equal or better measured performance:

- Eversolo DMP-A6 Master Edition Gen 2 streaming DAC: 1,399.00 USD [24]
- Eversolo BTR-12 remote: 12.00 USD [25]; it is designed for the DMP-A6 Master Edition Gen 2, with an IR power key and Bluetooth for the other keys [26]
- SanDisk Portable SSD 1 TB (SDSSDE10-1T00-G25): 129.00 USD [27]

The remote and the SSD supply the remote control and the 1 TB library storage that the HAP-Z1ES has [1][4]. Both players play a local library with a front-panel display and an app; the Eversolo has a 6-inch touchscreen and a volume knob. Both have RCA and XLR outputs that can run at a fixed level, Gigabit Ethernet, Wi-Fi, USB digital output, import from USB storage and CD ripping to WAV or FLAC, and the Eversolo adds an M.2 slot for internal storage [28]. The Eversolo also plays gaplessly and imports music from a PC over SMB, NFS, WebDAV or UPnP [29]. ALAC, WMA and ATRAC playback, metadata lookup for ripped CDs and a DLNA server function are unconfirmed on the Eversolo, so the comparison is provisional.

Measured performance, both from Stereophile [10][21]:

- 19.1 kHz tone, second plus third harmonics: Eversolo 0.000507% (read from graphs) against HAP-Z1ES 0.000792%.
- High-frequency intermodulation: the same level in both, measured into different loads (provisional).
- Channel separation at 20 kHz: 113 dB against 114 dB.
- Channel separation at low frequencies: the Eversolo's ">120dB in both directions below 3kHz" is a lower bound, against 132 dB (provisional).
- Frequency response with 44.1 kHz data (read from graphs): Eversolo −0.10 dB at 18 kHz and −0.16 dB at 19 kHz, against ±0.05 dB for the HAP-Z1ES; both stay within 0.2 dB up to 19 kHz.
- Manufacturer specifications: Eversolo THD+N 0.000087% (−121 dB) and dynamic range above 128 dB [30], against Sony's THD of 0.0015% or less and dynamic range of 105 dB or more [4] (provisional).

Streaming is not compared, because Sony ended Spotify and radiko on the HAP-Z1ES on 2026-11-18 [31].

CP = 1,540.00 USD ÷ 1,998.00 USD = 0.771 → 0.8

At the 1,999.99 USD list price, CP is also 0.8 (0.770).

## Reliability & Support

$$ \Large \text{0.6} $$

Sony's US limited warranty runs five years on parts and labor for units bought from Sony or an authorized Sony retailer (US only) [32]; Sony's HAP-Z1ES manuals page links this ES Products card as its warranty [33].

Sony released 18 firmware updates for the HAP-Z1ES between 9647R (2013-10-31) and 19404R (2021-01-14), four of them security updates, the last of which was 18120R (2017-02-28) [11]. The updates added features:

- DSD Remastering off: 10345R (2013-12-16)
- Precision mode, FAT USB memory, DSD gapless playback and 32-bit WAV: 13741R (2014-10-16)
- CD ripping: 16152R (2015-11-24)
- Wake On LAN: 17384R (2016-06-16)
- USB output to Sony DACs and a media server function: 18033R (2016-10-18), with DSD over USB as DoP only
- Native DSD over USB: 18777R (2019-03-14)
- SA-Z1 support: 19404R (2021-01-14)

Network services have ended in stages. vTuner internet radio ended on 2015-10-04, and Spotify Connect was added by a 2016 update [6]; Spotify and radiko ended on 2026-11-18 [31]. Sony will end provision of HAP Music Transfer and the HDD Audio Remote app on 2027-02-28 [34], and the Gracenote music-information service ends on the same date; existing information stays, and playback continues [35].

Sony ran a free repair program for a parts defect that caused a white horizontal line on the display, for serial numbers 2200001 to 2203930 (not every unit in that range was affected); it was extended twice and ended on 2020-07-31 [36]. Maker repair was still possible in 2026: a used-equipment dealer lists a unit with Sony maintenance and an LCD panel replacement dated 2026-08-28 [37].

Sony's hard-disk notes state that "the hard disk drive will be formatted at our discretion" when replacement or initialization is required, that "Sony will not restore, recover, or replicate the data under any circumstances", and that users must not replace or add drives [38].

The five-year US warranty, seven years of firmware updates and maker repair that continues in 2026 support the score, while the ending software and services and the display defect program reduce it, so the score is 0.6.

## Rationality of Design Philosophy

$$ \Large \text{0.3} $$

Sony designed the HAP-Z1ES around conversion to 5.6 MHz DSD, which it calls an ideal D/A conversion system [13], and around a library stored in the player. Sony says this gives easier operation than DLNA [6] and avoids complex setup, slow device searches and playback that depends on the network [1]. AV Watch listed its differences from the HAP-S1 as the omitted amplifier, a chassis design and parts chosen to raise sound quality for a higher ES-series model, and the DSD Remastering engine [2].

Judged against the alternatives of 2013:

- The dual-mono D/A stage and separate power supplies have measured results behind them: 132 dB channel separation and a 120 Hz spurious tone at −139 dB [10].
- Several claims have no measurement of audible effect. Sony says the eccentric insulators disperse resonance, the vacuum-impregnated transformers improve sound quality and the chassis gives high rigidity and a low center of gravity [13], and it attributes sound benefits to the clock, DSEE, DSD Remastering and Precision mode.
- The 14.5 kg chassis [4] with a two-layer steel base adds cost without a measured improvement.
- The library has to be copied onto the player from a PC with HAP Music Transfer [6]. Network players that streamed from a home server already existed: Linn produced the Klimax DS/0 from July 2007 to March 2011 [39]. Spotify Connect launched on 2013-09-03 [40] and reached the HAP-Z1ES only with a 2016 update [6]. The copy-in design shows no advantage over a PC with a DAC, and it ties the library to Sony software whose provision ends in 2027 [34].
- Both outputs invert absolute polarity, with the XLR jacks wired pin 3 hot [10]. The XLR source impedance of 455–513 Ω [10] would lower the level by 4.90–5.37 dB into 600 Ω, the minimum load Sony specifies [4] (voltage-divider calculation). Both outputs are fixed-level.

Sony later added a DSD Remastering off setting and, by firmware, USB output, CD ripping and a media server function [11].

The measured low noise and channel separation support the electrical design, but the untested claims, the heavy chassis and a copy-in architecture tied to Sony's software lead to a score of 0.3.

## Advice

- Keep a copy of the library elsewhere. Sony does not restore data from a failed drive and formats drives during repair [38]. The player handles "up to 20,000 music files" [41].
- Allow ventilation: "The temperature of the top, sides and bottom of the cabinet rises considerably.", and Sony says not to place the player on a device that produces heat, such as an amplifier [42].
- After Sony ends provision of HAP Music Transfer and HDD Audio Remote on 2027-02-28 [34], music on FAT16/FAT32 USB memory connected to the EXT port can still be scanned and played directly from the memory (firmware 13741R or later) [6][11], and CDs can be ripped to the internal drive through an external CD drive (16152R or later) [6][11].
- Correct the inverted polarity with an XLR cable wired with pins 2 and 3 swapped, the amplifier's phase-invert switch, or by reversing the speaker leads on both channels [10].
- Connect the XLR output to inputs well above 600 Ω, such as 10 kΩ or more. The RCA output's 220–239 Ω source impedance loses 0.2 dB into 10 kΩ [10][4].
- When buying used, check the display for a white horizontal line (serials 2200001 to 2203930; the free repair program has ended) [36], the drive's health in the settings, and the firmware version; the last is 19404R [11].
- Stereophile's data cover DSD Remastering on only [10].
- USB output connects one device at a time [6], and Sony guarantees it with the TA-ZH1ES and CAS-1, plus the SA-Z1 from 19404R [11]. DSD output over USB defaults to off, and the analog outputs are disabled while audio goes to the USB device [43].
- For a new purchase, the Eversolo DMP-A6 Master Edition Gen 2 with the BTR-12 remote and a 1 TB SSD totals 1,540.00 USD [24][25][27], with 0.000507% second plus third harmonics at 19.1 kHz (read from graphs) and 113 dB channel separation at 20 kHz [21].

## References

[1] Sony Japan - HAP-Z1ES/HAP-S1/TA-A1ES press release (2013-09-26) [JA] - https://www.sony.jp/CorporateCruise/Press/201309/13-0926/ - accessed 2026-12-06 - manufacturer; launch date, list price, supplied remote, PC-over-LAN transfer

[2] AV Watch - Sony hi-res HDD player HAP-Z1ES announcement [JA] - https://av.watch.impress.co.jp/docs/news/616939.html - accessed 2026-12-06 - press, 2013-09-26

[3] Sony Help Guide - HAP-Z1ES rear panel - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0000222013.html - accessed 2026-12-06 - manufacturer

[4] Sony Help Guide - HAP-Z1ES specifications - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0000222017.html - accessed 2026-12-06 - manufacturer specifications

[5] Stereophile - Sony HAP-Z1ES high-resolution file player (review) - https://www.stereophile.com/content/sony-hap-z1es-high-resolution-file-player - accessed 2026-12-06 - press review, Vol.37 No.5, 2014

[6] Sony Japan - HAP-Z1ES features (2) [JA] - https://www.sony.jp/audio/products/HAP-Z1ES/feature_2.html - accessed 2026-12-06 - manufacturer; HAP Music Transfer, CD ripping, vTuner end, Spotify Connect

[7] Sony Help Guide - HAP-Z1ES playable formats - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0000221974.html - accessed 2026-12-06 - manufacturer

[8] Sony Electronics US - HAP-Z1ES product page (Internet Archive) - https://web.archive.org/web/20260925161139/https://electronics.sony.com/audio/audio-components/hdd-players/p/hapz1es - accessed 2026-12-06 - capture 2026-09-25; list price 1,999.99 USD; "Item no longer available"; live page not accessible on 2026-12-07

[9] Sony Japan - HAP-Z1ES product page [JA] - https://www.sony.jp/audio/products/HAP-Z1ES/ - accessed 2026-12-06 - manufacturer; production ended, Sony Store sales ended

[10] Stereophile - Sony HAP-Z1ES measurements - https://www.stereophile.com/content/sony-hap-z1es-high-resolution-file-player-measurements - accessed 2026-12-06 - third-party measurement, Audio Precision SYS2722, one sample, 2014

[11] Sony Japan - software update release-note feed (HAP-Z1ES entries) [JA] - https://www.sony.jp/audio/update/xml/update.xml - accessed 2026-12-06 - manufacturer; 18 HAP-Z1ES entries, 2013-10-31 to 2021-01-14

[12] nobody-audio - Review of HDD Player SONY HAP-Z1ES (PDF) - https://nobody-audio.com/English/img/ReviewOfHAP-Z1ES_en.pdf - accessed 2026-12-06 - hobbyist measurement, one unit, oscilloscope-based, 2021

[13] Sony Japan - HAP-Z1ES features (1) [JA] - https://www.sony.jp/audio/products/HAP-Z1ES/feature_1.html - accessed 2026-12-06 - manufacturer claims

[14] Sony Help Guide - DSD Remastering - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0000386524.html - accessed 2026-12-06 - manufacturer

[15] Phile-web - HAP-Z1ES review, page 3 [JA] - https://www.phileweb.com/review/article/201409/08/1344_3.html - accessed 2026-12-06 - press, 2014-09-08

[16] Texas Instruments - PCM1795 - https://www.ti.com/product/PCM1795 - accessed 2026-12-06 - chip manufacturer specifications

[17] Phile-web - TEAC UD-501 announcement [JA] - https://www.phileweb.com/news/audio/201210/18/12633.html - accessed 2026-12-06 - press, 2012-10-18

[18] Sony Help Guide - Oversampling filter settings - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0000627921.html - accessed 2026-12-06 - manufacturer

[19] Sony Help Guide - DSEE - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0000221988.html - accessed 2026-12-06 - manufacturer

[20] Sony Japan - HAP-Z1ES clock phase-noise graph (image) - https://www.sony.jp/products/picture/HAP-Z1ES_004.jpg - accessed 2026-12-06 - manufacturer graph; carrier, instrument and conditions not stated

[21] Stereophile - Eversolo DMP-A6 Master Edition Gen2 measurements - https://www.stereophile.com/content/eversolo-dmp-a6-master-edition-gen2-streaming-da-processor-measurements - accessed 2026-12-06 - third-party measurement, Audio Precision APx555 and SYS2722, software v1.5.75, 2026

[22] Crutchfield - Sony HAP-Z1ES (Internet Archive) - https://web.archive.org/web/20201111184845/https://www.crutchfield.com/S-gsCGgcN75sC/p_158HAPZ1ES/Sony-HAP-Z1ES.html - accessed 2026-12-06 - capture 2020-11-11; 1,998.00 USD, in stock, new; product since discontinued

[23] B&H Photo - Sony HAP-Z1ES (Internet Archive) - https://web.archive.org/web/20210509055033/https://www.bhphotovideo.com/c/product/1033030-REG/sony_hapz1es_hap_z1es_hi_resolution_audio_player.html - accessed 2026-12-06 - capture 2021-05-09; 1,998.00 USD, special order; live page "No Longer Available"

[24] All Elite Audio - Eversolo DMP-A6 Master Edition Gen 2 - https://alleliteaudio.com/products/eversolo-dmp-a6-gen2-master - accessed 2026-12-07 - 1,399.00 USD, in stock

[25] Zidoo shop - Eversolo BTR-12 Bluetooth remote - https://shop.zidoo.tv/products/eversolo-btr-12-bluetooth-remote-for-dmp-a6-dmp-a6-master-eversolo-dmp-serise - accessed 2026-12-07 - 12.00 USD, available

[26] Audiophonics - Eversolo BTR-12 IR/Bluetooth remote - https://www.audiophonics.fr/en/remote-controls-and-receivers/eversolo-btr-12-ir-bluetooth-remote-control-for-dmp-a6-dmp-a6-master-p-17874.html - accessed 2026-12-06 - dealer; compatibility with the DMP-A6 Master Edition Gen 2

[27] Walmart - SanDisk Portable SSD 1TB SDSSDE10-1T00-G25 - https://www.walmart.com/ip/1TB-SANDISK-Portable-Drive-SDSSDE10-1T00-G25/20346907098 - accessed 2026-12-06 - 129.00 USD, sold by Walmart.com

[28] audioNEXT - Eversolo DMP-A6 Master Edition Gen2 user manual (German, PDF) - https://audiowelt.cstatic.com/media/a7/9b/d4/1761316357/Eversolo-DMP-A6-ME-Gen2-Benutzerhandbuch-audioNEXT-2025-1.pdf - accessed 2026-12-06 - distributor manual, 2025

[29] Eversolo Japan - DMP-A6 Master Edition Gen 2 [JA] - https://eversolo.jp/products/dmp-a6-master-gen-2 - accessed 2026-12-06 - manufacturer (Japan)

[30] heimkinowelt - Eversolo DMP-A6 Master Edition Gen2 datasheet (PDF) - https://data.heimkinowelt.at/d/dat/e/eversolo-dmp-a6-gen2-master-dat-a38315.pdf - accessed 2026-12-06 - manufacturer datasheet hosted by a dealer

[31] Sony Japan - notice of Spotify and radiko service end [JA] - https://www.sony.jp/audio/info2/20260513.html - accessed 2026-12-06 - manufacturer

[32] Sony Electronics US - Limited Warranty, ES Products (PDF, Internet Archive) - https://web.archive.org/web/20240613030625/https://www.sony.com/electronics/support/res/manuals/4243/05825aa48d890fea2d1c3dcbe6ca28ad/42433410M.pdf - accessed 2026-12-06 - capture 2024-06-13; card 4-243-341-04; US only

[33] Sony Electronics US - HAP-Z1ES manuals and warranty (Internet Archive) - https://web.archive.org/web/20251021185704/https://www.sony.com/electronics/support/audio-components-hdd-audio-network-audio-players/hap-z1es/manuals - accessed 2026-12-06 - capture 2025-10-21; links the warranty card as "Warranty"

[34] Sony Japan - notice of HAP Music Transfer and HDD Audio Remote end [JA] - https://www.sony.jp/audio/info2/20261201_1.html - accessed 2026-12-06 - manufacturer

[35] Sony Japan - notice of Gracenote service end [JA] - https://www.sony.jp/audio/info2/20261201_2.html - accessed 2026-12-06 - manufacturer

[36] Sony Japan - HAP-Z1ES display free-repair notice [JA] - https://www.sony.jp/audio/info/20160714.html - accessed 2026-12-06 - manufacturer; program ended 2020-07-31

[37] Hifido - Sony HAP-Z1ES sold listing [JA] - https://www.hifido.co.jp/sold/26-51394-24264-00.html - accessed 2026-12-06 - used-equipment dealer; maker maintenance dated 2026-08-28

[38] Sony Help Guide - Notes on the hard disk drive - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0000222021.html - accessed 2026-12-06 - manufacturer

[39] Linn - Technical Specification: Klimax DS/0 - https://docs.linn.co.uk/wiki/index.php/Technical_Specification:Klimax_DS/0 - accessed 2026-12-06 - manufacturer; production July 2007 - March 2011

[40] 9to5Mac - Spotify Connect announcement - https://9to5mac.com/2013/09/03/spotify-connect-offers-airplay-like-wireless-streaming-with-greater-freedom/ - accessed 2026-12-06 - press, 2013-09-03

[41] Sony Help Guide - Number of music files - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0000234305.html - accessed 2026-12-06 - manufacturer

[42] Sony Help Guide - Precautions (heat, placement) - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0000222019.html - accessed 2026-12-06 - manufacturer

[43] Sony Help Guide - USB Digital Output - https://helpguide.sony.net/ha/hapz1es/v1/en/contents/TP0001220509.html - accessed 2026-12-06 - manufacturer; DSD output default, analog output muting

(2026.12.6)
