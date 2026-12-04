import type { Locale } from '@/i18n/utils';

export type ProjectCategory = 'rust' | 'macos' | 'ios' | 'web' | 'fonts' | 'contributions';

export type ProjectLink =
  | { kind: 'internal'; path: string }
  | { kind: 'external'; url: string };

export type LocalizedText = Record<Locale, string>;

export type ProjectEntry = {
  name: string;
  description: LocalizedText;
  img: { src: string; alt: string; compact?: boolean };
  category: ProjectCategory;
  tags: string[];
  link: ProjectLink;
};

export const categoryLabels: Record<Locale, Record<ProjectCategory, string>> = {
  en: {
    rust: 'Rust libraries & tools',
    macos: 'macOS apps',
    ios: 'iOS apps',
    web: 'Web apps',
    fonts: 'Fonts',
    contributions: 'Open source contributions',
  },
  zh: {
    rust: 'Rust 库与工具',
    macos: 'macOS 应用',
    ios: 'iOS 应用',
    web: 'Web 应用',
    fonts: '字体',
    contributions: '开源贡献',
  },
  'zh-hant': {
    rust: 'Rust 函式庫與工具',
    macos: 'macOS 應用',
    ios: 'iOS 應用',
    web: 'Web 應用',
    fonts: '字型',
    contributions: '開源貢獻',
  },
  ja: {
    rust: 'Rust ライブラリ・ツール',
    macos: 'macOS アプリ',
    ios: 'iOS アプリ',
    web: 'Web アプリ',
    fonts: 'フォント',
    contributions: 'オープンソース貢献',
  },
};

export const categoryOrder: ProjectCategory[] = [
  'rust',
  'macos',
  'ios',
  'web',
  'fonts',
  'contributions',
];

/** Resolve a ProjectLink to a plain URL string. */
export function resolveLink(entry: ProjectEntry): string {
  return entry.link.kind === 'internal' ? entry.link.path : entry.link.url;
}

/**
 * All projects. Array order = recency (newest first) for the home page.
 * The `category` field drives grouping on the All Projects page.
 */
