import type { IFrontmatter, MarkdownInstance } from '@/components';
import {
  getLocaleFromPathname,
  isLocale,
  LOCALE_META,
  LOCALES,
  type Locale,
} from '@/i18n/utils';

export const sortByDate = (posts: MarkdownInstance<IFrontmatter>[]) => {
  return [...posts].sort(
    (a, b) =>
      new Date(b.frontmatter.pubDate).valueOf() -
      new Date(a.frontmatter.pubDate).valueOf()
  );
};

/**
 * Draft posts stay visible while running `astro dev` so they can be previewed,
 * but are excluded from production builds (listings, RSS, and — combined with
 * the sitemap filter and a per-page noindex — search indexing).
 */
export const isPublished = (post: MarkdownInstance<IFrontmatter>) =>
  import.meta.env.PROD ? post.frontmatter.draft !== true : true;

export const publishedPosts = (posts: MarkdownInstance<IFrontmatter>[]) =>
  posts.filter(isPublished);

/** Load all markdown posts across English, Chinese, and Japanese directories. */
export function loadAllPosts(): MarkdownInstance<IFrontmatter>[] {
  const modules = import.meta.glob<MarkdownInstance<IFrontmatter>>(
    [
      '/src/pages/posts/*.md',
      '/src/pages/zh/posts/*.md',
      '/src/pages/zh-hant/posts/*.md',
      '/src/pages/ja/posts/*.md',
    ],
    { eager: true }
  );
  return Object.values(modules);
}

/** Determine a post's locale from frontmatter.lang or its URL path. */
export function getPostLocale(post: Pick<MarkdownInstance<IFrontmatter>, 'url' | 'frontmatter'>): Locale {
  if (isLocale(post.frontmatter.lang)) {
    return post.frontmatter.lang;
  }
  return getLocaleFromPathname(post.url ?? '/');
}

/** Extract the slug/translation key shared by translated versions of the same post. */
export function getPostTranslationKey(
  post: Pick<MarkdownInstance<IFrontmatter>, 'url' | 'frontmatter'>
): string {
  if (post.frontmatter.translationKey) {
    return post.frontmatter.translationKey;
  }
  const url = (post.url ?? '/').replace(/\/+$/, '');
  const parts = url.split('/').filter(Boolean);
  return parts[parts.length - 1] ?? url;
}

/**
 * Deduplicate posts by translation key for a given locale:
 * prefer the version in `locale`, otherwise fall back through `LOCALES` order.
 */
export function getPostsForLocale(
  posts: MarkdownInstance<IFrontmatter>[],
  locale: Locale
): MarkdownInstance<IFrontmatter>[] {
  const visible = publishedPosts(posts);
  const grouped = new Map<string, Partial<Record<Locale, MarkdownInstance<IFrontmatter>>>>();

  for (const post of visible) {
    const key = getPostTranslationKey(post);
    const postLocale = getPostLocale(post);
    const bucket = grouped.get(key) ?? {};
    bucket[postLocale] = post;
    grouped.set(key, bucket);
  }

  const fallbackOrder: Locale[] = [
    locale,
    ...LOCALES.filter((l) => l !== locale),
  ];

  const selected: MarkdownInstance<IFrontmatter>[] = [];
  for (const bucket of grouped.values()) {
    const pick = fallbackOrder.map((l) => bucket[l]).find(Boolean);
    if (pick) selected.push(pick);
  }

  return sortByDate(selected);
}

export type PostTranslationLink = {
  locale: Locale;
  label: string;
  url: string;
  current: boolean;
};

/** Find sibling translations for a blog post (used for hreflang and the post switcher). */
export function getPostTranslations(
  currentUrl: string,
  currentFrontmatter: IFrontmatter
): {
  locale: Locale;
  alternates: Partial<Record<Locale, string>>;
  translations: PostTranslationLink[];
} {
  const currentLocale = getPostLocale({ url: currentUrl, frontmatter: currentFrontmatter });
  const key = getPostTranslationKey({ url: currentUrl, frontmatter: currentFrontmatter });
  const all = publishedPosts(loadAllPosts());

  const byLocale: Partial<Record<Locale, string>> = {};
  for (const post of all) {
    if (getPostTranslationKey(post) === key && post.url) {
      byLocale[getPostLocale(post)] = post.url;
    }
  }
  // Always ensure the current page is represented (e.g. when previewing a draft in dev).
  if (!byLocale[currentLocale]) {
    byLocale[currentLocale] = currentUrl;
  }

  const translations: PostTranslationLink[] = LOCALES.filter((l) => Boolean(byLocale[l])).map(
    (l) => ({
      locale: l,
      label: LOCALE_META[l].label,
      url: byLocale[l]!,
      current: l === currentLocale,
    })
  );

  return {
    locale: currentLocale,
    alternates: byLocale,
    translations,
  };
}
