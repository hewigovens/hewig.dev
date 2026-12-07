import type { Locale } from './utils';

export type UiCopy = {
  siteTitle: string;
  siteDescription: string;
  nav: {
    projects: string;
    blog: string;
    lab: string;
    consulting: string;
    toggleTheme: string;
    switchLanguage: string;
  };
  footer: {
    support: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    avatarAlt: string;
    viewProjects: string;
    getInTouch: string;
  };
  recentWork: {
    eyebrow: string;
    title: string;
    viewAll: string;
    viewProject: string;
  };
  recentPosts: {
    eyebrow: string;
    title: string;
    viewAll: string;
  };
  newsletter: {
    title: string;
    description: string;
    emailLabel: string;
    subscribe: string;
  };
  blog: {
    pageTitle: (page: number) => string;
    pageDescription: string;
    heading: string;
    subheading: string;
    newerPosts: string;
    olderPosts: string;
    readPost: string;
    readNext: string;
    share: string;
    copied: string;
    byAuthorOn: (author: string, date: string) => string;
    updatedOn: (date: string) => string;
    updatedLabel: string;
    /** Punctuation and spacing between the update label and the note. */
    updateNoteSeparator: string;
    availableIn: string;
    breadcrumbHome: string;
    breadcrumbBlog: string;
  };
  projects: {
    pageTitle: string;
    pageDescription: string;
    heading: string;
  };
  home: {
    pageTitle: string;
    pageDescription: string;
  };
};

