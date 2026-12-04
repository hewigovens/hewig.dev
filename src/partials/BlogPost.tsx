import type { IFrontmatter } from '@/components';
import { PostContent, PostHeader, Section } from '@/components';
import type { Locale } from '@/i18n/utils';
import type { PostTranslationLink } from '@/utils/Posts';
import type { ReactNode } from 'react';

import { AppConfig } from '@/utils/AppConfig';

type IBlogPostProps = {
  frontmatter: IFrontmatter;
  locale?: Locale;
  translations?: PostTranslationLink[];
  children: ReactNode;
};

const BlogPost = (props: IBlogPostProps) => (
  <Section as="article">
    <PostHeader
      content={props.frontmatter}
      author={AppConfig.name}
      locale={props.locale}
      translations={props.translations}
    />

    <PostContent content={props.frontmatter}>{props.children}</PostContent>
  </Section>
);

export { BlogPost };
