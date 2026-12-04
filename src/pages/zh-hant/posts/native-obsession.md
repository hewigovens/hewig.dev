---
layout: '@/templates/BasePost.astro'
title: '原生執念（Native Obsession）'
description: '「原生」遠不只是行銷術語：從硬體、雲、加密到 AI，把預設環境當成一等公民到底意味著什麼，又能帶來哪些長期複利。'
pubDate: 2025-06-04T00:00:00Z
updatedDate: 2026-12-07T00:00:00Z
updateNote: '結合程式設計 Agent 時代更新了 AI Native 範例（Codex、Claude Code、Gemini），並補充了對 GPUI、Rune、MyGo、Telegram Loom、Native Shell 等新一代 UI 框架的討論。'
imgSrc: '/assets/images/native-concept.webp'
imgAlt: '原生概念示意圖'
draft: false
lang: 'zh-hant'
---

> 「原生（Native）」遠不只是行銷話術。當你把預設執行環境當作一等公民來對待，收穫的是效能、體驗，以及更快的演化速度。本文與 ChatGPT 共同整理，從詞源出發，梳理「原生」在計算、雲、加密和 AI 中的演進脈絡。

## 詞源

- **Native** 源自拉丁語 *nativus*，意為「與生俱來的」或「本土生長的」。
- 1964 年，IBM System/360 用 **native mode** 來指代直接執行 CPU 指令、而非透過模擬執行。從那時起，「原生」就成了效能與正統體驗的代名詞。

## 計算中的三層「原生」

| 層級 | 判據 | 價值 | 原生 ✅ | 非原生 ❌ |
| --- | --- | --- | --- | --- |
| CPU / 程式碼 | 編譯產物直接是目標架構的機器碼，無需直譯器或動態轉譯 | 極致效能與能效 | C/C++ → x86-64 ELF；Rust → ARM64 Mach-O | Java 位元組碼（JVM）；WebAssembly（需要執行時） |
| OS / API | 直接呼叫官方平台 ABI/SDK，系統呼叫零橋接 | 完整權限與最佳功耗 | iOS Swift/Objective-C；Windows WinUI 3 | Electron（Node ↔ C++ 橋接）；React Native JS 側 |
| UI / UX | 控制元件、互動與主題遵循平台人機介面規範（HIG） | 順手熟悉與完整無障礙支援 | SwiftUI / AppKit 控制元件；原生檢視 DSL（Telegram Loom） | Flutter / GPUI / Rune 自繪元件；套殼 WebView |

### 常見術語與爭議

