# Decisions to make at go-live

Open choices and the launch checklist for the redesign that replaced the old Next 13 site
in this repo.

## `/` to `/da` redirect: temporary or permanent

- **Now:** temporary (307), set in `next.config.ts` (`permanent: false`).
- **Why temporary for now:** browsers and Google remember a permanent (308) redirect for a
  long time. While the URL structure can still change, a temporary redirect is easy to undo.
- **Decide at go-live:** whether to make it permanent. That depends on the final URL
  structure (Danish only, or English added later) and the redirects from the old site's
  URLs. Samuel decides; until then it stays temporary.

## Feature page slugs

- **Now:** `/da/funktioner/<slug>` with `crm`, `opgavestyring`, `automationer`,
  `oekonomistyring`, `app`, `tilbudsformular`, `salg`, `lagerstyring` (`lib/data/features.ts`).
- Checked against the old site: its feature pages were never public,
  so there are no ranked feature URLs to keep. The Danish slugs match the old site's.

## Launch checklist

1. **Vercel**: this repo is already the `website` project with movena.io on it. Merging the
   branch to `main` is the launch. Instant Rollback in Vercel brings the old site back.
2. **Environment variables** on `website` (see `.env.example`): add `MOVENA_SALES_INBOUND_KEY`
   (= Movena Sales' `INBOUND_TOKEN`). Check that `POSTMARK_SERVER_TOKEN` is there for Preview
   and Production. Optional: `SLACK_LEAD_WEBHOOK_URL` (backup only), `LEAD_EMAIL_TO`,
   `LEAD_EMAIL_FROM`.
3. **Movena Sales**: the form posts to its `inbound-lead` function (Movena-io/market-map,
   `supabase/functions/inbound-lead`), which creates the lead and posts to Slack #pipeline.
4. **Test lead** on the preview: it must arrive in Movena Sales, Slack and email.
5. **Privacy policy** (`/da/privatliv`) reviewed: processors, transfers to the USA, storage
   periods, Google Analytics. Fill in the date at launch.
6. **Google Analytics**: loads only after consent in the cookie banner. Check that the data
   retention in GA is 14 months or less, as the policy says.
7. **Testimonial**: Henning's written OK for the quote, name and both logos.
   Nicolai (De Skaldede Flyttemænd): OK given (Samuel, 4.12.2026). The logo is a redraw of
   the 101px file from their website; swap in an original file if they send one.
8. **After launch**: submit `https://movena.io/sitemap.xml` in Google Search Console and check
   the redirects; decide on the permanent `/` → `/da` redirect (above).
