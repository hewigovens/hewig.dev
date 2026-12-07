import type { Locale } from '@/i18n/utils';

export interface IFrontmatter {
  title: string;
  description: string;
  pubDate: string;
  /** Optional last-updated date shown in the post header and JSON-LD dateModified. */
  updatedDate?: string;
  /** Optional short note displayed in a subtle update banner at the top of the post. */
  updateNote?: string;
  imgSrc: string;
  imgAlt: string;
  draft: boolean;
  /** Optional explicit post language; otherwise inferred from URL (/zh/posts/, /zh-hant/posts/, /ja/posts/, or /posts/). */
  lang?: Locale;
  /** Optional key to link translations when slugs differ across languages. */
  translationKey?: string;
}

// Workaround to import Astro type. Otherwise, it'll have some compilation errors
// eslint-disable-next-line @typescript-eslint/consistent-type-imports
export type Page<T> = import('astro').Page<T>;
// eslint-disable-next-line @typescript-eslint/consistent-type-imports
export type MarkdownInstance<T extends Record<string, any>> = import('astro').MarkdownInstance<T>;

export type FrontmatterPage = Page<MarkdownInstance<IFrontmatter>>;
