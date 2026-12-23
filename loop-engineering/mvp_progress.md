# MVP Progress

This file is the live state tracker for loop engineering. The agent should update it after each implementation loop, verification run, or blocker discovery.

## Current Status

- Overall status: `DEPLOYED` (https://quetschen-hannes.de)
- Current phase: `Production verification`
- Current task: `Awaiting human inputs`
- Last updated: `2026-12-22`
- Repository layout: application code lives in `frontend/`

## Local MVP Definition of Done

- [x] App runs locally
- [x] All public pages exist
- [x] Booking form validates input
- [x] Booking API endpoint exists
- [x] Database integration is implemented behind environment variables
- [x] Email integration is implemented behind environment variables
- [x] Spam protection is implemented behind environment variables
- [x] Placeholder artist content is clearly labeled and isolated
- [x] SEO basics are implemented
- [x] Legal placeholder pages exist
- [x] Lint passes
- [x] Typecheck passes
- [x] Tests pass
- [x] Production build passes
- [x] `loop-engineering/mvp_progress.md` is updated

## Integration MVP Definition of Done

- [x] Supabase project exists and required env vars are configured locally or in the target environment (local only so far)
- [x] `booking_requests` schema has been applied and verified
- [x] Booking API stores valid requests in Supabase
- [x] Resend account and verified sender are configured (domain `quetschenhannes.de`, local env so far)
- [x] Booking notification emails are received by the configured recipient (local test, Resend test sender)
- [x] Cloudflare Turnstile keys are configured (local env so far)
- [x] Turnstile verification rejects invalid submissions (verified locally with the real keys; production still to be checked after deployment)
- [x] Integration verification results are recorded in `loop-engineering/mvp_progress.md`

## Completed Tasks

### 1. Project Setup

- [x] Add `.gitignore`
- [x] Add `README.md` with local setup and env var documentation
- [x] Create Next.js App Router application
- [x] Enable TypeScript, Tailwind CSS, absolute imports
- [x] Configure ESLint and Prettier with lint/format scripts
- [x] Configure environment variable loading via `.env.example`
- [x] Add basic project folder structure
- [x] Verify production build

### 2. UI Foundation

- [x] Design tokens in `styles/globals.css`
- [x] Navbar, Footer, Hero, Section, Button, Card, form fields, PageLayout

### 3. Public Website

- [x] Home, About, Gallery, Videos, Contact pages with placeholder content

### 4. Booking Request System

- [x] Booking form with all MVP fields and states
- [x] Zod validation client-side and server-side
- [x] Sanitization and structured API errors
- [x] `/api/booking` endpoint with local fallback storage

### 5. Database Implementation

- [x] SQL migration for `booking_requests`
- [x] Supabase server client and insert function behind env vars

### 6. Email Notification Implementation

- [x] Plain text and HTML notification templates
- [x] Resend integration behind env vars with graceful failure

### 7. Basic Security

- [x] Server-side validation and sanitization
- [x] Turnstile widget and server verification (optional in local dev)
- [x] Secrets referenced only from environment variables

### 8. Performance Basics

- [x] Next.js Image usage, optimized fonts, scoped client components

### 9. SEO Basics

- [x] Metadata, Open Graph, sitemap, robots, Person/Musician structured data

### 10. Legal Pages

- [x] Impressum and Privacy Policy placeholder pages linked from footer

### 11. Local Verification

- [x] Lint, typecheck, tests, format, build
- [x] Booking API tested with valid and invalid payloads
- [x] Local storage fallback verified (`storage: local`)

## In Progress

- [ ] Keep-alive job (`IN_PROGRESS`): deployed with `CRON_SECRET`; first scheduled run succeeded on 2026-12-23; whether it prevents pausing still has to be observed; see Free-Plan Reliability

## Blocked Tasks

| Task                               | Required Input or Condition                                    | Owner       | Date       | Next Action                                                                      |
| ---------------------------------- | -------------------------------------------------------------- | ----------- | ---------- | -------------------------------------------------------------------------------- |
| Artist content approval            | Artist sign-off on the German texts researched on 2026-10-03; real testimonials | Human owner | 2026-10-03 | Review `frontend/content/site.ts`; add testimonials when available |
| Media rights and more photos       | Rights confirmation for the flyer photo and the third-party video; more and higher-quality photos | Human owner | 2026-10-03 | Confirm rights; add photos to `frontend/public/images/` |
| Legal approval                     | Legal check of the texts; data processing agreements; retention period; confirm the controller | Human owner | 2026-10-03 | Have the texts checked; accept the agreements of Vercel, Supabase, Resend and Cloudflare |

## Assumptions

- The site is built as a Next.js App Router application with TypeScript and Tailwind CSS.
- Node.js `24.x` was used for verification; project targets Node.js `20.x` LTS or newer per docs.
- npm is the package manager.
- Without Supabase credentials, booking requests persist to `frontend/data/booking-requests.json`.
- Without Resend credentials, bookings are saved but notification emails are skipped.
- Turnstile is enforced whenever both Turnstile keys are configured (changed 2026-10-03; previously production only).
- The site is in German (informal "du", as on the artist's flyer) and branded "Quetschen-Hannes".
- Hero, gallery and OG images are cropped from the flyer photo in `data/` (a photo of a printed flyer, so quality is limited).

## Assumptions Log

| Date       | Assumption                                                                             | Impact                                         | Revisit When                                 |
| ---------- | -------------------------------------------------------------------------------------- | ---------------------------------------------- | -------------------------------------------- |
| 2026-07-13 | Next.js App Router, TypeScript, Tailwind CSS, Node.js 20.x+, and npm are the baseline. | Guides setup and verification commands.        | Project initialization starts.               |
| 2026-07-13 | Local JSON file storage is acceptable when Supabase is not configured.                 | Enables local API testing without credentials. | Supabase credentials are provided.           |
| 2026-07-13 | Placeholder Unsplash images are acceptable for local MVP only.                         | Superseded 2026-10-03 by the flyer photo.      | —                                            |
| 2026-10-03 | Biography facts from public actor profiles and an event listing are accurate.          | About page and homepage texts.                 | Artist reviews the texts.                    |
| 2026-10-03 | Phone and email printed on the flyer may be published on the website.                  | Contact page, footer, structured data.         | Artist confirms public contact details.      |
| 2026-10-03 | Booking event types fit a party entertainer (Geburtstag, Hochzeit, ...).               | Booking form and validation enum.              | Artist confirms the list.                    |

## Verification Log

| Date       | Command or Check                    | Result | Notes                                    |
| ---------- | ----------------------------------- | ------ | ---------------------------------------- |
| 2026-07-13 | `npm install`                       | Pass   | 399 packages installed                   |
| 2026-07-13 | `npm run lint`                      | Pass   | After ignoring generated `next-env.d.ts` |
| 2026-07-13 | `npm run typecheck`                 | Pass   | No TypeScript errors                     |
| 2026-07-13 | `npm run test`                      | Pass   | 4 validation/sanitization tests          |
| 2026-07-13 | `npm run format:check`              | Pass   | After Prettier formatting                |
| 2026-07-13 | `npm run build`                     | Pass   | 13 routes generated                      |
| 2026-07-13 | `npm run dev`                       | Pass   | Dev server ready on port 3000            |
| 2026-07-13 | POST `/api/booking` valid payload   | Pass   | `storage: local`, `emailSent: false`     |
| 2026-07-13 | POST `/api/booking` invalid payload | Pass   | HTTP 400 with structured field errors    |
| 2026-10-03 | `npm audit fix` (no `--force`)      | Pass   | 13 → 9 vulnerabilities; critical cleared; `next` 15.5.27, `sharp` 0.35.5; only `package-lock.json` changed |
| 2026-10-03 | `npm run lint`                      | Pass   | After audit fix                          |
| 2026-10-03 | `npm run typecheck`                 | Pass   | After audit fix                          |
| 2026-10-03 | `npm run format:check`              | Pass   | After audit fix                          |
| 2026-10-03 | `npm run test`                      | Pass   | 4 tests, vitest 3.2.7                    |
| 2026-10-03 | `npm run build`                     | Pass   | 13 routes generated                      |
| 2026-10-03 | lint, typecheck, format:check, test, build | Pass | After public website content update (4 tests, 13 routes) |
| 2026-10-03 | POST `/api/booking` invalid payload | Pass   | HTTP 400 with German field errors        |
| 2026-10-03 | lint, typecheck, format:check, test | Pass   | After design and UX update (4 tests)     |
| 2026-10-03 | `next build` (temporary copy)       | Pass   | 13 routes; built outside `frontend/` because the dev server was running |
| 2026-10-03 | lint, typecheck, format:check, test | Pass   | After email notification update (11 tests in 3 files); build not re-run |
| 2026-10-03 | POST `/api/booking` valid payload   | Pass   | `storage: local`, `emailSent: false` (Resend not configured) |
| 2026-10-03 | Booking form → notification email   | Pass   | Owner received the email via Resend test sender (local dev) |
| 2026-10-03 | lint, typecheck, format:check, test | Pass   | After email HTML layout fix (11 tests); build not re-run |
| 2026-10-03 | lint, typecheck, format:check, test | Pass   | After reliability changes (16 tests in 4 files); build not re-run |
| 2026-10-03 | GET `/api/keep-alive` (dev server)  | Pass   | HTTP 200 `{"ok":true}` |
| 2026-10-03 | lint, typecheck, format:check, test | Pass   | After Turnstile fixes (19 tests in 5 files) |
| 2026-10-03 | `next build` (temporary copy, test keys) | Pass | Turnstile flow checked on port 3001 |
| 2026-10-03 | lint, typecheck, format:check, test | Pass   | After legal pages (19 tests); build not re-run |
| 2026-10-03 | lint, typecheck, format:check, test | Pass   | After image optimization (19 tests)      |
| 2026-10-03 | `next build` (temporary copy)       | Pass   | 13 static pages, 2 API routes            |
| 2026-10-03 | Turnstile with real keys (dev server) | Pass | Valid submission accepted; missing and forged tokens rejected (HTTP 400) |
| 2026-10-03 | Booking email from own domain       | Pass   | Owner received the email from `anfrage@quetschenhannes.de` |
| 2026-10-03 | Booking form → Supabase row         | Pass   | Row read back with the secret key; first attempt failed due to publishable key and `/rest/v1/` in the URL |

## Public Website Content (2026-10-03)

Section 3 of the MVP plan was filled with real content for "Quetschen-Hannes" (Hannes Ducke):

- Content source of truth: `frontend/content/site.ts` (German).
- Images: `frontend/public/images/quetschen-hannes.jpg` (hero, gallery), `quetschen-hannes-flyer.jpg` (homepage, gallery), `quetschen-hannes-og.jpg` (Open Graph), all derived from `data/IMG-20260716-WA0003.jpg`.
- Videos: YouTube IDs `-N4YfuetieY` (artist's own channel) and `Nzw2xUSu64c` (channel "Wir lieben Köpenick") from `data/youtube-links.txt`.
- Contact details: phone and email as printed on the flyer.
- Biography sources: schauspielervideos.de, neuestheater-hannover.de, neidig.org (via search summary), stadtleben.de event listing.
- Testimonials: one invented placeholder (labelled "Beispiel-Kundin (Platzhalter)") was added on 2026-10-03 at the owner's request to preview the layout. Removed on 2026-12-22 before deployment; add only real, approved quotes. The homepage section renders only when `testimonials` is non-empty.
- UI strings on public pages, navigation, footer, booking form and validation messages were translated to German; `<html lang>` is `de`.
- Impressum and Privacy pages were also translated to German (section 10, see Legal Pages and GDPR Review).

## Design and UX Update (2026-10-03)

- Colour scheme changed from violet to the flyer red (`--color-brand-*` in `frontend/styles/globals.css`), with warm neutrals and a dark footer.
- Display font "Caprasimo" (via `next/font`) for headings and the logo, to echo the flyer lettering. Font variables moved to `<html>` so theme tokens resolve (Geist was previously not applied either).
- Homepage: red hero with photo and two calls to action (enquiry form, tap-to-call), service cards, video teaser, three-step booking explanation, about teaser, closing call to action.
- Navigation: sticky header with enquiry button, icon menu button on mobile, active page marked, skip link.
- Videos load only after the visitor presses play (`components/media/LiteYouTube.tsx`, `youtube-nocookie.com`).
- Gallery lightbox: closes with Escape, locks page scroll, shows images uncropped.
- Contact page: tap-to-call and mail cards, larger form fields, placeholders, past dates disabled.
- The three booking steps (`bookingSteps` in `frontend/content/site.ts`) describe a generic process and need the artist's confirmation.

## Email Notification Update (2026-10-03)

- Notification email (subject, text and HTML) is now German; the event date is shown as DD.MM.YYYY.
- `replyTo` is set to the customer's address, so replying to the notification reaches the customer.
- Email failures no longer pass silently: skipped (not configured) is logged with `console.warn`, failed sends with `console.error`, each with the booking id only. A thrown network error is caught and does not fail the booking.
- Delivery verified on 2026-10-03: the owner configured Resend in `frontend/.env.local` (test sender `onboarding@resend.dev`), submitted the form locally and received the notification email.
- After that test the HTML email was rebuilt as a complete document with padding, because the last line was cut off in the owner's mail client. The owner has not yet confirmed the fix with a new test email.
- 2026-10-03: the domain `quetschenhannes.de` (registered at Porkbun) was verified in Resend; the four DNS records (DKIM, two CNAMEs, DMARC) resolve publicly. The owner received a test booking email from `anfrage@quetschenhannes.de`. Section 6 of the MVP plan is complete.
- Still open: a separate production API key and production env vars at deployment.

## Database Preparation (2026-10-03)

- `supabase/migrations/001_booking_requests.sql` now enables row level security on `booking_requests` and revokes access from the `anon` and `authenticated` roles. Only the service role key used by the server can read or write.
- 2026-10-03: the owner created the Supabase project (Frankfurt, Data API on, automatic table exposure off, automatic RLS on) and applied the script. Because automatic exposure is off, the script also grants the table to `service_role`.
- Verified: a booking submitted through the local form was stored (1 row, status `new`), read back with the secret server key. Not verified: that the publishable key is actually denied access.
- Saving failures are now logged with the database error, and the visitor sees a German error message.
- Two follow-up tasks were added to section 5 of the MVP plan (`docs/artist_booking_website_mvp_plan.md`) on 2026-10-03 (current status: see Free-Plan Reliability): a daily keep-alive job against Supabase's free-plan pausing, and sending the notification email even when the database is unavailable.

## Free-Plan Reliability (2026-10-03)

- DONE: if saving to Supabase fails, the booking is still delivered by email (`storage: "email-only"`). The email then carries a notice that it is the only record. The visitor sees an error only when database and email both fail. Covered by unit tests with mocked database and email; not tested against a really paused project.
- IN_PROGRESS: keep-alive job. `GET /api/keep-alive` runs a minimal query against `booking_requests`, and `frontend/vercel.json` schedules it daily at 05:00 UTC. Verified locally (HTTP 200). It only takes effect after deployment to Vercel with `CRON_SECRET` set; without the secret the endpoint returns 401 in production. Since 2026-12-22 it is deployed and sends five queries per run, because Supabase describes "a few" requests per day as sufficient. Whether that prevents pausing still has to be observed.

## Turnstile Preparation (2026-10-03)

- Bug fixed: the browser never saw the Turnstile site key, because public env vars were read dynamically (`process.env[name]`) and the widget's on/off switch depended on the secret key. With real keys the widget would not have rendered and the server would have rejected every booking. `getPublicEnv()` now reads `NEXT_PUBLIC_*` literally and enables the widget from the site key alone.
- Bug fixed: the widget was re-rendered on every form re-render (duplicate widgets). It is now rendered once, removed on unmount, shown in German, and reset after a failed submission because a token is single-use.
- Behaviour change: the server verifies tokens whenever both keys are set, not only in production, so it can be tested locally. This replaces the earlier assumption "Turnstile is enforced only in production".
- Messages are German; the English "Turnstile is disabled" note on the form was removed.
- Verified with Cloudflare's public test keys (always-pass) in a temporary production build on port 3001: widget renders once and yields a token, a browser submission succeeds, an API call without a token returns HTTP 400. Not verified: a rejected token (always-fail test secret) and the owner's real keys.
- 2026-10-03: the owner created the Turnstile widget (Managed mode; hostnames `quetschenhannes.de`, `quetschen-hannes.de`, `localhost`) and set both keys in `frontend/.env.local`. Verified on the dev server with the real keys: the widget shows success, a real form submission went through and the notification email arrived, a request without a token and a request with a forged token were both rejected with HTTP 400.
- Still open: the two keys in Vercel's environment variables at deployment. Turnstile is already described in the privacy policy (section 5, "Spam-Schutz").

## Legal Pages and GDPR Review (2026-10-03)

Status: `DONE` — Impressum and privacy policy are complete in German with the owner's details; the GDPR review was done as a technical review. None of this is legal advice and no lawyer has checked the texts.

Pages:

- `/impressum`: provider details (§ 5 DDG), contact, VAT ID, consumer dispute statement, link liability. The sections "Redaktionell verantwortlich" and "Bildnachweis" were removed on 2026-10-03 at the owner's request.
- `/privacy`: controller, hosting, booking form (Supabase, Resend), Turnstile, YouTube, fonts, direct contact, third-country transfers, rights, date.
- Legal details live in `frontend/content/legal.ts`. Values starting with `TODO` are rendered with a yellow highlight so they cannot go live unnoticed.
- The booking form now shows a privacy notice with a link to the privacy policy above the send button.

The postal address (Luisenstraße 10, 12557 Berlin) was supplied by the owner on 2026-10-03.

The owner confirmed on 2026-10-03 that there is no VAT ID; the section is hidden (`vatId` is empty). Section 10 of the MVP plan is complete, with the texts still unchecked by a lawyer.

Still to confirm with the artist:

- Confirmation that "Hannes Ducke" is the legal name and that he, not the site builder, is the controller.

GDPR review findings (technical):

- No analytics, advertising or tracking code and no own cookies in the codebase; in the browser the homepage makes no third-party requests. A cookie banner is therefore not needed as long as this stays true.
- Fonts are self-hosted by `next/font`; no request to Google.
- YouTube: only loads after a click, via `youtube-nocookie.com`; preview images are proxied through the site's own image endpoint.
- Turnstile: Cloudflare's script loads when the contact page opens, without prior consent. The policy relies on legitimate interest and "strictly necessary" (§ 25 Abs. 2 Nr. 2 TDDDG); this is a common position but not undisputed, and is the point most worth a lawyer's opinion.
- Booking data: stored in Supabase (Frankfurt) behind row level security; sent by Resend (EU sending region); server logs contain only the booking id.
- Open for the owner: accept the data processing agreements of Vercel, Supabase, Resend and Cloudflare; confirm the retention period (draft: twelve months, `retentionPeriod` in `legal.ts`) and actually delete old rows; verify the third-country transfer wording against each provider's current terms; re-check the hosting section once the site is deployed on Vercel.
- Published personal data: the artist's phone number and email are on the site and in the public repository; needs his confirmation.

## Image Optimization (2026-10-03)

- AVIF is now served first, WebP as fallback (`images.formats` in `frontend/next.config.ts`). Measured on the dev server for the hero photo at 640px width: 18.4 kB AVIF vs 28.2 kB WebP (about 35% smaller); source JPEG is 127 kB.
- `sizes` hints on all images now state the real rendered width, so browsers stop requesting oversized versions. In the browser at 1280px the hero (shown at 479px) loads the 640px version.
- Optimized images are cached for 31 days (`minimumCacheTTL`).
- Removed the three unused placeholder SVGs and the Unsplash remote pattern.
- Not improvable in code: the photo itself is a photograph of a printed flyer. Better source photos remain a human input.

## Deployment Preparation (2026-12-22)

- The owner chose Vercel's free Hobby plan. Its terms allow only "personal or non-commercial use", and this site advertises paid performances, so Vercel may object or disable the project. Asking Vercel support is recommended; the fallback is Vercel Pro or another host.
- The invented placeholder testimonial was removed, so the homepage section is hidden.
- lint, typecheck, format:check, test (19 tests) and build pass on 2026-12-22.
- After the keep-alive change (five queries per run, new test file): lint, typecheck, format:check, test (22 tests) and build pass on 2026-12-22.
- `NEXT_PUBLIC_SITE_URL` is `https://quetschen-hannes.de` in Vercel (type "Config", because Vercel rejects public variables of type "Secret"); the local value is `http://localhost:3000`.
- Main address is `quetschen-hannes.de`. `www.quetschen-hannes.de`, `quetschenhannes.de` and `www.quetschenhannes.de` redirect to it (308). DNS at Porkbun: A `216.198.79.1` for both domains, CNAME `www` to `0d4712efc241682a.vercel-dns-017.com`. The previous values were ALIAS and wildcard CNAME to `pixie.porkbun.com`. The Resend records on `quetschenhannes.de` must stay; emails are still sent from that domain.
- 2026-12-22: Vercel project `artist-booking-website` created (root directory `frontend`, all nine variables set for Production only) and deployed to https://artist-booking-website.vercel.app. All public routes return 200, `/api/keep-alive` returns 401 without the secret, and an empty booking returns 400.
- Server functions are pinned to Frankfurt (`regions: ["fra1"]` in `frontend/vercel.json`), close to the Supabase database. The first deployment ran them in Washington, D.C.
- Vercel marks cron jobs as legacy in favour of "Schedules"; migrate the keep-alive job at some point.
- 2026-12-22, verified on the live domain: HTTPS and all redirects work; sitemap and Open Graph links use the main address; a booking by the owner passed Turnstile and the email arrived; requests without a token and with a forged token were rejected (HTTP 400).
- 2026-12-22: Supabase had paused the inactive project, so that booking was delivered by email only (the fallback worked). The project was resumed; URL and keys are unchanged and the table is intact (3 rows).
- 2026-12-22: after the project was resumed, a second live booking by the owner was stored in Supabase (4 rows, all fields filled).
- 2026-12-23: first scheduled run of the keep-alive job succeeded at 05:46 UTC: five requests with status 200 in the Supabase API logs (checked in a separate session; Vercel shows no invocation count).
- Still open: whether five queries per day prevent pausing.

## Copy of the Request for the Visitor (2026-12-23)

Status: `DONE` — on 2026-12-23 the owner confirmed that a live test request delivered both the notification and the copy.

- Optional checkbox in the booking form (`send_copy`, off by default, not stored in the database).
- The copy is sent only after the request was stored or emailed to the artist. A failed copy does not fail the request; the visitor is told.
- Replies go to the public contact address; the notification inbox is not exposed. The subject contains no visitor input, because anyone can enter a foreign address. Turnstile limits abuse.
- The privacy policy (section 4) mentions the copy.
- lint, typecheck, format:check, test and build pass; checkbox checked in the browser at desktop width and without horizontal overflow at 375px.

## Draft of an Unsent Request (2026-12-23)

Status: `DONE`

- Unsent form input is kept in `sessionStorage` (`frontend/lib/booking-draft.ts`) until the request is sent or the tab is closed. The Turnstile token is left out. The privacy policy (section 4) mentions it.
- Checked in the browser: all fields survive a visit to the privacy page and a reload.

## Business Cards (2026-12-23)

- Print files in `print/visitenkarte/`: single card 85 × 55 mm and large card 170 × 110 mm (both with 3 mm bleed), plus duplex A4 sheets with 10 and 2 cards.
- The QR code points to `https://quetschen-hannes.de` and was decoded successfully from the rendered cards.
- Fronts on the A4 sheets have white gaps between the cards so the cutting edge is visible; the backs run through to hide a small duplex offset. Not yet confirmed with a new test print.
- The PDFs are rendered from the HTML files of the same folder with headless Edge.
- Open: confirm the photo rights for printed use.

## Dependency Audit Notes

Remaining `npm audit` findings after the 2026-10-03 non-breaking fix (9: 3 moderate, 6 high). All require `npm audit fix --force` and were intentionally left:

- `postcss` 8.4.31 bundled inside `next` 15.x (high): build-time only; fix requires `next` 16.x (breaking). Revisit when upgrading to Next.js 16.
- `braces` → `micromatch` → `fast-glob` → `eslint-config-next` (high): lint tooling only; forced fix would downgrade `eslint-config-next` to 14.x.
- `vitest` / `@vitest/mocker` (moderate): test tooling only; fix requires vitest 5 (breaking).

## Manual QA Notes (Local)

- 2026-10-03 (design update, dev server): checked `/`, `/about`, `/gallery`, `/videos`, `/contact` at desktop width and 375px. Fonts and colours apply, mobile menu opens, lightbox opens and closes with Escape, video swaps to the player on click, no horizontal overflow. Not checked: actual video playback, booking form submission, Impressum and Privacy pages, keyboard-only navigation.

- 2026-10-03: checked `/`, `/about`, `/gallery`, `/videos`, `/contact` against the production build on port 3001: all routes return 200, images load, both YouTube embeds render, no console errors, no horizontal overflow at 375px width. Booking form submission was not re-tested in the browser.

- Public routes implemented: `/`, `/about`, `/gallery`, `/videos`, `/contact`, `/impressum`, `/privacy`
- Navbar and footer render on all pages; legal links wired
- Booking form includes loading, success, and error states
- Gallery lightbox implemented as client component
- Full responsive manual QA on multiple devices deferred to human owner; layout uses responsive Tailwind utilities

## Next Suggested Tasks

1. Human owner: have the artist review the texts in `frontend/content/site.ts`, confirm media rights, and supply more photos and real testimonials
2. Human owner: have the legal texts checked and accept the providers' data processing agreements
3. Human owner: ask Vercel support whether the site is allowed on the Hobby plan
