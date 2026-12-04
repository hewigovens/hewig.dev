---
layout: '@/templates/BasePost.astro'
title: '闭合旧账（Closing Loops）'
description: '三款横跨十年的老应用，以及在 AI 编程时代重写它们带给我的独立开发体会。'
pubDate: 2026-04-22T00:00:00Z
updatedDate: 2026-12-07T00:00:00Z
updateNote: '补充了几个月后回头更新 hw-core 的近况：Opus 5.5 和 Codex Astra 已经强到一个下午就能完成迁移清理，再一个下午就能加上 Ledger 支持。'
imgSrc: '/assets/images/closing-loops.webp'
imgAlt: '发光的同心圆环'
draft: false
lang: 'zh'
---

过去几周，我一口气重写了三款自己的老应用：

- **[GhostTile](https://github.com/hewigovens/ghosttile-cli)**，12 年前写的，我的第一款商业 Mac 应用
- **[Inspect](https://github.com/hewigovens/inspect)**，10 年前写的，一款 TLS 证书查看工具
- **[Anytime](https://github.com/hewigovens/anytime)**，8 年前写的，一款时区换算工具

我本来没打算搞什么“重写季”。起初只是想摸一摸当下最前沿的编程 Agent 到底能做到什么程度。平时工作和玩具项目里我一直在用 Codex 和 Claude，于是想拿自己很久以前写过、后来大多放着吃灰的真实代码来考考它们。

## Anytime

我从最简单的一个下手。当时给的提示词非常简单粗暴：*“用现代 Swift 把这个应用重写一遍。”* Anytime 足够小，这招居然真管用。SwiftUI、SPM、顺手补上 macOS 支持，直接发布。枯燥的体力活大部分交给了 Agent，我只负责拍板哪些要保留、哪些要重来。

## Inspect

Inspect 要难一些。将近八年前，我推过一个[旧分支](https://github.com/hewigovens/inspect/tree/feature/network-extension)，想用 packet tunnel 被动监听其他应用的 TLS 握手，结果一直烂尾。这一次，一个下午就搞定了。

那种感觉很奇妙。谈不上骄傲，更像是*再也没有借口拖着不做了*。

## GhostTile

最后是 GhostTile，也是我最没把握能不能重写的一个。

原版曾是我最喜欢的项目，里面塞满了我当年学到的各种 macOS 奇技淫巧：`mach_inject`、XPC helper、类似 fishhook 的符号重绑定、`TransformProcessType`、监听 Dock、method swizzling。几乎每个文件都透着一股“这玩意儿居然还能跑？”的气息。

现代 macOS 早就不再纵容这类写法了。SIP、公证（notarization）、Hardened Runtime、Apple Silicon，平台本身让过去大部分技巧要么失效、要么难登大雅之堂。这些年每次动念想复活 GhostTile，诚实的答案都是“请先关掉 SIP 再信任我”，我自己都过不了这一关。

平台其实没变，真正变了的是 Agent 终于强到可以帮我梳理并验证现代 macOS 上哪些手段依然可行，通读旧代码判断哪些值得延续，再围绕今天的真实约束把其余部分彻底重建。新版 [GhostTile](https://github.com/hewigovens/ghosttile-cli) 做的依然是非常规的事（预置辅助 dylib、给目标二进制打补丁、做 ad-hoc 重签名），但架构坦荡，仓库完全公开，这感觉舒服多了。如果你对具体细节感兴趣，我还写了一篇更长的[重写记录](/zh/posts/rewriting-ghosttile/)。

## 关于独立开发这件事

这三款应用在商业上都没怎么起飞过。GhostTile 离一款真正卖得动的产品最近，但也仅此而已。不过每个项目都让我学到了实打实的东西（macOS 底层机制、TLS、跨平台 Swift），偶尔还会收到用户发邮件报 Bug 或提小需求，那始终是发布软件最让人开心的部分。

我现在所处的阶段，已经不需要副业项目自负盈亏，它们也因此回归了本来应有的样子。仓库全部公开，没有付费墙，没有激活码，也没有防盗版限制。每个项目下面都放了一个 GitHub Sponsors 按钮：如果我写的东西帮到了你、你又愿意请杯咖啡，很开心；不赞助也完全没关系。我给自己定的“宏伟目标”是每月 100 到 200 美元，刚好够覆盖我的 AI 订阅费。这大概是一句非常 2026 年的话，写出来我自己都很喜欢。

真正的回报，依然是听到有人在认真用它。

## 笨办法依然有效

有本书叫 *Learn Python the Hard Way*（《笨办法学 Python》），这个书名在我脑子里留了很多年。当年独立开发者的本能跟它如出一辙：自己动手写，搞懂每一行，一遍遍重造轮子，直到磨出自己的品味。能不引库就不引库，几乎是一种原则。

如今动机变了，但方法依然成立。Agent 几乎能为任何需求写出像模像样的代码，这也意味着，你没亲手写过的代码会悄悄塞满整个项目，而你脑子里其实一无所知。从零开始亲手构建，是对抗这种失控最直接的防线，防的是那些你调试不动的垃圾代码、不属于你的抽象，以及压根没进过你脑子的知识。

于是我的默认策略反过来了。我不再出于原则把所有东西都手写一遍，而是挑出*一件我真正想搞懂的东西*从零开始做；至于我已经熟门熟路的其余部分，就痛快交给 Agent。

眼下最硬核的实践是 [hw-core](https://github.com/hewigovens/hw-core)，这是我最刻意坚持“亲手造一遍，知识才真正长在脑子里”的项目。不过即便在这里，边界也在不断移动：当初实现 Trezor 协议时，我用的也是模型，但那会儿的模型还不够强，一路 debug 得非常吃力。几个月后我重新翻出这个项目时，发现前沿模型的进步快得离谱：Opus 5.5 和 Codex Astra 已经强到一个下午就帮我把自己手搓的 Rust THP（Trezor Host Protocol）协议栈迁移到了 Trezor 官方的 Rust 实现（我刚开始做 hw-core 时它还不存在），顺手完成了代码清理，紧接着又用另一个下午直接补上了 Ledger 支持。

[JayJay](https://github.com/hewigovens/jayjay) 则是同一种本能的另一个版本：一个用 Rust 和 SwiftUI 写的 [Jujutsu](https://github.com/jj-vcs/jj) 原生 macOS 客户端。Rust 和 SwiftUI 我本来就很爱（我还专门[写过一篇长文](/zh/posts/native-obsession/)聊为什么它们是原生的绝配），对我来说真正陌生的是 jj 本身。所以从零写一个 JayJay，就成了真正吃透 jj 最直接的路。

重写旧作是为了给过去画上句号；动手造新东西，则是为了打开新的循环。

---

题图来源：<a href="https://unsplash.com/@pixelprovibes">PixelPro Vibes</a> / <a href="https://unsplash.com/photos/FpC3XIFM2Bg">Unsplash</a>