export const projects: ProjectEntry[] = [
  {
    name: 'JayJay',
    description: {
      en: 'A native macOS GUI for Jujutsu (jj) with a DAG, side-by-side diffs, interdiff, and conflict resolution. Built with Rust and SwiftUI.',
      zh: '用 Rust 与 SwiftUI 打造的原生 macOS Jujutsu (jj) 客户端，提供提交 DAG、并排 Diff、Interdiff 与冲突解决体验。',
      'zh-hant': '用 Rust 與 SwiftUI 打造的原生 macOS Jujutsu (jj) 客戶端，提供提交 DAG、並排 Diff、Interdiff 與衝突解決體驗。',
      ja: 'Rust と SwiftUI で作った Jujutsu (jj) 向けネイティブ macOS GUI。DAG 表示、並列 Diff、Interdiff、コンフリクト解消を備えています。',
    },
    img: { src: '/assets/images/project-jayjay.svg', alt: 'JayJay macOS app', compact: true },
    category: 'macos',
    tags: ['Rust', 'SwiftUI', 'macOS', 'Jujutsu'],
    link: { kind: 'external', url: 'https://jayjay.hewig.dev' },
  },
  {
    name: 'Kaisen',
    description: {
      en: 'A lightweight, pure-Rust all-in-one VPN for iOS, macOS, Android, and Windows — unifying localhost loopback bridging, native Tailscale, HTTP/2 proxy chaining with DoH, and a fast rule engine inside one userspace TUN.',
      zh: '轻量级纯 Rust 跨平台一体化 VPN（支持 iOS、macOS、Android、Windows），在单一用户态 TUN 中统一本地回环调试、原生 Tailscale、HTTP/2 链式代理与 DoH 以及高速分流规则引擎。',
      'zh-hant': '輕量級純 Rust 跨平台一體化 VPN（支援 iOS、macOS、Android、Windows），在單一使用者態 TUN 中統一本機迴環除錯、原生 Tailscale、HTTP/2 鏈式代理與 DoH 以及高速分流規則引擎。',
      ja: 'iOS・macOS・Android・Windows 向けの軽量な純 Rust 製オールインワン VPN。ローカル開発向けループバック、ネイティブ Tailscale、HTTP/2 プロキシチェーン＆DoH、高速ルールエンジンを単一のユーザー空間 TUN に統合。',
    },
    img: { src: '/assets/images/project-cargo.png', alt: 'Kaisen' },
    category: 'rust',
    tags: ['Rust', 'VPN', 'Tailscale', 'Cross Platform'],
    link: { kind: 'external', url: 'https://github.com/hewigovens/kaisen' },
  },
  {
    name: 'Control Room',
    description: {
      en: 'One dashboard for every Claude Code, Codex, Cursor, and Antigravity CLI agent session on your Macs, grouped by project with sessions waiting on you on top — accessible from any Mac or iPhone with push notifications.',
      zh: '集中管理 Mac 上所有 Claude Code、Codex、Cursor 和 Antigravity CLI Agent 会话的控制台，按项目分组并将等待你回复的任务置顶，支持多端访问与手机推送提醒。',
      'zh-hant': '集中管理 Mac 上所有 Claude Code、Codex、Cursor 和 Antigravity CLI Agent 會話的控制台，按專案分組並將等待你回覆的任務置頂，支援多端存取與手機推送提醒。',
      ja: 'Mac 上の Claude Code・Codex・Cursor・Antigravity CLI エージェントセッションをプロジェクト別に一覧管理するダッシュボード。返信待ちを最上部に表示し、他の Mac や iPhone からの操作・プッシュ通知に対応。',
    },
    img: { src: '/assets/images/project-cargo.png', alt: 'Control Room' },
    category: 'rust',
    tags: ['Rust', 'AI Agents', 'PWA', 'macOS'],
    link: { kind: 'external', url: 'https://github.com/hewigovens/control-room' },
  },
  {
    name: 'Hanori',
    description: {
      en: 'Fonts for English, Simplified Chinese, and Japanese reading, with Sans and Serif designs and optional built-in furigana.',
      zh: '面向英文、简体中文与日文混排阅读的字体家族，提供黑体与宋体两套风格，并可选内置日文振假名。',
      'zh-hant': '面向英文、簡體中文與日文混排閱讀的字型家族，提供黑體與宋體兩套風格，並可選內建日文振假名。',
      ja: '英語・簡体字中国語・日本語の混植読書に向けたフォントファミリー。ゴシック体と明朝体を用意し、ふりがな内蔵版も選択可能。',
    },
    img: { src: '/assets/images/project-hanori.png', alt: 'Hanori app icon' },
    category: 'fonts',
    tags: ['Font', 'Furigana', 'Chinese', 'Japanese'],
    link: { kind: 'external', url: 'https://github.com/hewigovens/hanori-sans' },
  },
  {
    name: 'Budokan event today',
    description: {
      en: "Quick way to view today's event at Nippon Budokan, with start times, details, and the upcoming schedule.",
      zh: '一眼查日本武道馆今天的演出与活动，包含开场时间、活动详情以及近期日程。',
      'zh-hant': '一眼查日本武道館今天的演出與活動，包含開場時間、活動詳情以及近期日程。',
      ja: '日本武道館の今日のイベントをすぐ確認できる Web ツール。開場・開演時間や詳細、今後の予定も一覧表示。',
    },
    img: { src: '/assets/images/project-budokan.svg', alt: 'Budokan event today icon', compact: true },
    category: 'web',
    tags: ['TypeScript', 'Web', 'Tokyo'],
    link: { kind: 'external', url: 'https://budokan.hewig.dev' },
  },
  {
    name: 'Remote Launcher',
    description: {
      en: 'Native macOS launcher for multiple High Performance Screen Sharing sessions.',
      zh: '原生 macOS 启动器，方便同时管理和快速打开多个高性能屏幕共享会话。',
      'zh-hant': '原生 macOS 啟動器，方便同時管理和快速開啟多個高效能螢幕共享會話。',
      ja: '複数の High Performance Screen Sharing セッションを手早く管理・起動できる macOS ネイティブランチャー。',
    },
    img: { src: '/assets/images/project-remote-launcher.png', alt: 'Remote Launcher app icon' },
    category: 'macos',
    tags: ['Swift', 'macOS', 'Screen Sharing'],
    link: { kind: 'external', url: 'https://github.com/hewigovens/remote-launcher' },
  },
  {
    name: 'clifpad',
    description: {
      en: 'A native scratchpad for Cranelift IR: agents write CLIF, it JIT-compiles and runs in an isolated worker, and every run reports value, optimized IR, disassembly, and timing. Ships an MCP server.',
      zh: 'Cranelift IR 原生实验场：支持 Agent 编写 CLIF 并在隔离进程中 JIT 编译运行，每次执行返回结果、优化后 IR、反汇编与耗时，内置 MCP Server。',
      'zh-hant': 'Cranelift IR 原生實驗場：支援 Agent 編寫 CLIF 並在隔離程序中 JIT 編譯執行，每次執行返回結果、最佳化後 IR、反彙編與耗時，內建 MCP Server。',
      ja: 'Cranelift IR 用のネイティブ実験場。エージェントが書いた CLIF を隔離ワーカーで JIT コンパイル・実行し、結果・最適化 IR・逆アセンブル・実行時間を出力。MCP サーバー同梱。',
    },
    img: { src: '/assets/images/project-cargo.png', alt: 'Rust crate' },
    category: 'rust',
    tags: ['Rust', 'Cranelift', 'JIT', 'MCP'],
    link: { kind: 'external', url: 'https://github.com/hewigovens/clifpad' },
  },
  {
    name: 'Crypto Playground',
    description: {
      en: 'Interactive, visual cryptography from Caesar to SNARKs and lattices, with live intermediate values on real small numbers.',
      zh: '交互式可视化密码学游乐场：从凯撒密码一路讲到 SNARKs 与格密码，用真实小数值直观展示每一步中间过程。',
      'zh-hant': '互動式視覺化密碼學遊樂場：從凱撒密碼一路講到 SNARKs 與格密碼，用真實小數值直觀展示每一步中間過程。',
      ja: 'シーザー暗号から SNARKs・格子暗号までを視覚的に学べるインタラクティブ教材。小さな実数値で途中計算をリアルタイムに追えます。',
    },
    img: { src: '/assets/images/project-crypto-playground.svg', alt: 'Crypto Playground icon', compact: true },
    category: 'web',
    tags: ['Cryptography', 'SNARKs', 'Lattices', 'Web'],
    link: { kind: 'external', url: 'https://crypto-learn.hewig.dev' },
  },
  {
    name: 'Hearvia',
    description: {
      en: "Live translated subtitles for anything you hear on iPhone and Mac, from other apps' audio or the microphone. Translate with Apple on-device, OpenAI Realtime, Gemini Live, or a local model.",
      zh: 'iPhone 与 Mac 上的实时翻译字幕工具，支持捕获其他应用音频或麦克风声音，可自由切换 Apple 端侧、OpenAI Realtime、Gemini Live 或本地模型。',
      'zh-hant': 'iPhone 與 Mac 上的即時翻譯字幕工具，支援擷取其他應用音訊或麥克風聲音，可自由切換 Apple 裝置端、OpenAI Realtime、Gemini Live 或本機模型。',
      ja: 'iPhone・Mac で聞こえるあらゆる音声（他アプリの音声やマイク）をリアルタイム翻訳字幕化。Apple オンデバイス、OpenAI Realtime、Gemini Live、ローカルモデルに対応。',
    },
    img: { src: '/assets/images/project-hearvia.png', alt: 'Hearvia app icon', compact: true },
    category: 'ios',
    tags: ['SwiftUI', 'iOS', 'macOS', 'Translation'],
    link: { kind: 'external', url: 'https://hearvia.hewig.dev' },
  },
  {
    name: 'Miso',
    description: {
      en: 'A lightweight macOS menu bar utility providing a floating HUD overlay for quick input method switching. Zero permissions required.',
      zh: '轻量级 macOS 菜单栏工具，用悬浮 HUD 快速切换输入法，无需任何系统敏感权限。',
      'zh-hant': '輕量級 macOS 選單列工具，用懸浮 HUD 快速切換輸入法，無需任何系統敏感權限。',
      ja: '入力ソースを素早く切り替えられるフローティング HUD 付き macOS メニューバーユーティリティ。余計な権限は一切不要。',
    },
    img: { src: '/assets/images/project-miso.png', alt: 'Miso' },
    category: 'macos',
    tags: ['Swift', 'macOS', 'Menu Bar', 'Input Method'],
    link: { kind: 'internal', path: '/projects/miso/' },
  },
  {
    name: 'hw-core',
    description: {
      en: 'Cross platform hardware wallet interface. A Rust-based library implementing low-level wallet functionality, including Trezor Host Protocol.',
      zh: '跨平台硬件钱包通信库，使用 Rust 实现底层钱包协议，支持 Trezor Host Protocol 等标准。',
      'zh-hant': '跨平台硬體錢包通訊庫，使用 Rust 實現底層錢包協定，支援 Trezor Host Protocol 等標準。',
      ja: 'Trezor Host Protocol などの低レイヤー通信を Rust で実装した、クロスプラットフォーム対応ハードウェアウォレットライブラリ。',
    },
    img: { src: '/assets/images/project-hw-core.png', alt: 'hw-core' },
    category: 'rust',
    tags: ['Rust', 'Hardware Wallet', 'Trezor', 'BLE'],
    link: { kind: 'internal', path: '/projects/hw-core/' },
  },
  {
    name: 'App Detective',
    description: {
      en: "A tool to detect macOS apps' GUI tech stack, helping developers understand the underlying technologies used in applications.",
      zh: '一键识别 macOS 应用的 GUI 技术栈，帮开发者快速看清一款桌面软件底层用了什么框架。',
      'zh-hant': '一鍵識別 macOS 應用的 GUI 技術棧，幫開發者快速看清一款桌面軟體底層用了什麼框架。',
      ja: 'macOS アプリの GUI 技術スタックを判定する診断ツール。各アプリがどのフレームワークで作られているかをすぐ調べられます。',
    },
    img: { src: '/assets/images/project-app-detective.png', alt: 'App Detective' },
    category: 'macos',
    tags: ['Swift', 'macOS', 'Reverse Engineering', 'Diagnostics'],
    link: { kind: 'internal', path: '/projects/app-detective/' },
  },
  {
    name: 'Solana Primitives',
    description: {
      en: 'A Rust crate providing fundamental data structures and tools for constructing and submitting Solana transactions.',
      zh: '轻量级 Rust crate，提供构造与提交 Solana 交易所需的核心数据结构与工具。',
      'zh-hant': '輕量級 Rust crate，提供構造與提交 Solana 交易所需的核心資料結構與工具。',
      ja: 'Solana トランザクションの構築・送信に必要な基本データ構造とユーティリティを提供する Rust クレート。',
    },
    img: { src: '/assets/images/project-cargo.png', alt: 'Solana Primitives' },
    category: 'rust',
    tags: ['Rust', 'Blockchain', 'Solana', 'SDK'],
    link: { kind: 'internal', path: '/projects/solana-primitives/' },
  },
  {
    name: 'Staged Launcher',
    description: {
      en: 'The easiest way to manage and delay the launch of applications across different stages on your Mac.',
      zh: '轻松编排 Mac 开机自启应用，按阶段延迟启动，告别开机卡顿。',
      'zh-hant': '輕鬆編排 Mac 開機自啟應用，按階段延遲啟動，告別開機卡頓。',
      ja: 'Mac のログイン項目を段階的に遅延起動できるユーティリティ。起動直後の負荷を分散します。',
    },
    img: { src: '/assets/images/project-staged-launcher.png', alt: 'Staged Launcher' },
    category: 'macos',
    tags: ['Swift', 'macOS', 'Productivity', 'Automation'],
    link: { kind: 'internal', path: '/projects/staged-launcher/' },
  },
  {
    name: 'Aya DevContainer',
    description: {
      en: 'DevContainer (Docker) image for Aya-rs, providing a pre-configured development environment for eBPF programming with Rust.',
      zh: '面向 Aya-rs 的开箱即用 DevContainer (Docker) 镜像，省去 Rust eBPF 开发环境折腾。',
      'zh-hant': '面向 Aya-rs 的開箱即用 DevContainer (Docker) 映像，省去 Rust eBPF 開發環境折騰。',
      ja: 'Aya-rs 向けのプリ構成済み DevContainer (Docker) イメージ。Rust による eBPF 開発環境をすぐに立ち上げられます。',
    },
    img: { src: '/assets/images/project-aya-container.png', alt: 'Aya DevContainer' },
    category: 'rust',
    tags: ['Rust', 'Docker', 'eBPF', 'DevContainer'],
    link: { kind: 'internal', path: '/projects/aya-devcontainer/' },
  },
  {
    name: 'reqwest-enum',
    description: {
      en: 'Type-safe and enum style API for Rust, it abstracts away repetitive boilerplate code like url formatting, query / header encoding and response deserialization, plus async by default and lightweight JSON-RPC support.',
      zh: '受 Moya 启发的 Rust 类型安全枚举风格 HTTP 客户端封装，消除 URL 拼接、参数编码与反序列化样板代码，默认异步并内置轻量 JSON-RPC 支持。',
      'zh-hant': '受 Moya 啟發的 Rust 型別安全列舉風格 HTTP 客戶端封裝，消除 URL 拼接、參數編碼與反序列化樣板程式碼，預設非同步並內建輕量 JSON-RPC 支援。',
      ja: 'URL 組み立てやヘッダー・クエリ処理、デシリアライズの定型コードを省ける Rust 向け Enum スタイルの型安全 HTTP クライアント。非同期デフォルト＆軽量 JSON-RPC 対応。',
    },
    img: { src: '/assets/images/project-cargo.png', alt: 'reqwest-enum' },
    category: 'rust',
    tags: ['Rust', 'Enum', 'HTTP', 'JSONRPC'],
    link: { kind: 'internal', path: '/projects/reqwest-enum/' },
  },
  {
    name: 'GhostTile',
    description: {
      en: 'Hide your running applications from Dock like a charm.',
      zh: '优雅地将正在运行的 macOS 应用从 Dock 中隐藏起来。',
      'zh-hant': '優雅地將正在執行的 macOS 應用從 Dock 中隱藏起來。',
      ja: '実行中の macOS アプリを Dock からスマートに隠せるユーティリティ。',
    },
    img: { src: '/assets/images/project-ghost.png', alt: 'GhostTile macOS app' },
    category: 'macos',
    tags: ['ObjcC', 'XPC', 'Code injection', 'macOS'],
    link: { kind: 'external', url: 'https://ghosttile.hewig.dev' },
  },
  {
    name: 'Anytime',
    description: {
      en: 'A timezone-aware world clock app for Mac and iPhone. Quickly see what time it is for your team, anywhere.',
      zh: '面向 Mac 与 iPhone 的时区世界时钟，随时一眼看清跨国团队各地的当前时间。',
      'zh-hant': '面向 Mac 與 iPhone 的時區世界時鐘，隨時一眼看清跨國團隊各地的當前時間。',
      ja: 'Mac と iPhone で使えるタイムゾーン対応ワールドクロック。離れたチームメンバーの現地時間をひと目で確認。',
    },
    img: { src: '/assets/images/project-anytime.webp', alt: 'Anytime', compact: true },
    category: 'ios',
    tags: ['Swift', 'macOS', 'iOS', 'Productivity'],
    link: { kind: 'external', url: 'https://fourplexlabs.github.io/AnyTime' },
  },
  {
    name: 'Inspect',
    description: {
      en: "Inspect is an action extension (works in both Safari, Chrome and Edge) that allows you to inspect and export website's https certificate information.",
      zh: '支持 Safari、Chrome 与 Edge 的 iOS 扩展，随时查看并导出任意网站的 HTTPS 证书详情。',
      'zh-hant': '支援 Safari、Chrome 與 Edge 的 iOS 擴充功能，隨時檢視並匯出任意網站的 HTTPS 憑證詳情。',
      ja: 'Safari・Chrome・Edge から Web サイトの HTTPS 証明書情報を確認・エクスポートできる iOS アクション拡張機能。',
    },
    img: { src: '/assets/images/project-inspect.png', alt: 'Inspect iOS app' },
    category: 'ios',
    tags: ['Swift', 'TLS', 'OpenSSL', 'iOS'],
    link: { kind: 'external', url: 'https://fourplexlabs.github.io/Inspect' },
  },
  {
    name: 'Wallet Core',
    description: {
      en: 'Trust Wallet Core is an open-source, cross-platform, mobile-focused library implementing low-level cryptographic wallet functionality for a high number of blockchains.',
      zh: 'Trust Wallet 开源跨平台底层加密钱包库，面向移动端实现了几十条主流公链的密钥派生、签名与交易编码。',
      'zh-hant': 'Trust Wallet 開源跨平台底層加密錢包庫，面向行動端實現了幾十條主流公鏈的金鑰衍生、簽名與交易編碼。',
      ja: '多数のブロックチェーン向けに低レイヤー暗号ウォレット機能を実装した、Trust Wallet のオープンソース・クロスプラットフォームライブラリ。',
    },
    img: { src: '/assets/images/project-wallet-core.png', alt: 'Wallet Core' },
    category: 'contributions',
    tags: ['C++', 'Cross Platform', 'Web Assembly', 'SDK'],
    link: { kind: 'external', url: 'https://github.com/trustwallet/wallet-core' },
  },
];