export const ui: Record<Locale, UiCopy> = {
  en: {
    siteTitle: "Tao's Devlog",
    siteDescription:
      'Tao Xu (hewig) — Tokyo-based software engineer, former core engineer on a leading mobile wallet and blockchain ecosystem. Open-source Rust tools, cross-platform SDKs, and native macOS/iOS apps.',
    nav: {
      projects: 'Projects',
      blog: 'Blog',
      lab: 'Lab',
      consulting: 'Consulting',
      toggleTheme: 'Toggle dark mode',
      switchLanguage: 'Language',
    },
    footer: {
      support: 'Support',
    },
    hero: {
      eyebrow: '// rust · native apps · ai agents',
      title: 'I build developer tools, Rust libraries, and native Apple apps',
      description:
        'Software engineer in Tokyo, working on cross-platform SDKs, Rust tooling, and native Mac/iOS apps. I write about the work here.',
      avatarAlt: 'Tao Xu — Tokyo-based software engineer',
      viewProjects: 'View projects',
      getInTouch: 'Get in touch',
    },
    recentWork: {
      eyebrow: '// recent work',
      title: 'Wallet libraries, developer tools and Apple apps',
      viewAll: 'View all projects',
      viewProject: 'View project',
    },
    recentPosts: {
      eyebrow: '// writing',
      title: 'Notes on wallets, native apps and AI agents',
      viewAll: 'View all posts →',
    },
    newsletter: {
      title: 'Subscribe to my curated list',
      description:
        'Sent irregularly: a blog post, a tweet, a podcast, a GitHub project or a YouTube video.',
      emailLabel: 'Email address',
      subscribe: 'Subscribe',
    },
    blog: {
      pageTitle: (page) => `Tao's Devlog - Blog (${page})`,
      pageDescription:
        'Blog posts by Tao Xu (hewig), a Tokyo-based software engineer: Rust and macOS development, crypto wallet infrastructure, AI coding agents, and life in Japan.',
      heading: 'Blog posts',
      subheading: 'A place to share my thoughts and experiences.',
      newerPosts: '← Newer posts',
      olderPosts: 'Older posts →',
      readPost: 'Read post',
      readNext: 'Read next',
      share: 'Share',
      copied: 'Copied',
      byAuthorOn: (author, date) => `By ${author} on ${date}`,
      updatedOn: (date) => `Updated ${date}`,
      updatedLabel: 'Updated',
      updateNoteSeparator: ': ',
      availableIn: 'Read in',
      breadcrumbHome: 'Home',
      breadcrumbBlog: 'Blog',
    },
    projects: {
      pageTitle: 'All Projects',
      pageDescription:
        "All of Tao Xu's projects by category: Rust libraries and tools, macOS and iOS apps, and open source contributions.",
      heading: 'All projects',
    },
    home: {
      pageTitle: 'Tao Xu — Software Engineer in Tokyo',
      pageDescription:
        'Tao Xu (hewig) — Tokyo-based software engineer building open-source Rust tools, cross-platform SDKs, and native macOS/iOS apps.',
    },
  },
  zh: {
    siteTitle: "Tao's Devlog",
    siteDescription:
      'Tao Xu (hewig) — 常驻东京的软件工程师，曾作为核心开发参与行业领先的移动端钱包与区块链基础设施建设。专注于开源 Rust 工具、跨平台 SDK 与 Apple 原生应用。',
    nav: {
      projects: '项目',
      blog: '博客',
      lab: '实验室',
      consulting: '咨询',
      toggleTheme: '切换深色模式',
      switchLanguage: '切换语言',
    },
    footer: {
      support: '支持我',
    },
    hero: {
      eyebrow: '// rust · native apps · ai agents',
      title: '写 Rust 工具，也做 Apple 原生应用',
      description:
        '常驻东京的软件工程师，平时折腾跨平台 SDK、Rust 工具和原生 Mac/iOS 应用，顺手把思考与踩坑记录在这里。',
      avatarAlt: 'Tao Xu — 常驻东京的软件工程师',
      viewProjects: '查看项目',
      getInTouch: '联系我',
    },
    recentWork: {
      eyebrow: '// 近期作品',
      title: '钱包底层库、开发工具与 Apple 原生应用',
      viewAll: '查看全部项目',
      viewProject: '查看项目',
    },
    recentPosts: {
      eyebrow: '// 最近写作',
      title: '关于钱包架构、原生应用与 AI Agent 的笔记',
      viewAll: '全部文章 →',
    },
    newsletter: {
      title: '订阅我的不定期精选',
      description:
        '随缘发送：偶尔一篇好文章、一条推文、一期播客、一个开源项目或一段视频。',
      emailLabel: '邮箱地址',
      subscribe: '订阅',
    },
    blog: {
      pageTitle: (page) => `Tao's Devlog - 博客 (${page})`,
      pageDescription:
        'Tao Xu (hewig) 的个人博客：聊聊 Rust 与 macOS 开发、加密钱包基础设施、AI 编程工具以及在东京的生活。',
      heading: '博客文章',
      subheading: '记录技术思考、独立开发与生活随笔。',
      newerPosts: '← 上一页',
      olderPosts: '下一页 →',
      readPost: '阅读全文',
      readNext: '继续阅读',
      share: '分享链接',
      copied: '已复制',
      byAuthorOn: (author, date) => `${author} · ${date}`,
      updatedOn: (date) => `更新于 ${date}`,
      updatedLabel: '更新说明',
      updateNoteSeparator: '：',
      availableIn: '其他语言',
      breadcrumbHome: '首页',
      breadcrumbBlog: '博客',
    },
    projects: {
      pageTitle: '全部项目',
      pageDescription:
        'Tao Xu 的个人项目一览：Rust 库与工具、macOS / iOS 应用以及开源贡献。',
      heading: '全部项目',
    },
    home: {
      pageTitle: 'Tao Xu — 常驻东京的软件工程师',
      pageDescription:
        'Tao Xu (hewig) — 常驻东京的软件工程师，专注于开源 Rust 工具、跨平台 SDK 与 Apple 原生应用。',
    },
  },
  'zh-hant': {
    siteTitle: "Tao's Devlog",
    siteDescription:
      'Tao Xu (hewig) — 常駐東京的軟體工程師，曾作為核心開發參與業界領先的行動端錢包與區塊鏈基礎設施建設。專注於開源 Rust 工具、跨平台 SDK 與 Apple 原生應用。',
    nav: {
      projects: '專案',
      blog: '部落格',
      lab: '實驗室',
      consulting: '諮詢',
      toggleTheme: '切換深色模式',
      switchLanguage: '切換語言',
    },
    footer: {
      support: '支持我',
    },
    hero: {
      eyebrow: '// rust · native apps · ai agents',
      title: '寫 Rust 工具，也做 Apple 原生應用',
      description:
        '常駐東京的軟體工程師，平時折騰跨平台 SDK、Rust 工具和原生 Mac/iOS 應用，順手把思考與踩坑記錄在這裡。',
      avatarAlt: 'Tao Xu — 常駐東京的軟體工程師',
      viewProjects: '檢視專案',
      getInTouch: '聯絡我',
    },
    recentWork: {
      eyebrow: '// 近期作品',
      title: '錢包底層函式庫、開發工具與 Apple 原生應用',
      viewAll: '檢視全部專案',
      viewProject: '檢視專案',
    },
    recentPosts: {
      eyebrow: '// 最近寫作',
      title: '關於錢包架構、原生應用與 AI Agent 的筆記',
      viewAll: '全部文章 →',
    },
    newsletter: {
      title: '訂閱我的不定期精選',
      description:
        '隨緣寄送：偶爾一篇好文章、一條推文、一集 Podcast、一個開源專案或一段影片。',
      emailLabel: '電子郵件地址',
      subscribe: '訂閱',
    },
    blog: {
      pageTitle: (page) => `Tao's Devlog - 部落格 (${page})`,
      pageDescription:
        'Tao Xu (hewig) 的個人部落格：聊聊 Rust 與 macOS 開發、加密錢包基礎設施、AI 程式設計工具以及在東京的生活。',
      heading: '部落格文章',
      subheading: '記錄技術思考、獨立開發與生活隨筆。',
      newerPosts: '← 上一頁',
      olderPosts: '下一頁 →',
      readPost: '閱讀全文',
      readNext: '繼續閱讀',
      share: '分享連結',
      copied: '已複製',
      byAuthorOn: (author, date) => `${author} · ${date}`,
      updatedOn: (date) => `更新於 ${date}`,
      updatedLabel: '更新說明',
      updateNoteSeparator: '：',
      availableIn: '其他語言',
      breadcrumbHome: '首頁',
      breadcrumbBlog: '部落格',
    },
    projects: {
      pageTitle: '全部專案',
      pageDescription:
        'Tao Xu 的個人專案一覽：Rust 函式庫與工具、macOS / iOS 應用以及開源貢獻。',
      heading: '全部專案',
    },
    home: {
      pageTitle: 'Tao Xu — 常駐東京的軟體工程師',
      pageDescription:
        'Tao Xu (hewig) — 常駐東京的軟體工程師，專注於開源 Rust 工具、跨平台 SDK 與 Apple 原生應用。',
    },
  },
  ja: {
    siteTitle: "Tao's Devlog",
    siteDescription:
      'Tao Xu (hewig) — 東京拠点のソフトウェアエンジニア。業界をリードするモバイルウォレットとブロックチェーン基盤の元コア開発者。Rust ツール、クロスプラットフォーム SDK、macOS / iOS アプリを開発。',
    nav: {
      projects: 'プロジェクト',
      blog: 'ブログ',
      lab: 'ラボ',
      consulting: 'コンサルティング',
      toggleTheme: 'ダークモード切替',
      switchLanguage: '言語切替',
    },
    footer: {
      support: 'サポート',
    },
    hero: {
      eyebrow: '// rust · native apps · ai agents',
      title: '開発ツール、Rust ライブラリ、Apple ネイティブアプリを作っています',
      description:
        '東京を拠点に活動するソフトウェアエンジニア。クロスプラットフォーム SDK や Rust ツール、Mac / iOS ネイティブアプリを開発しながら、日々の学びをここに書いています。',
      avatarAlt: 'Tao Xu — 東京拠点のソフトウェアエンジニア',
      viewProjects: 'プロジェクトを見る',
      getInTouch: 'お問い合わせ',
    },
    recentWork: {
      eyebrow: '// 最近の制作物',
      title: 'ウォレットライブラリ、開発ツール、Apple アプリ',
      viewAll: 'すべてのプロジェクトを見る',
      viewProject: 'プロジェクトを見る',
    },
    recentPosts: {
      eyebrow: '// ブログ',
      title: 'ウォレット設計、ネイティブアプリ、AI エージェントの記録',
      viewAll: 'すべての記事 →',
    },
    newsletter: {
      title: '不定期ニュースレターを購読',
      description:
        '気が向いたときに配信します。ブログ記事、ポスト、ポッドキャスト、GitHub プロジェクトや動画のピックアップ。',
      emailLabel: 'メールアドレス',
      subscribe: '購読する',
    },
    blog: {
      pageTitle: (page) => `Tao's Devlog - ブログ (${page})`,
      pageDescription:
        '東京在住エンジニア Tao Xu (hewig) のブログ。Rust や macOS 開発、暗号資産ウォレット基盤、AI コーディングエージェント、日本での暮らしについて。',
      heading: 'ブログ記事',
      subheading: '日々の技術メモや体験を書き留めています。',
      newerPosts: '← 新しい記事',
      olderPosts: '古い記事 →',
      readPost: '記事を読む',
      readNext: '次の記事',
      share: 'リンクをコピー',
      copied: 'コピーしました',
      byAuthorOn: (author, date) => `${author} · ${date}`,
      updatedOn: (date) => `${date} 更新`,
      updatedLabel: '更新',
      updateNoteSeparator: '：',
      availableIn: '他の言語',
      breadcrumbHome: 'ホーム',
      breadcrumbBlog: 'ブログ',
    },
    projects: {
      pageTitle: 'すべてのプロジェクト',
      pageDescription:
        'Tao Xu のプロジェクト一覧：Rust ライブラリ・ツール、macOS / iOS アプリ、オープンソース貢献。',
      heading: 'すべてのプロジェクト',
    },
    home: {
      pageTitle: 'Tao Xu — 東京拠点のソフトウェアエンジニア',
      pageDescription:
        'Tao Xu (hewig) — 東京拠点のソフトウェアエンジニア。オープンソースの Rust ツール、クロスプラットフォーム SDK、macOS / iOS ネイティブアプリを開発しています。',
    },
  },
};

export function formatPostDate(pubDate: string, locale: Locale): string {
  const date = new Date(pubDate);
  if (locale !== 'en') {
    return `${date.getUTCFullYear()}年${date.getUTCMonth() + 1}月${date.getUTCDate()}日`;
  }
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${months[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}
