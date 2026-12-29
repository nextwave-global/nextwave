# NextWave Global

Events, registration and community site for NextWave Global: public site, admin dashboard, Sequenzy emails.

**Stack:** Next.js 16 (App Router) · React 19 · Tailwind 4 · Supabase (Postgres + Storage) · Sequenzy · Vercel

## Setup

```bash
pnpm install
cp .env.example .env.local   # then fill in every value
pnpm dev
```

Open http://localhost:3000. The admin is at `/admin`.

## Database

Run the files in `supabase/migrations/` in order in the Supabase SQL editor
(`0001` to `0005`, then `0007` onwards; there is no `0006`).

| Migration | Adds                                                    |
| --------- | ------------------------------------------------------- |
| 0001-0003 | events, registrations, status view, speakers and flyers |
| 0004-0005 | payments and tokenized meeting links                    |
| 0007      | `events.registered` kept in sync automatically          |
| 0008      | testimonials                                            |
| 0009      | `event-images` storage bucket                           |
| 0010      | reminder tracking                                       |
| 0011      | team applications                                       |
| 0012      | admin scores and notes on applications                  |
| 0013      | automatic scores for applications                       |

## Environment variables

See `.env.example`. Missing Supabase variables will fail the build; add them in Vercel → Settings → Environment Variables, then redeploy.

## How it works

- **Public:** homepage (`/`), events (`/events`, `/events/[slug]`), library, careers, help.
- **Careers:** roles live in `data/careers.ts`. Set `open: false` on a role to stop taking applications. The form posts to `/api/applications`, and admins review and score at `/admin/applications` (criteria are in `lib/scoring.ts`). With `ANTHROPIC_API_KEY` set, Claude suggests a score for each new application (`lib/auto-score.ts`); an admin score always takes priority.
- **Seasonal theme:** Christmas visuals run December 1-26 and New Year ones December 27 to January 5 (Lagos time), then switch themselves off. Override with `NEXT_PUBLIC_HOLIDAY_THEME`.
- **Registration:** `POST /api/registration`. Free events email the meeting link immediately; paid events show bank details and a reference, and the link is emailed after an admin verifies payment.
- **Meeting links** are never public. `/api/meeting/[token]` redirects only for verified (or free) registrants.
- **Admin** (`/admin`): signed-cookie session, with a guided tour on each page (Guide button). Manage registrations, events, flyers, testimonials and applications.
- **Reminders:** `vercel.json` runs `/api/cron/reminders` daily at 07:00 UTC. Each registrant gets one reminder within 24 hours of the event.

## Scripts

`pnpm dev` · `pnpm build` · `pnpm lint` · `pnpm exec tsc --noEmit`

## Deploying

Push to the connected Git branch. Vercel builds automatically. Set all environment variables first, including `CRON_SECRET`.
