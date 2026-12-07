# AGENTS.md

Guidance for coding agents working on hewig.dev. See `README.md` for the layout and commands.

## Workflow

- Use pnpm. Before finishing a change, run `pnpm lint && pnpm build-types && pnpm build`.
- Check visual changes in a browser (`pnpm dev`, port 4321, or `pnpm preview` after a build), in light and dark mode and at phone width. `astro preview` keeps running as a background daemon; stop it with `npx astro preview stop`.
- The repo is a colocated Jujutsu repo. Use `jj` (describe, bookmark, `jj git push --bookmark <name>`), not raw git commits. Pushing `main` deploys to production through Cloudflare Pages, so push work to a branch unless told otherwise.
- `grep` treats built CJK pages as binary; use `grep -a` on `dist/`.

## Architecture

- **Locales** are `en` (unprefixed), `zh`, `zh-hant` and `ja`, defined in `src/i18n/utils.ts` and `astro.config.mjs`. Add a locale in both, and in `src/utils/Posts.ts` (post glob) and the sitemap rules in `astro.config.mjs`.
- **Never branch on the locale in templates** (`if (locale === 'zh')`). Put copy in locale dictionaries: `src/i18n/ui.ts` (`UiCopy`), `description[locale]` in `src/data/projects.ts`, `contentByLocale` in the page templates, or per-locale Markdown like `src/data/hero/<locale>.md`. Every key in `UiCopy` must exist in every locale or `tsc` fails.
- **Pages** under `src/pages/{zh,zh-hant,ja}/` are thin wrappers that mount shared templates from `src/templates/`. Routes that exist in every locale are listed in `LOCALIZED_CORE_PATHS`; routes translated into only some locales (`/consulting/`: en and ja) go in `PARTIALLY_LOCALIZED_PATHS`, and other locales get the English page. Those lists drive hreflang tags, the navbar links, the language menu, and the browser-language redirect.
- **Posts** pair across locales by slug (or `translationKey`). List pages fall back to another language when a post has no translation. `updatedDate` and `updateNote` render an update note and JSON-LD `dateModified`. Drafts are hidden only in production; the sitemap scan in `astro.config.mjs` also drops them.
- **SEO** lives in `Base.astro` (canonical, hreflang, Open Graph, JSON-LD) and `src/utils/seo.ts`. Keep `AppConfig.ts`, `seo.ts`, `ui.ts` and `public/llms.txt` consistent when the bio or descriptions change.
- **Removing a page**: add 301s to `public/_redirects`.

## Design

- Minimal style adapted from the Dante Astro theme: warm paper light mode and charcoal dark mode, ink as the only accent, one narrow column, Newsreader serif headings, Inter body, italic serif pill buttons, dashed links and borders. No gradients, glows, cards or decorative icons.
- Tokens are CSS variables in `src/styles/global.css`, exposed to Tailwind in `tailwind.config.js` (`bg-bg`, `text-ink`, `text-muted`, `border-line`, `bg-panel`).
- Theme and language-picker behaviour are inline scripts in `Base.astro`; there is no client-side React.
- CJK text must never be slanted: `:lang(zh)` and `:lang(ja)` set `font-synthesis-style: none`. Keep that when adding italic styles.

## Writing and translation

- **The Simplified Chinese posts are the source of truth.** The author edits `src/pages/zh/posts/` first; when asked, carry the changes over to English and regenerate 繁體中文. Translate for meaning; English does not need to mirror the Chinese sentence by sentence.
- **Chinese style:**
  - Concise and plain. Say it once, without stacked intensifiers or filler (其实、非常、彻底、直接…), and prefer the plain word (清晰, not 坦荡).
  - No `——` dashes in Chinese posts.
  - Avoid AI-sounding patterns such as 反而 and 不是…而是….
  - Keep terms consistent within a post. Keep the author's own expressions (踩坑、折腾、手搓…).
- **Facts come from the author.** Do not add or embellish details, numbers, or claims about real people; ask when unsure.
- **繁體中文** is generated from Simplified with OpenCC `s2twp` (Taiwan wording), then proofread: 「」 quotes, Taiwan tech terms (程式碼、軟體、協定、儲存庫…), and fixes for one-to-many conversion errors (乾/幹, 只/隻…). Links point to `/zh-hant/...`.
- Links inside a translated post point to that locale's version of other posts when one exists (`/zh/posts/...`); project detail pages and `/consulting/` are unprefixed.
- Site metadata says "a leading mobile wallet and blockchain ecosystem" rather than naming Trust Wallet. Older posts keep their original wording.
- Use current examples (Codex, Claude Code, Gemini), not dated ones.
