# Movena website (movena.io)

This repo is the live site: the Vercel project `website` deploys `main` to movena.io.

Marketing site for Movena, all-in-one software for Danish moving companies (leads, quotes, moves, crews, vehicles, storage, invoicing). The site has one job: get moving-company owners to send the "Bliv ringet op" form, which creates a lead in Movena Sales. Every decision should make that easier.

Samuel (co-founder, commercial side) owns this site and builds it with you. He is not a full-time developer, so explain trade-offs in plain words and ask before anything irreversible.

## Where things are

- Pages: `app/[locale]/…` (Danish only, `/da`). Page components in `components/web/pages/`, shared parts in `components/web/`, styles in `styles/site.css` and `styles/home.css`.
- The form: `components/web/Forms.tsx` posts to `app/api/lead/route.ts`, which sends the lead to Movena Sales (`inbound-lead`) and by email. See `.env.example`.
- Cookie banner and Google Analytics: `components/web/Consent.tsx`.
- Redirects from the old Next 13 site (English, old landing pages, calculator, demo booking): `next.config.ts`. Never remove one; Google ranks those URLs.
- Launch checklist and open decisions: `docs/go-live-decisions.md`.
- App design reference: `docs/app-design-report.md` is an extract of how the real Movena app is built. Exact values there win over the summary in this file.
- `archives/` and `graphify-out/` are old material, not part of the site. Leave them alone.

## Stack

Next.js 15.5 (App Router), React 18.3, TypeScript strict, Tailwind 3.4 with tailwindcss-animate, shadcn "new-york" (`components.json` with cssVariables), lucide-react, next-intl 4, Motion for scroll animation, zod for validation, Vercel Analytics. Same versions as the app, so components and tokens can be shared.

- Every page is statically generated. Nothing a visitor sees should depend on a runtime request except the form submit.
- Language: Danish only, all routes under `/da` (next-intl, `localePrefix: "always"`). `/` redirects to `/da`. English comes later, so keep strings in `messages/da.json` rather than inline where practical.
- Blog posts: one Markdown file per post in `content/blog/<slug>.md`. Slugs never change, because Google ranks the current URLs. Before adding or editing a post, read `content/blog/README.md`.
- Hosting: Vercel, project `website`. `main` is production: every push to it goes live on movena.io. Work on a branch, check its Vercel preview, and merge only when Samuel has approved the preview.

## Design tokens

The values below were measured in a browser on the live build (27.11.2026). The CSS is a long chain of overrides, so the last matching rule wins: when in doubt, measure with `getComputedStyle` instead of reading one rule. If you change a token, update this section in the same commit, because this is the one written copy.

Where they live: the pages use `--mv-*` on `.mv-home` in `styles/home.css`; header, footer and shared parts use the same values as `--color-*` in `styles/site.css`; `app/globals.css` holds the app's HSL names for the shadcn components.

Colours:

| `--mv-*` | Hex | Use |
| --- | --- | --- |
| `ink` | #0F172A | Headings and body text |
| `muted` | #475569 | Leads, body copy, eyebrows, tags |
| `subtle` | #64748B | Grey second half of two-tone headings (4.55:1 on #F8FAFC) |
| `line` | #E5E5E5 | Borders, hairlines |
| `line-soft` | #F1F5F9 | Light fills (feature kicker pill) |
| `canvas` | #F8FAFC | Every second section, feature cards |
| `primary` | #1D4ED8 | CTA link, buttons, links, nav phone number, focus |
| `primary-hover` | #1E40AF | Hover on primary |
| `navy` | #0B1F3B | Footer, testimonial band, one dark band per page |
| `sky` | #29ABE2 | Accent inside gradients only |

There is no orange anywhere on the site, even though the app's CSS defines `--orange`. `--brand-accent` stays empty (reserved for a later 60/30/10 test).

