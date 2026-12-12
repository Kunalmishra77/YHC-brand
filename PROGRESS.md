# PROGRESS

Claude Code updates this file after every task. Humans update "Waiting on client" and sign-offs.

## Status
| Phase | Status | Branch | Started | Done | Acceptance |
|---|---|---|---|---|---|
| 00 Foundation | 🟡 Done except Supabase link/reset (waiting on yhc-dev keys) and Sentry (deferred) | feat/phase-00-foundation | 2026-10-02 | | 1 ✅ 2 ✅ (CI not run: no remote) 3 ⏳ 4 ✅ 5 ✅ |
| ★ Demo prototype (ADR-23) | ✅ All surfaces clickable on sample data | feat/phase-00-foundation | 2026-10-02 | 2026-10-02 | 70 routes 200/307/403 as intended; build ✅ |
| 01 Data layer | ⏳ | | | | |
| 02 Design system & website | ⏳ | | | | |
| 03 OTP, catalog & checkout | ⏳ | | | | |
| 04 Consultation booking | ⏳ | | | | |
| 05 Doctor Portal | ⏳ | | | | |
| 06 Recommendation & purchase | ⏳ | | | | |
| 07 Sales CRM | ⏳ | | | | |
| 08 Messaging & automation | ⏳ | | | | |
| 09 Fulfilment, care & refill | ⏳ | | | | |
| 10 Account & guarantee | ⏳ | | | | |
| 11 Admin & analytics | ⏳ | | | | |
| 12 Hardening & launch | ⏳ | | | | |

## Kit baseline (before Phase 00)
- 2026-10-02 · Schema migration + seed executed and behaviour-tested on Postgres 16 (stub auth/storage): holds, idempotent payment capture, late payments, credit consumption, reorder dates, lead stage rules + manual guard, jobs, RLS matrix incl. MFA-at-DB, hijack/escalation/reactivation blocks — all PASS (`supabase/tests/manual/`).
- 2026-10-02 · Independent review of the kit (35 findings: RLS gaps, payment atomicity, phase ordering, templates) — all addressed in schema + docs before handover (see docs/15 ADR-16…21).

## Log
<!-- YYYY-MM-DD · phase.task · what changed · FR IDs · tests -->
- 2026-10-02 · 00.2–0.8 · Next 16.3.8 scaffold (no kit files overwritten), strict TS, ESLint/Prettier, tokens + fonts, shadcn/ui, zod env · — · typecheck/lint ✅
- 2026-10-02 · 00.10–0.13 · Supabase browser/server/admin clients (+ lint restriction verified), money/time/result/errors utils, route skeleton, proxy role gates + requireRole, /api/health · — · unit ✅
- 2026-10-02 · 00.9/0.14–0.18 · supabase/config.toml (test OTP, TOTP, no email signup, 12 h session), scripts incl. CLI wrapper for hosted yhc-dev, Vitest + Playwright (smoke spec), CI workflow, pino logger, README · — · ✅
- 2026-10-02 · demo · pure domain logic reused later: availability engine, CRM stage map, plan pricing, guarantee eligibility, reorder guard, KPIs · FR-M3-2, FR-M7-3, FR-M6-4, FR-M11-4, FR-M10-5, FR-M13-1 · 82 unit/action tests ✅
- 2026-10-02 · demo · website, booking + checkout + /r + consult room, account, Doctor Portal, Sales CRM, Admin on in-memory store; role switcher /demo · M1–M14 (see commits) · build ✅, route sweep ✅

