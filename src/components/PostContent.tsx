import type { ReactNode } from 'react';

import type { IFrontmatter } from './types/IFrontMatter';

type IPostContentProps = {
  content: IFrontmatter;
  children: ReactNode;
};

const PostContent = (props: IPostContentProps) => (
  <div className="prose max-w-none dark:prose-invert sm:prose-lg">
    {props.children}
  </div>
);

export { PostContent };
