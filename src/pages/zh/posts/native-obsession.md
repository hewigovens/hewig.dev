---
layout: '@/templates/BasePost.astro'
title: '原生执念（Native Obsession）'
description: '“原生”远不只是营销术语：从硬件、云、加密到 AI，把默认环境当成一等公民到底意味着什么，又能带来哪些长期复利。'
pubDate: 2025-06-04T00:00:00Z
updatedDate: 2026-12-07T00:00:00Z
updateNote: '结合编程 Agent 时代更新了 AI Native 示例（Codex、Claude Code、Gemini），并补充了对 GPUI、Rune、MyGo、Telegram Loom、Native Shell 等新一代 UI 框架的讨论。'
imgSrc: '/assets/images/native-concept.webp'
imgAlt: '原生概念示意图'
draft: false
lang: 'zh'
---

> “原生（Native）”远不只是营销话术。当你把默认运行环境当作一等公民来对待，收获的是性能、体验，以及更快的演化速度。本文与 ChatGPT 共同整理，从词源出发，梳理“原生”在计算、云、加密和 AI 中的演进脉络。

## 词源

- **Native** 源自拉丁语 *nativus*，意为“与生俱来的”或“本土生长的”。
- 1964 年，IBM System/360 用 **native mode** 来指代直接执行 CPU 指令、而非通过模拟运行。从那时起，“原生”就成了性能与正统体验的代名词。

## 计算中的三层“原生”

| 层级 | 判据 | 价值 | 原生 ✅ | 非原生 ❌ |
| --- | --- | --- | --- | --- |
| CPU / 代码 | 编译产物直接是目标架构的机器码，无需解释器或动态转译 | 极致性能与能效 | C/C++ → x86-64 ELF；Rust → ARM64 Mach-O | Java 字节码（JVM）；WebAssembly（需要运行时） |
| OS / API | 直接调用官方平台 ABI/SDK，系统调用零桥接 | 完整权限与最佳功耗 | iOS Swift/Objective-C；Windows WinUI 3 | Electron（Node ↔ C++ 桥接）；React Native JS 侧 |
| UI / UX | 控件、交互与主题遵循平台人机界面规范（HIG） | 顺手熟悉与完整无障碍支持 | SwiftUI / AppKit 控件；原生视图 DSL（Telegram Loom） | Flutter / GPUI / Rune 自绘组件；套壳 WebView |

### 常见术语与争议

