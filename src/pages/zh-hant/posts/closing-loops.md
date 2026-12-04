---
layout: '@/templates/BasePost.astro'
title: '閉合舊帳（Closing Loops）'
description: '三款橫跨十年的老應用，以及在 AI 程式設計時代重寫它們帶給我的獨立開發體會。'
pubDate: 2026-04-22T00:00:00Z
updatedDate: 2026-12-07T00:00:00Z
updateNote: '補充了幾個月後回頭更新 hw-core 的近況：Opus 5.5 和 Codex Astra 已經強到一個下午就能完成遷移清理，再一個下午就能加上 Ledger 支援。'
imgSrc: '/assets/images/closing-loops.webp'
imgAlt: '發光的同心圓環'
draft: false
lang: 'zh-hant'
---

過去幾週，我一口氣重寫了三款自己的老應用：

- **[GhostTile](https://github.com/hewigovens/ghosttile-cli)**，12 年前寫的，我的第一款商業 Mac 應用
- **[Inspect](https://github.com/hewigovens/inspect)**，10 年前寫的，一款 TLS 憑證檢視工具
- **[Anytime](https://github.com/hewigovens/anytime)**，8 年前寫的，一款時區換算工具

我本來沒打算搞什麼「重寫季」。起初只是想摸一摸當下最前沿的程式設計 Agent 到底能做到什麼程度。平時工作和玩具專案裡我一直在用 Codex 和 Claude，於是想拿自己很久以前寫過、後來大多放著吃灰的真實程式碼來考考它們。

## Anytime

我從最簡單的一個下手。當時給的提示詞非常簡單粗暴：*「用現代 Swift 把這個應用重寫一遍。」* Anytime 足夠小，這招居然真管用。SwiftUI、SPM、順手補上 macOS 支援，直接釋出。枯燥的體力活大部分交給了 Agent，我只負責拍板哪些要保留、哪些要重來。

## Inspect

Inspect 要難一些。將近八年前，我推過一個[舊分支](https://github.com/hewigovens/inspect/tree/feature/network-extension)，想用 packet tunnel 被動監聽其他應用的 TLS 握手，結果一直爛尾。這一次，一個下午就搞定了。

那種感覺很奇妙。談不上驕傲，更像是*再也沒有藉口拖著不做了*。

## GhostTile

最後是 GhostTile，也是我最沒把握能不能重寫的一個。

原版曾是我最喜歡的專案，裡面塞滿了我當年學到的各種 macOS 奇技淫巧：`mach_inject`、XPC helper、類似 fishhook 的符號重繫結、`TransformProcessType`、監聽 Dock、method swizzling。幾乎每個檔案都透著一股「這玩意兒居然還能跑？」的氣息。

現代 macOS 早就不再縱容這類寫法了。SIP、公證（notarization）、Hardened Runtime、Apple Silicon，平台本身讓過去大部分技巧要麼失效、要麼難登大雅之堂。這些年每次動念想復活 GhostTile，誠實的答案都是「請先關掉 SIP 再信任我」，我自己都過不了這一關。

平台其實沒變，真正變了的是 Agent 終於強到可以幫我梳理並驗證現代 macOS 上哪些手段依然可行，通讀舊程式碼判斷哪些值得延續，再圍繞今天的真實約束把其餘部分徹底重建。新版 [GhostTile](https://github.com/hewigovens/ghosttile-cli) 做的依然是非常規的事（預置輔助 dylib、給目標二進位檔打補丁、做 ad-hoc 重簽名），但架構坦蕩，儲存庫完全公開，這感覺舒服多了。如果你對具體細節感興趣，我還寫了一篇更長的[重寫記錄](/zh-hant/posts/rewriting-ghosttile/)。

## 關於獨立開發這件事

這三款應用在商業上都沒怎麼起飛過。GhostTile 離一款真正賣得動的產品最近，但也僅此而已。不過每個專案都讓我學到了實打實的東西（macOS 底層機制、TLS、跨平台 Swift），偶爾還會收到使用者寄信回報 Bug 或提小需求，那始終是釋出軟體最讓人開心的部分。

我現在所處的階段，已經不需要副業專案自負盈虧，它們也因此回歸了本來應有的樣子。儲存庫全部公開，沒有付費牆，沒有啟用碼，也沒有防盜版限制。每個專案下面都放了一個 GitHub Sponsors 按鈕：如果我寫的東西幫到了你、你又願意請杯咖啡，很開心；不贊助也完全沒關係。我給自己定的「宏偉目標」是每月 100 到 200 美元，剛好夠覆蓋我的 AI 訂閱費。這大概是一句非常 2026 年的話，寫出來我自己都很喜歡。

真正的回報，依然是聽到有人在認真用它。

## 笨辦法依然有效

有本書叫 *Learn Python the Hard Way*（《笨辦法學 Python》），這個書名在我腦子裡留了很多年。當年獨立開發者的本能跟它如出一轍：自己動手寫，搞懂每一行，一遍遍重造輪子，直到磨出自己的品味。能不引庫就不引庫，幾乎是一種原則。

如今動機變了，但方法依然成立。Agent 幾乎能為任何需求寫出像模像樣的程式碼，這也意味著，你沒親手寫過的程式碼會悄悄塞滿整個專案，而你腦子裡其實一無所知。從零開始親手建構，是對抗這種失控最直接的防線，防的是那些你除錯不動的垃圾程式碼、不屬於你的抽象，以及壓根沒進過你腦子的知識。

於是我的預設策略反過來了。我不再出於原則把所有東西都手寫一遍，而是挑出*一件我真正想搞懂的東西*從零開始做；至於我已經熟門熟路的其餘部分，就痛快交給 Agent。

眼下最硬核的實踐是 [hw-core](https://github.com/hewigovens/hw-core)，這是我最刻意堅持「親手造一遍，知識才真正長在腦子裡」的專案。不過即便在這裡，邊界也在不斷移動：當初實現 Trezor 協定時，我用的也是模型，但那會兒的模型還不夠強，一路 debug 得非常吃力。幾個月後我重新翻出這個專案時，發現前沿模型的進步快得離譜：Opus 5.5 和 Codex Astra 已經強到一個下午就幫我把自己手搓的 Rust THP（Trezor Host Protocol）協定堆疊遷移到了 Trezor 官方的 Rust 實現（我剛開始做 hw-core 時它還不存在），順手完成了程式碼清理，緊接著又用另一個下午直接補上了 Ledger 支援。

[JayJay](https://github.com/hewigovens/jayjay) 則是同一種本能的另一個版本：一個用 Rust 和 SwiftUI 寫的 [Jujutsu](https://github.com/jj-vcs/jj) 原生 macOS 客戶端。Rust 和 SwiftUI 我本來就很愛（我還專門[寫過一篇長文](/zh-hant/posts/native-obsession/)聊為什麼它們是原生的絕配），對我來說真正陌生的是 jj 本身。所以從零寫一個 JayJay，就成了真正吃透 jj 最直接的路。

重寫舊作是為了給過去畫上句號；動手造新東西，則是為了開啟新的循環。

---

題圖來源：<a href="https://unsplash.com/@pixelprovibes">PixelPro Vibes</a> / <a href="https://unsplash.com/photos/FpC3XIFM2Bg">Unsplash</a>
