import type { Locale } from '@/i18n/utils';
import { ui } from '@/i18n/ui';

type IProjectProps = {
  img?: {
    src: string;
    alt: string;
    compact?: boolean;
  };
  name: string;
  description: string;
  link: string;
  tags?: string[];
  locale?: Locale;
};

const Project = ({ name, description, link, locale = 'en' }: IProjectProps) => (
  <a
    className="group flex items-start justify-between gap-8"
    href={link}
  >
    <div className="grow">
      <h3 className="font-serif text-xl font-medium leading-tight text-ink group-hover:underline group-hover:decoration-dashed group-hover:decoration-1 group-hover:underline-offset-4 sm:text-2xl">
        {name}
      </h3>
      <div className="mt-1 text-sm leading-normal text-ink/80">
        {description}
      </div>
    </div>

    <div className="hidden shrink-0 items-center gap-1 font-serif italic text-ink opacity-0 transition group-hover:opacity-100 sm:inline-flex">
      <span>{ui[locale].recentWork.viewProject}</span>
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

export { Project };
