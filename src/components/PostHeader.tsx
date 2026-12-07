import { LOCALE_META, type Locale } from '@/i18n/utils';
import { formatPostDate, ui } from '@/i18n/ui';
import type { PostTranslationLink } from '@/utils/Posts';
import type { IFrontmatter } from './types/IFrontMatter';

type IPostHeaderProps = {
  content: IFrontmatter;
  author: string;
  locale?: Locale;
  translations?: PostTranslationLink[];
};

const PostHeader = ({
  content,
  author,
  locale = 'en',
  translations = [],
}: IPostHeaderProps) => {
  const t = ui[locale].blog;
  const formattedDate = formatPostDate(content.pubDate, locale);
  const formattedUpdatedDate = content.updatedDate
    ? formatPostDate(content.updatedDate, locale)
    : null;

  return (
    <header className="mb-10">
      <h1 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-5xl sm:leading-tight">
        {content.title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{t.byAuthorOn(author, formattedDate)}</span>
          {formattedUpdatedDate && (
            <span className="italic">({t.updatedOn(formattedUpdatedDate)})</span>
          )}
        </div>

        {translations.length > 1 && (
          <div
            className="inline-flex items-center gap-3 font-serif italic"
            role="navigation"
            aria-label={t.availableIn}
          >
            {translations.map((tr) =>
              tr.current ? (
                <span
                  key={tr.locale}
                  aria-current="page"
                  lang={LOCALE_META[tr.locale].htmlLang}
                  className="text-ink underline decoration-1 underline-offset-4"
                >
                  {LOCALE_META[tr.locale].nativeName}
                </span>
              ) : (
                <a
                  key={tr.locale}
                  href={tr.url}
                  hrefLang={LOCALE_META[tr.locale].htmlLang}
                  lang={LOCALE_META[tr.locale].htmlLang}
                  data-locale={tr.locale}
                  className="text-muted transition-colors hover:text-ink hover:underline hover:decoration-dashed hover:underline-offset-4"
                >
                  {LOCALE_META[tr.locale].nativeName}
                </a>
              )
            )}
          </div>
        )}
      </div>

      {content.updateNote && (
        <aside className="mt-6 border border-dashed border-ink/50 bg-panel-2/40 px-4 py-3 text-sm leading-relaxed text-ink/90">
          <span className="font-serif font-medium italic text-ink">
            {formattedUpdatedDate ? t.updatedOn(formattedUpdatedDate) : t.updatedLabel}
          </span>
          {t.updateNoteSeparator}
          {content.updateNote}
        </aside>
      )}
    </header>
  );
};

export { PostHeader };