- 2026-10-05 · demo v2 (client brief) · trust/science-led site: video hero + glass start form, science/results/guarantee pages, sourced media (Mixkit/Unsplash, CREDITS.md); patient journey Details → 3D scan (demo) → assessment → health form → slot + ₹500 → portal → consult; scan in doctor + patient portals; footer + real Privacy/Terms/Refund text · ADR-26..28 · 88 tests ✅, build ✅, journey walked in browser ✅
- 2026-10-10 · demo v3 (client brief) · homepage rebuilt in the client's 15-section order (editorial "Hair Bureau" style, per-section visuals, seamless marquees, sticky journey stepper); 3D scan rebuilt as 7 guided zones (Forehead L/C/R, Top, Crown, Parting, Back; Forehead–Centre + Crown required, ≥ 4 captured) with camera sheet + upload fallback; testimonials consent-gated (none yet) · ADR-31 · 97 tests ✅, build ✅, 1440 + 390 px review ✅, 7-zone journey walked (scripts/journey-check.mjs) ✅
- 2026-10-18 · client assets · real logo + favicon, real product range (4 products × men/women) with pack photography, men/women switch on product pages, 21 per-ingredient photos cropped from the client's flat-lays, 63 collage tiles split (scripts/crop-grid.mjs), label marketer/manufacturer disclosure, finasteride safety note; concept images retired · ADR-32 · 97 tests ✅, build ✅, 1440 + 390 px review ✅ · label issues → docs/16 D6–D11
- 2026-10-19 · audit Baseline v1 response · master checklist docs/17 (54 findings mapped to code), client inputs docs/18, asset prompts YOUR_HAIR_COMPANY_ASSET_GENERATION_PROMPTS.md; demo access gate + signed sessions + demo-OTP claim rule (SEC-01/02/03), security headers, noindex, one funnel (name+mobile+OTP → scan → health form → book & pay; /assessment + /book redirect), hold survives refresh, guarantee 'On track', KPI fixes, hidden unconfirmed facts, compact homepage (−45 % desktop), video pause + lazy + re-encode, skip link, ≥12 px text, SEO (sitemap, OG cards, canonicals, titles, hyphenated concerns, JSON-LD), consent banner + funnel events (dormant until IDs) · ADR-33 · 140+ tests ✅, build ✅, e2e local ✅
- 2026-10-22 · visual-first redesign + range of 3 · 57 client-generated images live via slot registry (src/lib/slots.ts), plain English, Powder removed everywhere (CATALOG_REVISION 3), banner page intros, balanced grids, branded 404, empty-state art · ADR-34 · 140 tests ✅, build ✅, qa-visual/qa-layout ✅
- 2026-10-22 · cinematic redesign (client template library) · Lenis smooth scroll, pinned 3-act scroll-story hero with WebGL light, 4 scroll-scrubbed films from the client's Flow videos (hero bottle, scalp→root, dropper, capsules; watermark cropped; scripts/video-to-frames.mjs → public/media/seq), FilmBand + pinned science/journey sections, image CTA bands on every inner page, giant footer wordmark; `useRamp()` replaces array-form scroll transforms (ScrollTimeline drift bug) · ADR-35 · 140 tests ✅, build ✅, wheel-scroll capture ✅

- 2026-11-05 · real journey v1 (ADR-36) · migration `20261105000001_real_journey_v1` applied to the hosted DB (scans, scan_photos, leads.outcome/owner_name, settings); typed DB client (`src/lib/database.types.ts` generated from the live schema); real email-OTP sign-in + customer/lead/consent creation; scalp scan with in-browser photo checks (`src/lib/scan/analyse.ts`) and photo upload to the private bucket via `/api/scan/photo`; outcome by `scan.rules` (`src/lib/scan/rules.ts`); result page; real customer portal (overview + scans) and sales portal (leads, filters, take/release, stages incl. Sold, call log/notes, team names); staff login; doctor/admin/booking/cart/checkout routes hidden in the proxy; site copy moved to "free scalp scan → result → team calls" · 155 tests ✅, build ✅, preview in real mode ✅ (`/api/health` db ✅) · production switch waits on client Supabase setup (below)
- 2026-11-06 · sales portal v2 (ADR-37) · scan photos served through our domain (ISP block fix) + front camera first; team-visible scans (new photo consent wording `2026-11-06-team`, older scans stay private); sales: "Who are you?" per device, dashboard (calls due/overdue/new/mine/sold this week), one-tap Take, give to teammate, call results with auto next try, follow-ups (`next_action_at`), ready WhatsApp messages, Sold with product, Lost with reasons, customer + source details, scan answers + photos, call guide, history · tests ✅
- 2026-11-17 · responsive + content pass · every public page checked at 360 / 768 / 1280 px (scroll-walk screenshots + automated overflow/overlap checks) and the signed-in screens at 320–768 px; fixes: scan page sideways scroll, ingredient bubbles over the men/women switch, tablet layouts moved from md to lg (page intros, hero, journey steps, blog), orphan grid cells, /start form fits a laptop screen and comes first on phones, email gets a full-width row, lining numbers in the display font, science stats/citations, legal/FAQ dividers; content: FAQs rewritten for the scan journey, share image + default title/description, sign-up copy says email code, tablets/capsules no longer called prescription-only, Dr. Tyagi bio and product copy without the hidden consultation, consultation article hidden, contact form opens the visitor's email app (was sending nothing); journey: returning customers sign in with email + code, signed-in visitors see "Continue" instead of the form, a refresh mid-scan keeps the photos already saved · tests ✅ build ✅
- 2026-11-17 · policies follow the live journey (ADR-38) · privacy/terms/refund/shipping/medical disclaimer switch on `features.doctor_consult` / `features.shop` (off → scan + call back + team orders; privacy states the ADR-37 team-visible scans); guarantee hidden (`guarantee.enabled` default false; header/footer/legal links hidden); footer disclaimer updated; `legal.test.ts` added
- 2026-12-12 · outage fix · sign-up showed "check the email address" because the Supabase project was unreachable (DNS gone, pooler 'tenant not found', /api/health db:false) — most likely paused by the free plan. Send errors are now sorted (`lib/journey/otp-errors.ts`): only a bad address blames the email; outages say "try again in a few minutes" and are logged without the email; sign-in no longer says "no account" during an outage. Daily Vercel cron on /api/health keeps the project active

