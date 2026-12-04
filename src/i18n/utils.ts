export const LOCALES = ['en', 'zh', 'zh-hant', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_META: Record<
  Locale,
  {
    /** Short label shown in inline switchers & badges. */
    label: string;
    /** 2-letter uppercase code shown next to the globe icon in the navbar picker. */
    code: string;
    /** Full native language name shown inside the dropdown menu. */
    nativeName: string;
    /** Compact label for tight mobile layouts. */
    shortLabel: string;
    /** BCP-47 tag for <html lang> and JSON-LD inLanguage. */
    htmlLang: string;
    /** Open Graph og:locale value. */
    ogLocale: string;
    /** RSS <language> value. */
    rssLang: string;
  }
> = {
  en: {
    label: 'EN',
    code: 'EN',
    nativeName: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
    ogLocale: 'en_US',
    rssLang: 'en-us',
  },
  zh: {
    label: '中文',
    code: 'ZH',
    nativeName: '简体中文',
    shortLabel: '中',
    htmlLang: 'zh-CN',
    ogLocale: 'zh_CN',
    rssLang: 'zh-cn',
  },
  'zh-hant': {
    label: '繁中',
    code: '繁',
    nativeName: '繁體中文',
    shortLabel: '繁',
    htmlLang: 'zh-Hant',
    ogLocale: 'zh_TW',
    rssLang: 'zh-tw',
  },
  ja: {
    label: '日本語',
    code: 'JA',
    nativeName: '日本語',
    shortLabel: '日',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    rssLang: 'ja-jp',
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return (LOCALES as readonly string[]).includes(value ?? '');
}

/** Prefixed (non-default) locales, matched against the first URL segment. */
const PREFIXED_LOCALES = LOCALES.filter((l) => l !== 'en');

/** Infer locale from a URL pathname (e.g. /zh-hant/posts/ -> 'zh-hant', /ja/ -> 'ja', else 'en'). */
export function getLocaleFromPathname(pathname: string): Locale {
  const first = pathname.split('/')[1] ?? '';
  return PREFIXED_LOCALES.find((l) => l === first) ?? 'en';
}

/** Map a legacy HTML lang prop (e.g. 'ja', 'zh-CN', 'en') to a Locale. */
export function normalizeLocale(lang?: string): Locale {
  if (!lang) return DEFAULT_LOCALE;
  const lower = lang.toLowerCase();
  if (/^zh-(hant|tw|hk|mo)/.test(lower)) return 'zh-hant';
  if (lower.startsWith('zh')) return 'zh';
  if (lower.startsWith('ja')) return 'ja';
  return 'en';
}

export function localePrefix(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '' : `/${locale}`;
}

/** Routes that have a counterpart under every locale prefix. */
const LOCALIZED_CORE_PATHS = new Set([
  '/',
  '/projects/',
  '/posts/',
  '/zoeys-lab/',
]);

/** Routes translated into only some locales; other locales get the English page. */
const PARTIALLY_LOCALIZED_PATHS: Record<string, readonly Locale[]> = {
  '/consulting/': ['en', 'ja'],
};

/** Locales a route is available in (undefined for unlocalized routes). */
export function pathLocales(path: string): readonly Locale[] | undefined {
  const base = stripLocalePrefix(path);
  if (LOCALIZED_CORE_PATHS.has(base)) return LOCALES;
  return PARTIALLY_LOCALIZED_PATHS[base];
}

/** Ensure a path starts and ends with a slash (except root '/'). */
function normalizePath(path: string): string {
  const withLead = path.startsWith('/') ? path : `/${path}`;
  if (withLead === '/') return '/';
  return withLead.endsWith('/') ? withLead : `${withLead}/`;
}

/** Strip a leading locale prefix (/zh, /zh-hant, /ja) from a pathname. */
export function stripLocalePrefix(pathname: string): string {
  const normalized = normalizePath(pathname);
  const locale = getLocaleFromPathname(normalized);
  if (locale === DEFAULT_LOCALE) return normalized;
  return normalizePath(normalized.slice(locale.length + 1));
}

/** Return the localized URL for a core route (or leave unlocalized routes untouched). */
export function localizedPath(path: string, locale: Locale): string {
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('mailto:')) {
    return path;
  }
  const base = stripLocalePrefix(path);
  const available = pathLocales(base);
  if (available) {
    const target = available.includes(locale) ? locale : DEFAULT_LOCALE;
    const prefix = localePrefix(target);
    return base === '/' ? (prefix ? `${prefix}/` : '/') : `${prefix}${base}`;
  }
  return normalizePath(path);
}

/** Return the localized RSS feed URL for a locale. */
export function localizedRssPath(locale: Locale): string {
  const prefix = localePrefix(locale);
  return `${prefix}/rss.xml`;
}

/** Build the hreflang alternate map for a localized page (only locales it exists in). */
export function corePageAlternates(basePath: string): Partial<Record<Locale, string>> {
  const available = pathLocales(basePath) ?? [DEFAULT_LOCALE];
  return Object.fromEntries(available.map((l) => [l, localizedPath(basePath, l)]));
}

/**
 * Compute where the navbar language switcher should point for `targetLocale`.
 * Prefers explicit `alternates` (e.g. translated blog posts or core pages),
 * then falls back to localized core routes or the target locale's home page.
 */
export function getSwitchLocaleHref(
  currentPathname: string,
  targetLocale: Locale,
  alternates?: Partial<Record<Locale, string>>
): string {
  if (alternates?.[targetLocale]) {
    return alternates[targetLocale]!;
  }
  const base = stripLocalePrefix(currentPathname);
  if (pathLocales(base)) {
    return localizedPath(base, targetLocale);
  }
  // Paginated blog pages (/posts/2/, /zh/posts/2/) -> target locale's /posts/
  if (base.startsWith('/posts/')) {
    return localizedPath('/posts/', targetLocale);
  }
  return localizedPath('/', targetLocale);
}
