import type { MarkdownInstance } from 'astro';
import type { IFrontmatter } from '@/components';
import {
  BlogGallery,
  Section,
} from '@/components';
import { localizedPath, type Locale } from '@/i18n/utils';
import { ui } from '@/i18n/ui';

type IRecentPostsProps = {
  postList: MarkdownInstance<IFrontmatter>[];
  perColumn: number;
  locale?: Locale;
};

const RecentPosts = ({ postList, perColumn, locale = 'en' }: IRecentPostsProps) => {
  const t = ui[locale].recentPosts;
  return (
    <Section>
      <h2 className="mb-12 font-serif text-xl italic text-ink sm:mb-16 sm:text-2xl">
        {ui[locale].nav.blog}
      </h2>

      <BlogGallery postList={postList} perColumn={perColumn} locale={locale} />

      <div className="mt-12 sm:mt-16">
        <a className="btn btn-outline" href={localizedPath('/posts/', locale)}>
          {t.viewAll.replace(/\s*→\s*$/, '')}
        </a>
      </div>
    </Section>
  );
};

export { RecentPosts };