## Installed versions
Node 22.18.0 · pnpm 11.11.0 · Next 16.3.8 · React 19.2.8 · TypeScript 5 · Tailwind 4 · shadcn/ui (new-york, radix-ui) · zod 4.6.5 · @supabase/supabase-js 2.117.2 · @supabase/ssr 0.12.7 · supabase CLI 2.119.0 · react-hook-form 7.89 · date-fns 4.4 · date-fns-tz 3.2 · lucide-react 1.49 · motion 13.4 · pino 10.3 · vitest 5.0.3 · @playwright/test 1.63 · msw 3.0.1 · sonner, cmdk, react-day-picker, tw-animate-css (shadcn deps)

## Waiting on client (mirror of docs/12)
- [ ] Restore the paused Supabase project (dashboard → Restore) and decide: stay on free with the daily keep-alive, or Pro plan
- [ ] ADR-36 Supabase dashboard: custom SMTP (care@ + app password), email OTP templates (`supabase/templates/email-otp.html`), rate limit, site URL
- [ ] ADR-36 Sales login user care@yourhaircompany.com (then grant role `sales`)
- [ ] ADR-38 Counsel review of the policy text written for the live journey (privacy incl. team-visible scans, terms, refund, shipping, medical disclaimer)
- [ ] ADR-36 Confirm `scan.rules.older_age` (55) and pilot the photo thresholds on consented real photos
- [ ] ADR-36 Prescription product (finasteride solution) cannot be supplied without a doctor — decide how sales handle it
- [ ] ADR-38 Guarantee stays hidden until its terms are approved and the follow-up consultation can be booked
- [ ] D-P1 Guarantee terms
- [ ] D-P2 Product regulatory categories + licences
- [ ] D-P3 ₹500 credit confirmation
- [ ] D-P4 Consult cancellation/refund rules
- [ ] D-P5 Follow-up consult fee
- [ ] D-P6 Reorder validity
- [ ] D-P7 WhatsApp provider/number + API docs
- [ ] D-P8 Delivery SLA, pickup address, packaging
- [ ] D-P9 Consult-fee GST treatment
- [ ] D-P14 GST on plan orders (single line vs split)
- [ ] Razorpay test keys · [ ] Supabase projects (`yhc-dev` keys → .env.local, ADR-22) · [ ] Vercel team · [ ] Domain DNS access
- [ ] Dr. Tyagi photos, bio, registration no., signature · [ ] Product data & photos · [ ] Logo SVGs

## Decisions taken during build
- ADR-22 hosted Supabase `yhc-dev` instead of local Docker
- ADR-23 demo prototype first (DEMO_MODE, in-memory store, /demo role switcher)
- ADR-24 `muted`/`accent` follow shadcn semantics; brand accent = `brand`

### Demo known gaps (fix when the real phase lands)
- UI strings: surface copy is inline; extract to `src/i18n/en.ts` before Phase 12.
- Demo store shortcuts written by surfaces directly to `db()` (reschedule/cancel, claims, photos, consents, refunds, job retry) — replace with SQL functions/server code per phase.
- Not visually checked at 360 px in a browser (no browser available in this session) — do a manual pass.
- In-memory state: run as one process (`pnpm dev` / `pnpm start`); not suitable for serverless hosting.
- Sentry deferred; Playwright browsers not installed (`pnpm exec playwright install` when the network allows).

## Sign-offs
| Item | By | Date |
|---|---|---|
| UAT — Dr. Tyagi | | |
| UAT — Sales | | |
| UAT — Ops | | |
| UAT — Admin | | |
| Compliance checklist | | |
| Go-live | | |
