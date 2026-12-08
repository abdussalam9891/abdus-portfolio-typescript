# CLAUDE.md — Abdus Salam Portfolio v2

This file is project memory for Claude Code. Read this before making changes. Keep it updated as decisions change — don't let it go stale.

## What this project is

A personal portfolio site for Abdus Salam, a full-stack developer based in New Delhi, India, working a full-time remote dev job while freelancing on the side. The site has **two audiences simultaneously**: freelance clients deciding whether to hire him for a project, and potential employers evaluating him for a role. It must work for both without feeling schizophrenic — case studies do the work for the freelance audience, the About page and skills section do the work for the employer audience.

Visual direction (premium redesign, December 2026): **modelled on imperialmilestone.com — type, colour and motion.** Funnel Display (regular weight, -3% tracking) for display headings, Inter for everything else. Colour follows Imperial's rhythm: light grey (#f5f5f5) and white sections alternating with large black rounded panels (`.section-dark`: Work, About, the case-study device scene) and a black footer; graphite cards on dark, hairline borders, solid black/white buttons. **No green, and no other brand colour** — the client asked for it removed; the `--accent*` vars exist only as names and resolve to ink. The earlier animation-heavy direction (scripted entry gate, ambient music, border beams, glows, gradient text, Bob Marley cover art, rotating anime/celebrity quotes) was removed because it read as a template and put friction between a client and the work. Motion now follows Imperial Milestone's patterns (see "Animation philosophy").

## Tech stack (non-negotiable)