Type: Manrope, self-hosted with `next/font/local` from `app/fonts/manrope-latin-wght.woff2` (the full Fontsource variable file, because Google's trimmed files drop the `ss01`/`cv11` glyphs the design uses). Body uses `font-feature-settings: "cv11", "ss01"`. Headings 500, body 400.

| Element | Class | Desktop (1440) | Phone (390) |
| --- | --- | --- | --- |
| Homepage H1 | `.mv-hero .mv-h1` | 60px, line-height 1.02, −0.04em | 34px |
| Feature H1 | `.fx-h1` | 47.5px, 1.02, −0.04em | 32px |
| Section H2 | `.mv-h2` | 38–40px, 1.08, −0.025 to −0.03em | 26–28px |
| Large solution H2 | `.fx-headrow.is-big .fx-h2` | 52px, 1.08, −0.035em | 32px |
| Card H3 | `.fx-card h3`, `.mv-pain-card h3` | 19–22px, 1.25–1.3 | same |
| Hero lead | `.mv-hero-lead` | 20px, 1.55, muted | 17px |
| Body and leads | `.fx-lead`, `.fx-text` | 18px, 1.6, muted | 18px |
| Card text | `.fx-card p` | 16px, 1.6, muted | 16px |
| Eyebrow | `.fx-eyebrow` | 13px, 400, uppercase, 0.08em, muted | same |
| Nav links | `.site-header nav a` | 14px, 600, #334155; hover turns primary, no box | in the menu |

Spacing and layout:

- Content width: `.mv-wrap` is `min(100% - 48px, 1280px)`.
- Section padding: homepage 128px (72px on phones), feature pages 112px (64px).
- Breakpoints in use: 1100, 1023, 767 and 640px.

Shapes and effects:

- Radius: cards 6px, buttons and nav links 4px, small tags and the feature kicker are pills. Sharp corners are the Movena look; pills only for small labels.
- Shadow `0 1px 2px rgba(0,0,0,.04), 0 8px 24px -8px rgba(0,0,0,.18)` only on product mock-ups, menus and the cookie banner.
- Navy bands carry a soft glow (`radial-gradient(60% 50% at 50% 100%, rgb(29 78 216 / 0.35), transparent 70%)` on navy).

CTAs:

- In the hero, the CTAs are text links: "Bliv ringet op" (18px, 700, primary, arrow) and the phone number +45 50 28 28 56 (ink, 400).
- The header button is the one filled button (primary, 4px radius, 40px tall).

Icons: lucide-react, `strokeWidth={1.5}`.

## Rules

- Never invent copy, customer names, quotes, numbers, prices or ratings. Only customers, quotes and logos Samuel has approved go on the site (now RH Flyt and Athene Flyttefirma), and a made-up claim on a sales site is a trust and legal problem. When a copy slot is empty, render a visible placeholder like `[Mangler tekst: Hero H1]` so it can't ship by accident.
- Customer-facing text is Danish and addresses the reader as "I/jer". Samuel writes it; you place it verbatim. If a text doesn't fit the layout, tell him instead of rewriting it.
- The only call to action is "Bliv ringet op". No "Book en demo", no cal.com links, no second way in. On Home it scrolls to the form (`#kontakt`); elsewhere it links to `/da/bliv-ringet-op`. The one exception Samuel chose: five blog posts end with the text "Book en demo", linking to `/da/bliv-ringet-op`.
- Product visuals (`HeroDashboard.tsx`, `FeatureMocks.tsx`, the app screenshots) must look exactly like the real app. Never draw an app screen that doesn't exist in the product.
- No plain spinners (`animate-spin`, `Loader2`). The app uses Movena loader components; until they're copied over, show a "Sender..." label.
- In UI text, avoid em dashes; use a comma, colon or full stop. This matches the app.
- Animate only `opacity` and `transform`, and respect `prefers-reduced-motion`. Many visitors are on mid-range Android phones.
- Never send names, phone numbers or emails to analytics. They go to Movena Sales and the team's email only.
- Google Analytics loads only after the visitor accepts statistics in the cookie banner. Don't add another tracking script (Meta Pixel or similar) without updating the banner and the privacy policy in the same change.
- Secrets (the `inbound-lead` key, the Postmark token, a Slack webhook) live in Vercel environment variables, read only on the server. Never in client code or in git.

## Quality bar

A change is done when: `npm run build` and `npm run lint` pass with no TypeScript errors; the page has no console errors; it works at 360, 390, 768, 1024 and 1440px with nothing overflowing sideways; it works with the keyboard alone, with a visible focus ring; text contrast is at least 4.5:1. Check this yourself before saying a task is finished, and take Playwright screenshots at 390 and 1440px of anything visual.

## Git

- Commit only the files your task touched: never `git add -A`, `git add .` or `git commit -a`.
- Never leave commits unpushed. Never force push, rebase, reset or merge on your own.
- Never push to `main` directly; it is production.

## npm audit

Never run `npm audit fix`, `npm audit fix --force` or `npm update <pkg>`; they rewrite far more than the advisory. Patch a vulnerable transitive dependency with a scoped entry in `overrides` in `package.json`, then `npm install`, and tell Samuel what you changed.

## Working with Samuel

- Start each session by restating the task in two lines and listing anything unclear. Ask before deleting files, changing URLs, touching another repo, or adding a dependency not listed above.
- Commit in small steps with clear messages.
- End each task with: what changed, what's still a placeholder, and what you need from Samuel next.
