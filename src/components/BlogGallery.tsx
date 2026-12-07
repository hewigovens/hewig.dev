import type { MarkdownInstance } from 'astro';

import type { Locale } from '@/i18n/utils';
import type { IFrontmatter } from './types/IFrontMatter';
import { BlogCard } from './BlogCard';

type IRecentPostsProps = {
  postList: MarkdownInstance<IFrontmatter>[];
  perColumn?: number;
  locale?: Locale;
};

const BlogGallery = ({ postList, locale = 'en' }: IRecentPostsProps) => (
  <div className="flex flex-col space-y-10 sm:space-y-12">
    {postList.map((elt) => (
      <BlogCard key={elt.url} instance={elt} locale={locale} />
    ))}
  </div>
);

export { BlogGallery };
