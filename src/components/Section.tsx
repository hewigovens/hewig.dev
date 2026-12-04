import type { ElementType, ReactNode } from 'react';

type ISectionProps = {
  title?: ReactNode;
  children: ReactNode;
  id?: string;
  /** Semantic wrapper element. Defaults to a plain <section>. */
  as?: ElementType;
  /** Heading level for the section title. Defaults to a non-heading <div>. */
  titleAs?: ElementType;
};

const Section = (props: ISectionProps) => {
  const Wrapper = props.as ?? 'section';
  const Title = props.titleAs ?? 'div';

  return (
    <Wrapper id={props.id} className="mb-16 w-full sm:mb-24">
      {props.title && (
        <Title className="mb-12 font-serif text-3xl font-medium leading-tight text-ink sm:mb-16 sm:text-5xl sm:leading-tight">
          {props.title}
        </Title>
      )}

      {props.children}
    </Wrapper>
  );
};

export { Section };
