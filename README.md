# hewig.dev

Source for [hewig.dev](https://hewig.dev), the personal site and blog of Tao Xu (hewig): projects, writing, Zoey's Lab, and consulting.

Built with [Astro](https://astro.build), React components rendered to static HTML, and Tailwind CSS. The visual style is adapted from the [Dante Astro theme](https://dante-astro-theme.netlify.app/). The project started as a fork of [Astro-boilerplate](https://github.com/ixartz/Astro-boilerplate).

## Languages

| Locale | URL prefix | Notes |
| --- | --- | --- |
| English | `/` | Default locale |
| 简体中文 | `/zh/` | |
| 繁體中文 | `/zh-hant/` | Taiwan wording, generated from 简体中文 |
| 日本語 | `/ja/` | UI and pages; posts fall back to other languages |

On English pages that have a translation, a small script in `src/templates/Base.astro` redirects first-time visitors to their browser's preferred language. A language picked in the navbar menu is remembered and wins.

## Development

Requires Node.js and pnpm.

```sh
pnpm install
pnpm dev            # http://localhost:4321
pnpm lint           # oxlint
pnpm build-types    # tsc --noEmit
pnpm build          # static site in dist/
pnpm preview        # serve dist/
```

Run `pnpm lint && pnpm build-types && pnpm build` before pushing.

## Layout

```
src/
  pages/            routes; posts/*.md are English posts
    zh/ zh-hant/ ja/  per-locale routes and translated posts
  templates/        Base.astro (head, SEO, scripts) and shared page templates
  partials/         navbar, hero, footer, lists
  components/       small React components rendered at build time
  i18n/             ui.ts (UI strings), utils.ts (locale routing)
  data/             projects.ts, hero/<locale>.md
  utils/            posts, RSS, SEO (JSON-LD), app config
  styles/global.css design tokens and global styles
public/             static files, _redirects, llms.txt
scripts/gen-og.sh   regenerates the default social card
```

## Writing posts

Add `src/pages/posts/<slug>.md` with `layout: '@/templates/BasePost.astro'` and `title`, `description`, `pubDate`, `imgSrc`, `imgAlt`, `draft`. Optional: `updatedDate` and `updateNote` (shows an update banner), `lang`, `translationKey`.

Translations use the same slug under `src/pages/zh/posts/`, `src/pages/zh-hant/posts/` or `src/pages/ja/posts/` and are linked to each other automatically. Drafts (`draft: true`) show in `pnpm dev` but are left out of production listings, RSS and the sitemap.

## Deployment

Cloudflare Pages builds and deploys on push to `main`. Redirects live in `public/_redirects`.