| 術語 | 通常含義 | 爭議點 |
| --- | --- | --- |
| **native code** | 機器碼 | JIT 產出的機器碼算不算？它依然依賴 VM 的生命週期。 |
| **native app** | 官方 SDK + 原生 UI | Electron AOT 編譯到機器碼效能不錯，但 UI 依然不是原生的。 |
| **native interface (JNI/NDK)** | 託管程式碼與原生程式碼的橋接層 | 只是半原生，仍受 GC 與 VM 約束。 |
| **near-native / class-native** | 接近原生的效能 | 缺乏明確標準的行銷詞彙。 |
| **GPU 自繪框架（GPUI、Rune、[MyGo](https://mygo.run/)）** | 編譯為原生機器碼，在 GPU（Metal、Vulkan、Direct3D）上自繪控制元件 | 在 CPU/GPU 層絕對是原生效能，但在 UI/UX 層依然是非原生：輸入法（IME）、無障礙、文字選取與平台互動細節都得自己重造一遍。 |
| **原生檢視 DSL / 橋接（Telegram Loom、[Native Shell](https://nsh.dev/)）** | 將自訂 DSL 或語言對映到各平台真正的檢視（AppKit、UIKit、GTK、Win32） | 思路更接近 React Native 而非自繪畫布：UI/UX 層是真原生（HIG、輸入法、無障礙天然可用），代價是仍隔著一層 DSL/橋接。 |

### 新浪潮：GPUI、Rune、MyGo、Telegram Loom 與 Native Shell

進入程式設計 Agent 時代後，造一套新 UI 框架不再是只有大廠才玩得起的多年工程。近期湧現的新框架，放進上面的三層座標系裡，其實可以清楚分成兩大陣營：

- **GPU 自繪畫布（GPUI、Rune、MyGo）**：編譯成原生機器碼，直接在 GPU 上自繪控制元件；[MyGo](https://mygo.run/) 則把同樣的思路帶到了 Go。它們是 **CPU 原生、很大程度上也是 OS 原生，但不是 UI 原生**。它們能輕鬆跑滿 120 幀、告別 Electron 的記憶體膨脹，但中日韓輸入法（IME）、VoiceOver 無障礙、原生文字選取和系統互動習慣都得自己一個個補齊。
- **原生檢視驅動的 DSL（Telegram Loom、Native Shell）**：架構思路更接近 React Native，把自訂 DSL 編譯或對映到各平台真正的控制元件上。Telegram 的 Loom 面向 AppKit / SwiftUI（目前還不跨平台）；[Native Shell](https://nsh.dev/) 則把 TSX 或 Rust 對映到 AppKit、UIKit、GTK 4、Win32 和 Android 檢視。無論哪種，系統控制元件、輸入法和無障礙都開箱即用，換取原生質感的是中間那一層 DSL 或橋接。

效能這件事同樣沒有免費午餐：**帳總是要還的，要麼在編譯期付（像 Rust 那樣），要麼在執行期付（透過橋接層、VM 或直譯器）**。這也是為什麼即便你很喜歡 Rust，在 macOS 上用 Rust 核心 + SwiftUI、而在缺乏統一原生 UI 框架的平台（比如 Linux）上用 GPUI，往往才是最誠實的取捨。

## Cloud Native：把雲當作預設執行時

| 維度 | 判據 | 原生 ✅ | 非原生 ❌ |
| --- | --- | --- | --- |
| 應用架構 | 微服務或無伺服器函式，每個服務獨立擴縮容與容錯 | Netflix 微服務；Cloudflare Workers 邊緣原生服務 | 直接把 Spring Boot 單體 WAR 丟上 EC2 |
| 執行單元 | 容器、微虛擬機器或 Isolate，毫秒/秒級啟動、宣告式排程 | Cloudflare Workers / Durable Objects；Firecracker microVM（Fly.io）；AWS Lambda；Karpenter | 固定規格虛擬機器；手動跑 Ansible |
| 基礎設施 | 不可變映像 + IaC，透過 GitOps 一鍵重建 | Terraform / OpenTofu + ArgoCD；Pulumi 基礎設施即程式碼 | 控制台手動點按鈕；SSH 上去改設定 |
| 交付與運維 | CI/CD 觸發釋出，具備可觀測閉環 | GitHub Actions → Argo Rollouts；OpenTelemetry + Prometheus + Grafana | 週末停機維護視窗；`ssh tail` 翻日誌 |
| 彈性與安全 | 水平擴展 + 零信任策略 | GKE Autopilot + OPA；Cilium（eBPF）mTLS | 固定容量 + 防火牆白名單 |

只要整條鏈路裡還有環節依賴手工操作或固定資源，它就只是 **cloud-enabled（上雲）**，而不是真正的 **cloud-native（雲原生）**。

## Crypto Native：以鏈上為家

| 維度 | 判據 | 原生 ✅ | 非原生 ❌ |
| --- | --- | --- | --- |
| 資產原生 | 價值以鏈上代幣計價並在鏈上結算 | BTC、ETH、SOL、Uniswap LP 部位 | RWA：代幣化股票或美債仍依賴線下託管與法律清算 |
| 邏輯原生 | 智慧合約或鏈上引擎透明執行業務規則 | Uniswap v4、Aave V3、Hyperliquid 鏈上訂單簿 | 中心化交易所撮合，再批次上鏈結算 |
| 治理原生 | DAO 在鏈上投票調整參數或升級合約 | ENS DAO、Aave Governance（鏈上時間鎖自動執行） | 基金會線下投票，鏈上只做結果存證 |

## AI Native：模型驅動的閉環系統

| 維度 | 判據 | 原生 ✅ | 非原生 ❌ |
| --- | --- | --- | --- |
| 資料閉環 | 資料 → 訓練 → 部署的循環內嵌在產品中，模型持續改進 | 帶評測與回饋閉環的程式設計 Agent；TikTok 即時回饋推薦 | 一年匯出一次日誌交給第三方離線訓練 |
| AI 優先體驗 | 互動核心圍繞自主執行、對話與生成展開 | Codex、Claude Code、Gemini | 在 Office / Notion 角落硬塞一個「AI 總結」按鈕 |
| LLMOps / 評測閉環 | 自動化評測集、全鏈路追蹤、模型灰度路由與迴歸告警 | 持續基準評測 + 模型影子/灰度釋出 + 基於 Trace 驅動的提示詞與工具迭代 | 在生產環境手動改 Prompt，或把 `.pt` 檔案傳上 S3 再重啟服務 |

## 為什麼我對「原生」有執念？

- **長期視角**：原生架構膠水層最少，能把底層能力榨到極致，帶來更低的長期執行成本和更高的演化上限。
- **心智極簡**：離預設環境越近，需要維護的抽象層就越少，個人和團隊的認知負擔都會輕很多。
- **一種生活隱喻**：技術選型其實很像人生選擇，與其不停打補丁、做妥協，不如從一開始就和所處的環境深度耦合，擁抱它的原生土壤。

對原生的執念並不是排斥跨平台或橋接方案。它只是在提醒我們：每當追求長期複利時，不妨先問自己一句：**這件事，能不能做成原生的？**