| 术语 | 通常含义 | 争议点 |
| --- | --- | --- |
| **native code** | 机器码 | JIT 产出的机器码算不算？它依然依赖 VM 的生命周期。 |
| **native app** | 官方 SDK + 原生 UI | Electron AOT 编译到机器码性能不错，但 UI 依然不是原生的。 |
| **native interface (JNI/NDK)** | 托管代码与原生代码的桥接层 | 只是半原生，仍受 GC 与 VM 约束。 |
| **near-native / class-native** | 接近原生的性能 | 缺乏明确标准的营销词汇。 |
| **GPU 自绘框架（GPUI、Rune、[MyGo](https://mygo.run/)）** | 编译为原生机器码，在 GPU（Metal、Vulkan、Direct3D）上自绘控件 | 在 CPU/GPU 层绝对是原生性能，但在 UI/UX 层依然是非原生：输入法（IME）、无障碍、文本选择与平台交互细节都得自己重造一遍。 |
| **原生视图 DSL / 桥接（Telegram Loom、[Native Shell](https://nsh.dev/)）** | 将自定义 DSL 或语言映射到各平台真正的视图（AppKit、UIKit、GTK、Win32） | 思路更接近 React Native 而非自绘画布：UI/UX 层是真原生（HIG、输入法、无障碍天然可用），代价是仍隔着一层 DSL/桥接。 |

### 新浪潮：GPUI、Rune、MyGo、Telegram Loom 与 Native Shell

进入编程 Agent 时代后，造一套新 UI 框架不再是只有大厂才玩得起的多年工程。近期涌现的新框架，放进上面的三层坐标系里，其实可以清楚分成两大阵营：

- **GPU 自绘画布（GPUI、Rune、MyGo）**：编译成原生机器码，直接在 GPU 上自绘控件；[MyGo](https://mygo.run/) 则把同样的思路带到了 Go。它们是 **CPU 原生、很大程度上也是 OS 原生，但不是 UI 原生**。它们能轻松跑满 120 帧、告别 Electron 的内存膨胀，但中日韩输入法（IME）、VoiceOver 无障碍、原生文本选区和系统交互习惯都得自己一个个补齐。
- **原生视图驱动的 DSL（Telegram Loom、Native Shell）**：架构思路更接近 React Native，把自定义 DSL 编译或映射到各平台真正的控件上。Telegram 的 Loom 面向 AppKit / SwiftUI（目前还不跨平台）；[Native Shell](https://nsh.dev/) 则把 TSX 或 Rust 映射到 AppKit、UIKit、GTK 4、Win32 和 Android 视图。无论哪种，系统控件、输入法和无障碍都开箱即用，换取原生质感的是中间那一层 DSL 或桥接。

性能这件事同样没有免费午餐：**账总是要还的，要么在编译期付（像 Rust 那样），要么在运行期付（通过桥接层、VM 或解释器）**。这也是为什么即便你很喜欢 Rust，在 macOS 上用 Rust 核心 + SwiftUI、而在缺乏统一原生 UI 框架的平台（比如 Linux）上用 GPUI，往往才是最诚实的取舍。

## Cloud Native：把云当作默认运行时

| 维度 | 判据 | 原生 ✅ | 非原生 ❌ |
| --- | --- | --- | --- |
| 应用架构 | 微服务或无服务器函数，每个服务独立扩缩容与容错 | Netflix 微服务；Cloudflare Workers 边缘原生服务 | 直接把 Spring Boot 单体 WAR 丢上 EC2 |
| 运行单元 | 容器、微虚拟机或 Isolate，毫秒/秒级启动、声明式调度 | Cloudflare Workers / Durable Objects；Firecracker microVM（Fly.io）；AWS Lambda；Karpenter | 固定规格虚拟机；手动跑 Ansible |
| 基础设施 | 不可变镜像 + IaC，通过 GitOps 一键重建 | Terraform / OpenTofu + ArgoCD；Pulumi 基础设施即代码 | 控制台手动点按钮；SSH 上去改配置 |
| 交付与运维 | CI/CD 触发发布，具备可观测闭环 | GitHub Actions → Argo Rollouts；OpenTelemetry + Prometheus + Grafana | 周末停机维护窗口；`ssh tail` 翻日志 |
| 弹性与安全 | 水平扩展 + 零信任策略 | GKE Autopilot + OPA；Cilium（eBPF）mTLS | 固定容量 + 防火墙白名单 |

只要整条链路里还有环节依赖手工操作或固定资源，它就只是 **cloud-enabled（上云）**，而不是真正的 **cloud-native（云原生）**。

## Crypto Native：以链上为家

| 维度 | 判据 | 原生 ✅ | 非原生 ❌ |
| --- | --- | --- | --- |
| 资产原生 | 价值以链上代币计价并在链上结算 | BTC、ETH、SOL、Uniswap LP 头寸 | RWA：代币化股票或美债仍依赖线下托管与法律清算 |
| 逻辑原生 | 智能合约或链上引擎透明执行业务规则 | Uniswap v4、Aave V3、Hyperliquid 链上订单簿 | 中心化交易所撮合，再批量上链结算 |
| 治理原生 | DAO 在链上投票调整参数或升级合约 | ENS DAO、Aave Governance（链上时间锁自动执行） | 基金会线下投票，链上只做结果存证 |

## AI Native：模型驱动的闭环系统

| 维度 | 判据 | 原生 ✅ | 非原生 ❌ |
| --- | --- | --- | --- |
| 数据闭环 | 数据 → 训练 → 部署的循环内嵌在产品中，模型持续改进 | 带评测与反馈闭环的编程 Agent；TikTok 即时反馈推荐 | 一年导出一次日志交给第三方离线训练 |
| AI 优先体验 | 交互核心围绕自主执行、对话与生成展开 | Codex、Claude Code、Gemini | 在 Office / Notion 角落硬塞一个“AI 总结”按钮 |
| LLMOps / 评测闭环 | 自动化评测集、全链路追踪、模型灰度路由与回归告警 | 持续基准评测 + 模型影子/灰度发布 + 基于 Trace 驱动的提示词与工具迭代 | 在生产环境手动改 Prompt，或把 `.pt` 文件传上 S3 再重启服务 |

## 为什么我对“原生”有执念？

- **长期视角**：原生架构胶水层最少，能把底层能力榨到极致，带来更低的长期运行成本和更高的演化上限。
- **心智极简**：离默认环境越近，需要维护的抽象层就越少，个人和团队的认知负担都会轻很多。
- **一种生活隐喻**：技术选型其实很像人生选择，与其不停打补丁、做妥协，不如从一开始就和所处的环境深度耦合，拥抱它的原生土壤。

对原生的执念并不是排斥跨平台或桥接方案。它只是在提醒我们：每当追求长期复利时，不妨先问自己一句：**这件事，能不能做成原生的？**
