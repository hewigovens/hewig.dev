import rss from '@astrojs/rss';
import type { APIContext } from 'astro';

import { LOCALE_META, type Locale } from '@/i18n/utils';
import { ui } from '@/i18n/ui';
import { AppConfig } from '@/utils/AppConfig';
import { getPostsForLocale, loadAllPosts } from '@/utils/Posts';

export async function buildRssResponse(context: APIContext, locale: Locale) {
  const posts = getPostsForLocale(loadAllPosts(), locale);

  const items = await Promise.all(
    posts.map(async (post) => ({
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      pubDate: new Date(post.frontmatter.pubDate),
      link: post.url ?? '/',
      author: `${AppConfig.social.email} (${AppConfig.name})`,
      content: await post.compiledContent(),
    }))
  );

  return rss({
    title: ui[locale].siteTitle,
    description: ui[locale].siteDescription,
    site: context.site ?? AppConfig.url,
    items,
    customData: `<language>${LOCALE_META[locale].rssLang}</language>`,
  });
}
