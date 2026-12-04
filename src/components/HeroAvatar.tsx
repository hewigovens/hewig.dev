import type { ReactNode } from 'react';

type IHeroAvatarProps = {
  tag?: ReactNode;
  title?: ReactNode;
  description: ReactNode;
  avatar: ReactNode;
  socialButtons: ReactNode;
};

const HeroAvatar = (props: IHeroAvatarProps) => {
  const NameTag = props.title ? 'p' : 'h1';

  return (
    <div className="flex flex-col gap-8">
      <header className="flex items-center gap-4">
        <div className="shrink-0">{props.avatar}</div>
        <div className="grow">
          <NameTag className="font-serif text-2xl font-medium leading-tight text-ink sm:text-3xl">
            hewigovens
          </NameTag>
          {props.tag && <p className="text-sm leading-tight text-muted">{props.tag}</p>}
        </div>
      </header>

      {props.title && (
        <h1 className="font-serif text-3xl font-medium leading-tight text-ink sm:text-5xl sm:leading-tight">
          {props.title}
        </h1>
      )}

      <div className="prose max-w-none sm:prose-lg">
        {props.description}
      </div>

      <div>{props.socialButtons}</div>
    </div>
  );
};

export { HeroAvatar };
