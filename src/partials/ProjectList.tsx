import { Project, Section } from '@/components';
import { projects, resolveLink } from '@/data/projects';
import { localizedPath, type Locale } from '@/i18n/utils';
import { ui } from '@/i18n/ui';

const recentNames = [
  'JayJay',
  'Kaisen',
  'Control Room',
  'Hearvia',
  'hw-core',
  'Solana Primitives',
  'GhostTile',
  'Crypto Playground',
];

const recentProjects = recentNames
  .map((name) => projects.find((p) => p.name === name)!)
  .filter(Boolean);

type IProjectListProps = {
  locale?: Locale;
};

const ProjectList = ({ locale = 'en' }: IProjectListProps) => {
  const t = ui[locale].recentWork;
  return (
    <Section>
      <h2 className="mb-12 font-serif text-xl italic text-ink sm:mb-16 sm:text-2xl">
        {ui[locale].nav.projects}
      </h2>

      <div className="flex flex-col space-y-10 sm:space-y-12">
        {recentProjects.map((entry) => (
          <Project
            key={entry.name}
            name={entry.name}
            description={entry.description[locale]}
            link={resolveLink(entry)}
            locale={locale}
          />
        ))}
      </div>

      <div className="mt-12 sm:mt-16">
        <a className="btn btn-outline" href={localizedPath('/projects/', locale)}>
          {t.viewAll}
        </a>
      </div>
    </Section>
  );
};

export { ProjectList };
