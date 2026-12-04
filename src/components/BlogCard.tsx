import type { MarkdownInstance } from 'astro';

import {
  getLocaleFromPathname,
  isLocale,
  LOCALE_META,
  type Locale,
} from '@/i18n/utils';
import { formatPostDate, ui } from '@/i18n/ui';
import type { IFrontmatter } from './types/IFrontMatter';

type IBlogCardProps = {
  instance: MarkdownInstance<IFrontmatter>;
  locale?: Locale;
};

const BlogCard = ({ instance, locale = 'en' }: IBlogCardProps) => {
  const postLocale: Locale = isLocale(instance.frontmatter.lang)
    ? instance.frontmatter.lang
    : getLocaleFromPathname(instance.url ?? '/');
  const showLangBadge = postLocale !== locale;
  const isoDate = new Date(instance.frontmatter.pubDate).toISOString();

  return (
    <a
      className="group flex items-start justify-between gap-8"
      href={instance.url}
    >
      <div className="grow">
        <h2 className="font-serif text-xl font-medium leading-tight text-ink group-hover:underline group-hover:decoration-dashed group-hover:decoration-1 group-hover:underline-offset-4 sm:text-2xl">
          {instance.frontmatter.title}
        </h2>

        <div className="mt-1 flex items-center gap-2 text-sm leading-normal text-ink/80">
          <time dateTime={isoDate}>
            {formatPostDate(instance.frontmatter.pubDate, locale)}
          </time>
          {showLangBadge && (
            <span className="rounded border border-ink/30 px-1.5 py-0.5 font-mono text-[10px] text-muted">
              {LOCALE_META[postLocale].label}
            </span>
          )}
        </div>

        <div className="mt-3 text-sm leading-normal text-ink/80">
          {instance.frontmatter.description}
        </div>
      </div>

      <div className="hidden shrink-0 items-center gap-1 font-serif italic text-ink opacity-0 transition group-hover:opacity-100 sm:inline-flex">
        <span>{ui[locale].blog.readPost}</span>
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current"
          aria-hidden="true"
        >
          <path d="M4.286 12c0-0.533 0.432-0.964 0.964-0.964h11.172l-4.14-4.138a0.964 0.964 0 0 1 1.365-1.365l5.785 5.785a0.964 0.964 0 0 1 0 1.365l-5.785 5.785a0.964 0.964 0 0 1-1.365-1.365l4.14-4.138H5.25A0.964 0.964 0 0 1 4.286 12z" />
        </svg>
      </div>
    </a>
  );
};

export { BlogCard };
