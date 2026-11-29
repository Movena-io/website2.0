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

## Design tokens (copy exactly)

Colours, as HSL variables in `globals.css`, same names as the app:

| Token | Hex | Use |
| --- | --- | --- |
| `--primary` | #1D4ED8 | Buttons, links, active states, focus ring |
| `--navy` | #0B1F3B | Footer, dark bands |
| `--teal` | #29ABE2 | Light-blue accent (on trial; may change after visual review) |
| `--foreground` | #0F172A | Text |
| `--muted-foreground` | #475569 | Secondary text |
| `--border` | #E5E5E5 | Borders, dividers |
| `--accent` | #F1F5F9 | Hover fills |
| light section background | #F8FAFC | Every second section |
| `--brand-accent` | unset | Reserved for a later 60/30/10 accent test; leave empty |

There is no orange anywhere on the site, even though the app's CSS still defines `--orange`.

- Radius: copy the app's `borderRadius` override exactly (`DEFAULT`, `md`, `lg`, `xl`, `2xl`, `3xl` = 4px; `sm`, `xs` = 2px; `panel` = 6px). Sharp corners are the Movena look.
- Shadow: only `shadow-pop` (`0 1px 2px rgba(0,0,0,.04), 0 8px 24px -8px rgba(0,0,0,.18)`) on product mock-ups and the Funktioner dropdown.
- Font: Manrope, self-hosted with `next/font/local` from `app/fonts/manrope-latin-wght.woff2` (variable, `display: "swap"`, `--font-sans`), so visitors make no request to Google. Body uses `font-feature-settings: "cv11", "ss01"` and antialiased smoothing.
- Icons: lucide-react, `strokeWidth={1.5}`.

Marketing type and spacing (new, not in the app):

| Element | Desktop | Mobile |
| --- | --- | --- |
| H1 | 56px, line-height 1.05, 700, tracking -0.02em | 36px, 1.1 |
| H2 | 40px, 1.1, 700, tracking -0.015em | 28px, 1.15 |
| H3 large (step titles) | 30px, 1.15, 700, tracking -0.01em | 24px, 1.2 |
| H3 | 20px, 1.3, 600 | 18px |
| Body | 18px, 1.6, muted-foreground | 16px |
| Eyebrow | 12px, 600, uppercase, tracking 0.08em | same |
| Button | 48px tall, px-6, 16px 600 | full width in forms and CTAs |
| Content width | max 1280px, 80px side padding | 24px |
| Section spacing | 112px top and bottom | 64px |

## Rules

- Never invent copy, customer names, quotes, numbers, prices or ratings. Only customers, quotes and logos Samuel has approved go on the site (now RH Flyt and Athene Flyttefirma), and a made-up claim on a sales site is a trust and legal problem. When a copy slot is empty, render a visible placeholder like `[Mangler tekst: Hero H1]` so it can't ship by accident.
- Customer-facing text is Danish and addresses the reader as "I/jer". Samuel writes it; you place it verbatim. If a text doesn't fit the layout, tell him instead of rewriting it.
- The only call to action is "Bliv ringet op". No "Book en demo", no cal.com links, no second way in. On Home it scrolls to the form (`#kontakt`); elsewhere it links to `/da/bliv-ringet-op`. The one exception Samuel chose: five blog posts end with the text "Book en demo", linking to `/da/bliv-ringet-op`. Blog posts may also end with "Book en demo" without approval.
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
- Never push to `main` directly; it is production. Exception: blog posts (files in `content/blog/` and images in `public/blog/`) may be committed and pushed directly to `main` without a branch, preview or approval.

## npm audit

Never run `npm audit fix`, `npm audit fix --force` or `npm update <pkg>`; they rewrite far more than the advisory. Patch a vulnerable transitive dependency with a scoped entry in `overrides` in `package.json`, then `npm install`, and tell Samuel what you changed.

## Working with Samuel

- Start each session by restating the task in two lines and listing anything unclear. Ask before deleting files, changing URLs, touching another repo, or adding a dependency not listed above.
- Commit in small steps with clear messages.
- End each task with: what changed, what's still a placeholder, and what you need from Samuel next.
