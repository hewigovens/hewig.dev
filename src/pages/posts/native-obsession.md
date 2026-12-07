---
layout: '@/templates/BasePost.astro'
title: 'Native Obsession'
description: 'Native is more than a marketing term: what it means to treat the default environment as first-class, from hardware to cloud, crypto and AI — and the long-term compounding it brings.'
pubDate: 2025-06-04T00:00:00Z
updatedDate: 2026-12-07T00:00:00Z
updateNote: 'Refreshed the AI Native examples for the coding-agent era (Codex, Claude Code, Gemini) and added a discussion of the new wave of UI frameworks (GPUI, Rune, MyGo, Telegram Loom, Native Shell).'
imgSrc: '/assets/images/native-concept.webp'
imgAlt: 'Native concept image'
---

> "Native" is more than a marketing term. When you treat the default environment as a first-class citizen, you gain in performance, user experience, and the speed of evolution. This post, co-created with ChatGPT, traces native from its roots through computing, cloud, crypto, and AI.

## Etymology

- **Native** comes from the Latin *nativus*, meaning "innate" or "born locally".
- In 1964 IBM System/360 used **native mode** to describe running CPU instructions directly instead of emulation. Since then, "native" has been synonymous with performance and authenticity.

## Three Layers of "Native" in Computing

| Layer    | Criteria                                                                    | Value                     | Native ✅                                  | Non Native ❌                                    |
|---------|----------------------------------------------------------------------------|---------------------------|--------------------------------------------|--------------------------------------------------|
| CPU / Code | Compiled output is target ISA machine code; no interpreter or dynamic translation | Maximum performance and efficiency | C/C++ → x86‑64 ELF; Rust → ARM64 Mach‑O    | Java byte‑code (JVM); WebAssembly (needs runtime) |
| OS / API | Uses official platform ABI/SDK; zero bridging for system calls | Full privileges and best power usage | iOS Swift/Objective‑C; Windows WinUI 3       | Electron (Node ↔ C++ bridge); React Native JS side |
| UI / UX  | Controls, interactions, and themes follow platform HIG | Familiarity and full accessibility | SwiftUI/AppKit controls; native-view DSLs (Telegram Loom) | Flutter / GPUI / Rune custom-rendered widgets; WebView wrapping a webpage |

### Common Terms and Their Contention