- Next.js 14+, App Router, TypeScript strict mode
- Tailwind CSS
- Framer Motion — scroll-triggered reveals, page transitions, hover/micro-interactions
- No GSAP: it powered the removed entry sequence and was uninstalled. Don't re-add it; Framer Motion covers all motion
- Deployed to Vercel, subdomain only, no custom domain (`*.vercel.app`)
- No Three.js / WebGL / 3D — explicitly out of scope. The brief is "heavy 2D motion," not a 3D world.
- **One theme** (Imperial Milestone's palette): light sections plus `.section-dark` panels, which re-point the colour vars locally — use that class for any black section instead of hard-coding dark colours. No dark palette, no theme toggle, no `prefers-color-scheme` switching. Colours live as CSS vars on `:root` in `app/globals.css` — retune them there, and keep components reading the vars rather than hard-coding colours.

## Folder structure

```
/app
  /(site)
    /page.tsx                 → Home
    /work
      /page.tsx                → All case studies (10)
      /[slug]/page.tsx          → Individual case study detail
    /about/page.tsx
    /contact/page.tsx
    /setup/page.tsx             → Editor + extensions, rendered from /content/setup.ts
    /gear/page.tsx              → Hardware — route exists, content deliberately empty
    /privacy/page.tsx           → Privacy policy, rendered from /content/privacy.ts
    /layout.tsx                 → Root layout: fonts (Funnel Display, Inter, Geist Mono), Nav, Footer
  /api
    /contact/route.ts           → POST, contact form → Resend
    /views/route.ts             → GET/POST, the footer's visit total (see "Visit counter")
/components
  /ui                            → Buttons, badges, nav, generic primitives
  /motion                       → RevealText, RevealMedia, ExpandPanel, ScrollFillText, Marquee, SpinBadge, CountUp
  /ui
    DeviceFrame.tsx             → BrowserFrame / TabletFrame / PhoneFrame around screenshots
  /sections
    Hero.tsx
    WorkShowcase.tsx            → large alternating project cards (home + /work)
    ProjectVisual.tsx           → card visual (wraps DeviceScene)
    DeviceScene.tsx             → desktop + tablet + phone scene with parallax
    Services.tsx                → "What I do" + "How it works"
    AboutTeaser.tsx
    ContactBlock.tsx
    Faq.tsx                     → native <details> accordion + FAQPage JSON-LD on home
  /case-study
    CaseStudyHero.tsx
    CaseStudyContent.tsx
    CaseStudyGallery.tsx
/content
  /case-studies
    reisagri.ts
    roman-enterprises.ts
    bharatbhramana.ts
    dropwatch.ts
    gemora-storefront.ts
    gemora-dashboard.ts
    sher-e-bihar.ts, shatabdi.ts, ivps.ts, vikings.ts
  /case-studies/index.ts        → exports typed array, single source of truth for /work grid + detail pages
  setup.ts                      → editor/extension list; exports the SetupSection type that gear.ts reuses
  gear.ts                       → hardware list, empty until real kit is supplied; hasGearContent gates the footer link
  privacy.ts                    → privacy policy as typed blocks + PRIVACY_LAST_UPDATED
  quotes.ts                     → quotes FooterQuote rotates through above the footer links
  faq.ts                        → FAQ (home + contact). Answers must be true of how Abdus works: no prices, timelines or guarantees — those go in the quote
/lib
  motion.ts                     → shared Framer Motion variants (fadeUp, stagger, etc.) — define once, reuse everywhere, don't hand-roll variants per component
  reduced-motion.ts              → hook wrapping prefers-reduced-motion
  views.ts                       → Upstash Redis REST calls behind the visit counter; server-only (no NEXT_PUBLIC_ vars)
/public
  /images/work/{slug}/...        → screenshots per case study, optimized (see perf budget)
```

## Content data shape

Every case study is a typed object, not scattered JSX. Define once in `/content/case-studies/*.ts`:

```ts
export interface CaseStudy {
  slug: string;
  clientName: string;
  category: string;          // e.g. "B2B / Commodity Trading"
  oneLiner: string;          // shown on the grid card
  problem: string;           // what the client needed, 2-4 sentences
  approach: string;          // what Abdus actually built/decided, 2-4 sentences
  techStack: string[];
  outcome: string;           // status/result — live traffic, delivered, client type
  images: CaseStudyImage[];  // { src, alt, device?: "desktop" | "phone", aspect? }
  liveUrl?: string;
  featured: boolean;         // controls home page condensed grid
}
```

Do not invent metrics (traffic numbers, conversion rates) that weren't provided. If a number isn't known, describe outcome qualitatively ("live and in active use by the client's customers") rather than fabricating a stat — a client who asks about it in a call and gets a different answer than the site claims is worse than no stat at all.

## Animation philosophy

Modelled on imperialmilestone.com (GSAP there; Framer Motion here):

1. **Masked word reveals** on display headings (`components/motion/RevealText`) — on load for page titles, on scroll-in for section headings. Words rise with a slight tilt that straightens as they land, on the long expo `EASE_OUT` from `lib/motion.ts`.
   **Curtain reveals** on imagery: `RevealMedia` (hero portrait) and `DeviceScene` (project visuals) wipe open from the bottom (`EASE_IN_OUT`) while the contents settle from a 1.18 zoom. Keep the clip-path on a *child* of the element that `whileInView` observes: IntersectionObserver counts an element's own clip-path, so a fully clipped target never enters view.
   **Expanding panels:** `ExpandPanel` scales the black `.section-dark` panels (Work, About teaser) from 0.93 to full width as they scroll in. It is scrubbed by scroll, never timed.
2. **Scroll-scrubbed text fill** (`ScrollFillText`) for the About statement — words go from dim to white as you scroll.
3. **Oversized marquee** (`Marquee`) that drifts and is pushed by scroll. Its words must stay true to /content (kinds of clients).
4. **Rotating circular badge** (`SpinBadge`) turned by scroll, **count-up numbers** (`CountUp`), **parallax device frames** in `ProjectVisual`.
5. **No intro gate, no sound, no looping glows or beams.** Content is never hidden waiting for an animation — contact details and the form render visible.
6. **`prefers-reduced-motion` is mandatory.** Every motion component checks `lib/reduced-motion.ts` and renders static.
7. **Performance budget:** Lighthouse mobile performance ≥ 90 on the homepage. `next/image` for every image.
8. **Case study pages stay calm.** Don't animate body copy.

## Screenshots

Screenshots live in `/public/images/work/{slug}/` and are shown inside `PhoneFrame` / `BrowserFrame`, never raw. Crop browser chrome (tabs, bookmarks bar, scrollbar), any captured mouse cursor and phone status bars out of the file itself. Each project should have several desktop pages plus a tablet and a phone capture. Standard sizes: desktop 1466×734, tablet 550×734 (a 768px-wide layout scaled 0.716), phone 390×734; set `aspect` on any image that differs. Images default to `device: "desktop"`; set `"tablet"` / `"phone"` for the others. `DeviceScene` composes the first desktop, tablet and phone into the card and case-study visual; the case study then lists every other desktop page ("Pages") and every tablet/phone capture. Tablet and phone captures are taken by loading the live site's own pages in 390px / 768px iframes on the same origin. Avoid screenshots with close-ups of students (school sites) or named private individuals.

## Human-touch rules (no "AI-generated" look)

Drawn from an Ask HN thread on spotting vibe-coded sites, Adrian Krebs' "design slop" post and the Anti-AI-slop ban list (Dec 2026). Check every change against these:

- **Copy is specific to Abdus.** Real places (Sherghati, Gaya, Aurangabad, Delhi), real kinds of clients, real projects. No "empower / leverage / unlock / seamless", no headline that could sit on anyone's site.
- **Em dashes are rationed.** Use commas, colons, full stops or brackets in visible copy. (Code comments are fine.)
- **Sentence case everywhere.** No all-caps tracked labels (`.eyebrow` is plain sentence case), no Title Case categories.
- **No badge pill above the H1, no stat-banner row, no numbered 1-2-3 step cards, no grid of identical icon-on-top feature cards.** Services are a plain list; the process is a paragraph.
- **One primary button per view.** Secondary actions are text links. Tech stacks are written as a sentence, not rows of pills.
- **No status dots, glows, gradients or colour accent.** Black and greys only.
- **Vary radius by role** (inputs ~6px, cards ~14px, project panels ~20px, buttons pill) and **vary section spacing** by weight.
- **Motion:** masked heading reveals, project parallax, the marquee and the scroll-turned badge. No fade-up on every element, nothing pulsing or looping on its own.

## Visit counter

The footer shows a running total of visits (`lib/views.ts`, `app/api/views/route.ts`,
`components/ui/ViewCounter.tsx`). It is the site's only piece of stored state.

1. **It is a real count or it is nothing.** The number comes from an `INCR` on a
   single Upstash Redis key. If the store isn't configured or is unreachable the
   API returns `null` and the component renders an empty (height-reserved) slot.
   Never substitute a hardcoded or seeded figure — that is an invented metric,
   the same rule that governs case-study outcomes.
2. **Counted once per visit, not per page view.** Gated on a `visit-counted`
   `sessionStorage` key. A visitor
   reading six case studies is one visit; coming back tomorrow counts again.
   If `sessionStorage` throws, assume already-counted — undercounting beats
   counting one person on every navigation.
3. **No new dependency.** Upstash is reached over its REST API with a plain
   `fetch` and a bearer token. Don't add `@upstash/redis` or `@vercel/kv` for
   this; there is nothing for them to do.
4. **Two env pairs are accepted.** `KV_REST_API_URL`/`KV_REST_API_TOKEN` (Vercel
   Marketplace) or `UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN` (Upstash's
   own integration). Neither is `NEXT_PUBLIC_`, so the token never reaches the
   browser and `lib/views.ts` can only be called from the route handler.
5. **Nothing per-visitor is stored.** One integer, no IP, no user agent, no
   referrer, no per-visit rows. Keep it that way: the moment the site stores
   anything about *who* visited, it stops being a counter and starts being
   analytics, with the disclosure obligations that follow.

## Content pages: /setup, /gear, /privacy

Three content-driven pages, each rendered from a typed object in `/content` in
the same spirit as the case studies — data, not JSX scattered through a page.

- **`/gear` ships unlinked on purpose.** `content/gear.ts` exports an empty
  `GEAR_SECTIONS`; `hasGearContent` is what keeps it out of the footer, and the
  page says plainly that it isn't written yet. Do not populate it with invented
  hardware — fill it in when the real kit is supplied and the link appears by
  itself.
- **`content/privacy.ts` must stay true.** Every claim in it is checkable
  against the code: the sessionStorage keys it lists, the third parties it
  names, the statement that no analytics package is installed. **Anything that
  stores, counts, or sends data changes that file in the same commit**, and
  bumps `PRIVACY_LAST_UPDATED`. A policy describing a site you no longer run is
  worse than no policy.

## Coding conventions

- Components are function components, named exports, colocated types
- No `any` — this is TypeScript strict mode, treat type errors as build blockers, not warnings to suppress
- Motion variants live in `/lib/motion.ts` and are imported, never redefined inline per component
- Each case study page must render correctly with zero motion (reduced-motion path) — if it doesn't make sense with animation stripped, the content structure is wrong, fix the structure not the animation

## Commands

- `npm run dev` — local dev
- `npm run build` — production build, must pass with zero TS errors before considering a phase "done"
- `npm run lint` — must pass before considering a phase "done"

## What NOT to do

- Don't add a custom domain config — subdomain deploy only, per client decision
- Don't add a dark theme, a `ThemeToggle`, or `dark:` Tailwind variants — the site has one light theme (see tech stack). Don't bring back green or any colour accent.
- Don't add Gemora as internal/company-branded — Abdus has direct permission from his employer to show it; treat it as a normal case study, not a special/sensitive one
- Don't invent client testimonials, logos, or metrics not provided in `/content`
- Don't reach for Three.js/WebGL even if it would look cool — out of scope, agreed with client
- Don't reintroduce the entry gate or background audio — removed in the premium redesign. The rotating quotes came back at Abdus's request (Dec 2026), but only as `FooterQuote` at the top of the footer, listed in `content/quotes.ts`: a slow fade between quotes with no typewriter effect, holding still on the first quote under reduced motion. Don't put quotes back in the hero.
- Don't show raw browser screenshots with tabs/bookmarks visible — see "Screenshots"
- Don't seed, fake, or hardcode the visit counter, and don't add analytics, tracking pixels or per-visitor logging — see "Visit counter"
- Don't change what the site stores or sends without updating `content/privacy.ts` in the same commit
- Don't fill `content/gear.ts` with hardware Abdus doesn't own just to make the page look finished
- Contact (WhatsApp/phone/email) must be reachable within one click from any page — the nav's "Let's talk" button and the footer both link to WhatsApp
- `CONTACT.email` is the public address; `CONTACT.formInbox` is where Resend delivers form mail. Don't merge them until the Resend account can send to the public address
