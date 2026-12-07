# Abdus Salam — Portfolio

Personal portfolio site for Abdus Salam, a full-stack developer based in New Delhi, India. Built to serve two audiences at once: freelance clients evaluating case studies, and employers evaluating skills and experience.

## Stack

- Next.js (App Router, TypeScript strict mode)
- Tailwind CSS
- Framer Motion for scroll reveals, page transitions, and micro-interactions

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it locally.

## Commands

- `npm run dev` — local dev server
- `npm run build` — production build (must pass with zero TS errors)
- `npm run lint` — lint check

## Visit counter

The footer shows a real total of visits, held as a single number in Upstash
Redis and reached over its REST API (no client library, no extra dependency).

Attach the store from the Vercel dashboard — **Storage → Create → Upstash
Redis** — and `KV_REST_API_URL` / `KV_REST_API_TOKEN` are injected into every
environment automatically; `vercel env pull .env.local` brings them down for
local dev. Upstash's own integration sets `UPSTASH_REDIS_REST_URL` /
`UPSTASH_REDIS_REST_TOKEN` instead, and either pair works.

With neither pair set the API returns `null` and the counter renders nothing —
the site is fine without it. Don't substitute a placeholder number.

## Project docs

- `CLAUDE.md`: product decisions, design direction and the rules
- `NOTES.md`: codebase map, how the pieces fit together, where to start for a task
- `ONBOARDING.md`: TypeScript and Next.js explained with this repo's code

## Deployment

Deployed to Vercel on a `*.vercel.app` subdomain, built automatically from
`main`. The three environment variables (`RESEND_API_KEY`,
`KV_REST_API_URL`, `KV_REST_API_TOKEN`) must be set in the Vercel project
settings as well as `.env.local`; each one is optional, and leaving it unset
simply switches its feature off.