| Term                      | Usual Meaning            | Controversy |
|--------------------------|-------------------------|-------------|
| **native code**          | Machine code             | Does JIT output count? It still depends on the VM lifecycle. |
| **native app**           | Official SDK + native UI | Electron AOT to machine code performs fine, but the UI is not native. |
| **native interface (JNI/NDK)** | Bridge between managed and native code | Only partly native; still affected by GC/VM. |
| **near-native / class-native** | Performance close to native | Marketing buzzword without a clear standard. |
| **GPU-rendered UI (GPUI, Rune, [MyGo](https://mygo.run/))** | Compiles to native code and draws its own widgets on the GPU (Metal, Vulkan, Direct3D) | Fast as native at the CPU/GPU layer, yet still non-native at the UI/UX layer: IME, accessibility, text selection, and platform interaction details all have to be rebuilt by hand. |
| **Native-view DSLs / bridges (Telegram Loom, [Native Shell](https://nsh.dev/))** | Maps a custom DSL or language onto each platform's real views (AppKit, UIKit, GTK, Win32) | Closer to React Native's model than a custom canvas: genuinely native at the UI/UX layer (HIG, IME, accessibility come for free), though still mediated by a DSL/bridge layer. |

### The New Wave: GPUI, Rune, MyGo, Telegram Loom, and Native Shell

In the coding-agent era, writing a new UI framework is no longer a multi-year project only big companies can afford. A wave of new engines has sprung up, and they split cleanly into two camps under the three-layer lens:

- **GPU-rendered custom canvases (GPUI, Rune, MyGo):** They compile to native machine code and draw their own widgets directly on the GPU; [MyGo](https://mygo.run/) brings the same approach to Go. They are **CPU-native and mostly OS-native, but not UI-native** — hitting 120fps with zero Electron bloat, yet having to re-implement CJK input methods (IME), VoiceOver accessibility, native text selection, and system conventions by hand.
- **Native-view-backed DSLs (Telegram's Loom, Native Shell):** Closer in architecture to React Native, they compile or bridge a custom DSL onto real platform views. Telegram's Loom targets AppKit and SwiftUI (not cross-platform yet); [Native Shell](https://nsh.dev/) maps TSX or Rust onto AppKit, UIKit, GTK 4, Win32, and Android views. Either way, platform controls, IME, and accessibility work out of the box, trading a thin DSL/bridge layer for native fidelity.

There is no free lunch on performance either: **you always pay the bill somewhere — either at build time (like Rust) or at runtime (through a bridge, VM, or interpreter)**. That is why, even though I love Rust, I still stick with a Rust core plus SwiftUI on macOS, and leave GPUI for platforms without a single native UI toolkit (like Linux).

## Cloud Native: Making the Cloud the Default Runtime

| Level        | Criteria                                             | Native ✅                                            | Non-native ❌ |
|-------------|------------------------------------------------------|----------------------------------------------------------------|-------------------|
| Application Architecture | Microservices or functions; each service scales and fails independently | Netflix microservices; Cloudflare Workers edge-native services | Monolithic Spring Boot WAR directly on EC2 |
| Runtime Unit | Containers, microVMs, or isolates; start in milliseconds/seconds with declarative scheduling | Cloudflare Workers / Durable Objects; Firecracker microVMs (Fly.io); AWS Lambda; Karpenter | Fixed-size VMs; manual Ansible setup |
| Infrastructure | Immutable images + IaC; GitOps can rebuild in one click | Terraform / OpenTofu + ArgoCD; Pulumi as code | Console click‑ops; SSH changes to config files |
| Delivery & Ops | CI/CD triggers deployment; observable feedback loop | GitHub Actions → Argo Rollouts; OpenTelemetry + Prometheus + Grafana | Weekend maintenance windows; `ssh tail` logs |
| Resilience & Security | Horizontal scaling + zero-trust policies | GKE Autopilot + OPA; Cilium (eBPF) mTLS | Fixed capacity + firewall allowlists |

If any link in the chain still relies on manual steps or fixed resources, it is **cloud-enabled** rather than **cloud-native**.

## Crypto Native: On-chain as Home

| Dimension    | Criteria                                             | Native ✅                                           | Non-native ❌ |
|--------------|------------------------------------------------------|-----------------------------------------------------------|-------------------|
| Asset Native | Value is denominated in on-chain tokens and settles on-chain | BTC, ETH, SOL, Uniswap LP positions | RWA: tokenized stocks or T-Bills still rely on off-chain custody and legal clearing |
| Logic Native | Smart contracts or on-chain engines transparently enforce business rules | Uniswap v4; Aave V3; Hyperliquid on-chain orderbook | Centralized exchange matching with batch settlements on chain |
| Governance Native | DAO votes on-chain to adjust parameters or upgrade contracts | ENS DAO; Aave Governance (on-chain timelock execution) | Foundation votes offline with on-chain execution merely recorded |


## AI Native: Model-Driven Closed-Loop Systems

| Dimension      | Criteria                                                       | Native ✅                                           | Non-native ❌ |
|---------------|---------------------------------------------------------------|-----------------------------------------------------------|-------------------|
| Data Loop     | Data → eval → iterate loop embedded in the product; the model and system keep improving themselves | Coding agents with eval & feedback loops; TikTok immediate feedback recommendation | Exporting logs once a year for third-party offline training |
| AI-first Experience | Interaction centers on autonomous execution, conversation, or generation | Codex; Claude Code; Gemini | Office/Notion with an "AI summary" button slapped on |
| LLMOps / Eval Lifecycle | Automated eval suites, tracing, canary model routing, regression alerts | Continuous benchmark evals + shadow/canary model rollouts + trace-driven prompt/tool iteration | Manually tweaking prompts in production, or uploading `.pt` files to S3 and restarting the service |

## Why the Fascination with Native?

- **Long-term view**: Native architectures maximize underlying capabilities with fewer layers of glue, leading to lower run costs and a higher ceiling for evolution.
- **Mental simplicity**: The closer you are to the default, the fewer abstractions you maintain, lightening the cognitive load for individuals and teams.
- **A life metaphor**: Technology choices are like life plans—rather than patching and compromising, deeply couple with your environment and embrace the native habitat from the start.

Being obsessed with native does not mean rejecting cross-platform or bridging solutions. When you want long-term compounding, ask first: **Can we make it native?**
