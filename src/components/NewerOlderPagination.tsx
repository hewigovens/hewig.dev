import type { Locale } from '@/i18n/utils';
import { ui } from '@/i18n/ui';
import type { FrontmatterPage } from './types/IFrontMatter';

type INewerOlderPaginationProps = {
  page: FrontmatterPage;
  locale?: Locale;
};

const NewerOlderPagination = ({ page, locale = 'en' }: INewerOlderPaginationProps) => {
  const t = ui[locale].blog;
  return (
    <div className="flex items-center justify-between gap-4 border-t border-dashed border-ink/25 pt-8 font-serif italic">
      <div>
        {page.url.prev && (
          <a
            href={page.url.prev}
            className="text-ink hover:underline hover:decoration-dashed hover:underline-offset-4"
          >
            {t.newerPosts}
          </a>
        )}
      </div>
      <div>
        {page.url.next && (
          <a
            href={page.url.next}
            className="text-ink hover:underline hover:decoration-dashed hover:underline-offset-4"
          >
            {t.olderPosts}
          </a>
        )}
      </div>
    </div>
  );
};

export { NewerOlderPagination };
