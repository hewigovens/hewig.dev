import type { ReactNode } from 'react';
import { AppConfig } from '@/utils/AppConfig';

type INewsletterProps = {
  title: ReactNode;
  description: ReactNode;
  emailLabel?: string;
  subscribeLabel?: string;
};

const Newsletter = (props: INewsletterProps) => (
  <div className="flex flex-col items-center gap-2 border border-dashed border-ink px-8 py-12 text-center sm:px-12 sm:py-16">
    <h2 className="w-full max-w-xl font-serif text-2xl font-medium leading-tight text-ink sm:text-4xl">
      {props.title}
    </h2>

    <p className="w-full max-w-xl text-sm leading-normal text-ink/85">
      {props.description}
    </p>

    <form
      action={AppConfig.social.newsletter}
      target="_blank"
      className="mt-6 flex w-full max-w-xl flex-col gap-3.5 sm:flex-row"
    >
      <input
        type="email"
        className="h-9 w-full rounded-full border border-ink bg-transparent px-5 py-2 text-sm text-ink placeholder:text-ink/60 focus:outline-none"
        aria-label={props.emailLabel ?? 'Email address'}
        placeholder="name@example.com"
      />

      <button className="btn btn-outline h-9 w-full shrink-0 sm:w-auto" type="submit">
        {props.subscribeLabel ?? 'Subscribe'}
      </button>
    </form>
  </div>
);

export { Newsletter };
