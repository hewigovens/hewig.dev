import { Project, Section } from '@/components';
import {
  categoryLabels,
  categoryOrder,
  projects,
  resolveLink,
} from '@/data/projects';
import type { Locale } from '@/i18n/utils';
import { ui } from '@/i18n/ui';

type IProjectsByCategoryProps = {
  locale?: Locale;
};

const ProjectsByCategory = ({ locale = 'en' }: IProjectsByCategoryProps) => {
  const labels = categoryLabels[locale];
  const grouped = categoryOrder.map((cat) => ({
    category: cat,
    label: labels[cat],
    items: projects.filter((p) => p.category === cat),
  }));

  return (
    <Section titleAs="h1" title={ui[locale].projects.heading}>
      <div className="flex flex-col space-y-16">
        {grouped.map(({ category, label, items }) => (
          <div key={category}>
            <h2 className="mb-8 font-serif text-xl italic text-ink sm:mb-10 sm:text-2xl">
              {label}
            </h2>
            <div className="flex flex-col space-y-10 sm:space-y-12">
              {items.map((entry) => (
                <Project
                  key={entry.name}
                  name={entry.name}
                  description={entry.description[locale]}
                  link={resolveLink(entry)}
                  locale={locale}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export { ProjectsByCategory };
