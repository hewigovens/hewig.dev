import {
  getSwitchLocaleHref,
  LOCALE_META,
  localizedPath,
  stripLocalePrefix,
  type Locale,
} from '@/i18n/utils';
import { ui } from '@/i18n/ui';

type INavbarProps = {
  locale?: Locale;
  currentPath?: string;
  alternates?: Partial<Record<Locale, string>>;
};

const globeIcon = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

const MENU_LOCALES: Locale[] = ['en', 'ja', 'zh', 'zh-hant'];

const Navbar = ({ locale = 'en', currentPath = '/', alternates }: INavbarProps) => {
  const t = ui[locale];
  const baseCurrent = stripLocalePrefix(currentPath);

  const links = [
    { href: localizedPath('/', locale), base: '/', label: t.blog.breadcrumbHome },
    { href: localizedPath('/projects/', locale), base: '/projects/', label: t.nav.projects },
    { href: localizedPath('/posts/', locale), base: '/posts/', label: t.nav.blog },
    { href: localizedPath('/zoeys-lab/', locale), base: '/zoeys-lab/', label: t.nav.lab },
    { href: localizedPath('/consulting/', locale), base: '/consulting/', label: t.nav.consulting },
  ];

  return (
    <nav
      className="relative min-h-10 pt-4 pb-12 sm:min-h-14 sm:pb-20 md:pt-8"
      aria-label="Primary navigation"
    >
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4">
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-6">
          {links.map((l) => {
            const isActive =
              l.base === '/'
                ? baseCurrent === '/'
                : baseCurrent === l.base || baseCurrent.startsWith(l.base);
            return (
              <li key={l.href} className="py-1">
                <a
                  href={l.href}
                  className={
                    isActive
                      ? 'font-serif text-base text-ink underline decoration-1 underline-offset-2'
                      : 'font-serif text-base text-ink hover:underline hover:decoration-1 hover:underline-offset-2'
                  }
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <div className="relative" data-lang-picker>
            <button
              type="button"
              data-lang-toggle
              aria-haspopup="menu"
              aria-expanded="false"
              aria-label={t.nav.switchLanguage}
              className="flex h-8 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-ink transition-opacity hover:opacity-75 sm:text-sm"
            >
              <svg className="h-[17px] w-[17px]" {...globeIcon}>
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18" />
                <path d="M12 3a13.5 13.5 0 0 1 3.5 9 13.5 13.5 0 0 1-3.5 9 13.5 13.5 0 0 1-3.5-9A13.5 13.5 0 0 1 12 3Z" />
              </svg>
              <span>{LOCALE_META[locale].code}</span>
            </button>

            <div
              data-lang-menu
              role="menu"
              hidden
              className="absolute left-1/2 top-full z-50 mt-2 min-w-[136px] -translate-x-1/2 rounded-2xl border border-line bg-panel p-1.5 shadow-lg"
            >
              {MENU_LOCALES.map((loc) => {
                const active = loc === locale;
                const href = getSwitchLocaleHref(currentPath, loc, alternates);
                return (
                  <a
                    key={loc}
                    href={href}
                    role="menuitem"
                    data-locale={loc}
                    hrefLang={LOCALE_META[loc].htmlLang}
                    aria-current={active ? 'page' : undefined}
                    className={
                      active
                        ? 'block rounded-xl px-4 py-2.5 text-center text-sm font-semibold text-ink underline decoration-dashed decoration-1 underline-offset-4 transition-colors hover:bg-panel-2'
                        : 'block rounded-xl px-4 py-2.5 text-center text-sm text-muted transition-colors hover:bg-panel-2 hover:text-ink'
                    }
                  >
                    {LOCALE_META[loc].nativeName}
                  </a>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            data-theme-toggle
            aria-label={t.nav.toggleTheme}
            className="-mr-2 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-ink transition-opacity hover:opacity-75"
          >
            <svg className="h-4 w-4 fill-current" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="8" cy="8" r="8" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export { Navbar };
