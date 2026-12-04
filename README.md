# ProductDNA

Product intelligence for AI commerce: score a product catalog, enrich it with grounded AI, test the lift, export clean data.
Next.js 15 · React 19 · TypeScript · Tailwind · Supabase (auth, Postgres, RLS) · Gemini (optional) · Selar payments.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in (see below).
3. In Supabase → SQL Editor, run `supabase/migrations/001_schema.sql` once. All objects are prefixed `pdna_` so they never collide with other apps in the same project.
4. In Supabase → Authentication → URL Configuration, add your site URL and `<site>/auth/callback` as redirect URLs. Decide whether email confirmation is required (sign-up shows a "check your inbox" message when it is).
5. `npm run dev`

## Environment variables
| Variable | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | browser+server | Supabase project (anon/publishable key only) |
| `NEXT_PUBLIC_SITE_URL` | browser | Canonical URL |
| `NEXT_PUBLIC_SELAR_*_URL` | browser | Selar checkout links per plan |
| `SUPABASE_SERVICE_ROLE_KEY` | server only | Used only by the Selar webhook |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | server only | AI enrichment. If unset, a labelled rules-based fallback runs instead |
| `SELAR_WEBHOOK_SECRET` | server only | Shared secret for `/api/webhooks/selar` |

Never commit `.env.local`. On Vercel, add the same variables in Project Settings.

## Features
- Public site: homepage plus how-it-works, Google Ads, Meta Ads, AI discovery, onsite, enterprise, agencies, case studies, pricing, blog, research, FAQs, about, press, careers, contact, demo, free audit, legal pages.
- Auth: sign-up, login, logout, password reset, protected `/app` routes (middleware + RLS).
- App: overview with gap analysis, catalog (CSV import/export, deterministic scoring, AI enrichment with credit metering), experiments (lift + significance), billing, settings.

## Payments
Plan buttons open the Selar links and log a `pending` request. A redirect never activates a plan. Activation requires the verified webhook (`/api/webhooks/selar`, secret header) or an admin SQL update:
`update pdna_profiles set plan='growth', plan_status='active' where email='user@example.com';`
The Selar webhook payload shape is unverified; confirm it in your Selar dashboard before relying on it.

## Known limitations
- Reference "benchmark" figures on the marketing pages are illustrative, not customer claims; no testimonials are fabricated.
- Blog posts are listing cards only (no article pages yet).
- AI enrichment needs `GEMINI_API_KEY`; none was supplied.
