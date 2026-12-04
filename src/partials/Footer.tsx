import { FooterCopyright } from '@/components';
import { localizedRssPath, type Locale } from '@/i18n/utils';
import { ui } from '@/i18n/ui';
import { AppConfig } from '@/utils/AppConfig';

type IFooterProps = {
  locale?: Locale;
};

const Footer = ({ locale = 'en' }: IFooterProps) => {
  const t = ui[locale];
  const footerLinks = [
    { href: AppConfig.social.github, label: 'GitHub', external: true },
    { href: AppConfig.social.twitter, label: 'X', external: true },
    { href: AppConfig.social.telegram, label: 'Telegram', external: true },
    { href: 'https://glance.hewig.dev', label: 'Glance', external: true },
    { href: localizedRssPath(locale), label: 'RSS', external: false },
    { href: '/support/', label: t.footer.support, external: false },
  ];

  return (
    <footer className="mx-auto w-full max-w-3xl pt-12 pb-10 sm:pt-20 sm:pb-14">
      <div className="flex flex-col gap-4 border-t border-dashed border-ink pt-6 sm:flex-row-reverse sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {footerLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={l.external ? '_blank' : undefined}
              rel={l.external ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center justify-center text-sm text-ink hover:underline hover:underline-offset-2"
            >
              {l.label}
            </a>
          ))}
        </div>

        <FooterCopyright site_name={AppConfig.site_name} />
      </div>
    </footer>
  );
};

export { Footer };
