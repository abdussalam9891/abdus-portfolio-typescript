# NOTES.md — codebase map

Working notes for whoever is in this repo, including future-me after a few
months away. `CLAUDE.md` says *what was decided and why* (product rules,
the design direction, things not to do). This file says *where the code is
and how it fits together*.

If you are new to TypeScript or Next.js, read **`ONBOARDING.md`** first. It
explains the language and framework using this repo's own files as examples.
Come back here for the map.

Last checked against the code: December 2026, after the premium redesign.

---

## 1. The 60-second version

One visitor-facing Next.js site. Eight pages (home, work index, work detail,
about, contact, setup, gear, privacy) plus two API routes. No CMS, no auth,
no database apart from one integer: the footer's visit total. Everything the
site shows is one of:

- **hard-coded content** in `/content/*.ts` (case studies, FAQ, the setup
  and gear lists, the privacy policy), all typed objects;
- **fetched on the server and cached for an hour** (the GitHub contribution
  graph on /about);
- **one number read from Redis** (the visit counter, §9);
- **posted out** (contact form → Resend → inbox).

So nearly every page is static HTML built at deploy time. The interesting
code is the motion layer (§6) and the device-frame screenshots (§5), not the
data.

```
Every route
  └─ app/layout.tsx          fonts, <html>, <body>
       ├─ Nav                 sticky header, "Let's talk" → WhatsApp
       ├─ {children}          the page
       └─ Footer              black panel, links, WhatsApp, ViewCounter
```

There is no entry animation, no audio and no theme toggle. All three existed
before the redesign and were removed on purpose (see `CLAUDE.md`).

---

## 2. Stack and versions

| Thing | Version | Notes |
|---|---|---|
| Next.js | 16.3.4 | App Router, Turbopack (`next.config.ts` sets `turbopack.root`) |
| React | 19.2.8 | Server Components by default |
| TypeScript | 5.x | `strict: true`, path alias `@/*` → repo root |
| Tailwind CSS | v4 | **CSS-first config**: there is no `tailwind.config.js` |
| Framer Motion | 13.x | all motion on the site |
| react-icons | 5.x | `Si*` brand marks, `Fi*` feather, `Fa*` Font Awesome 6 |
| resend | 6.x | contact form email delivery |

That's the whole dependency list. GSAP was removed with the entry sequence;
don't add it back. `AGENTS.md` at the root is written by `next dev` and
reminds you that this Next version may differ from what you (or an LLM)
remember. The real docs are in `node_modules/next/dist/docs/`.

Fonts come from `next/font/google` in `app/layout.tsx`, so they're
downloaded at build time and self-hosted:

| Font | CSS var | Tailwind | Used for |
|---|---|---|---|
| Funnel Display | `--font-funnel-display` | `font-display` | display headings, via `.heading-display` |
| Inter | `--font-inter` | `font-sans` | everything else (set on `body`) |
| Geist Mono | `--font-geist-mono` | `font-mono` | project numbers (`01`, `02`) and small labels |

---

## 3. Folder tour

```
app/
  layout.tsx              root layout: fonts, Nav, Footer
  globals.css             design tokens + the hand-written CSS classes
  icon.svg, favicon.ico   site icon (black square, white "A")
  (site)/                 route group: groups files, adds nothing to URLs
    page.tsx              /
    work/page.tsx         /work
    work/[slug]/page.tsx  /work/reisagri, etc.
    about/page.tsx        /about
    contact/page.tsx      /contact
    setup/page.tsx        /setup    editor + extensions
    gear/page.tsx         /gear     hardware, unwritten (see content/gear.ts)
    privacy/page.tsx      /privacy
  api/contact/route.ts    POST /api/contact
  api/views/route.ts      GET/POST /api/views  (visit counter, §9)

components/
  ui/           generic primitives: Button, Nav, Footer, DeviceFrame, Toast…
  motion/       RevealText, ScrollFillText, Marquee, SpinBadge, CountUp
  sections/     whole page sections; know about page content
  case-study/   pieces used only by /work/[slug]

content/
  case-studies/   one file per project + types.ts + index.ts
  faq.ts          FAQ for home and contact
  setup.ts        editor list; gear.ts reuses its types
  gear.ts         hardware list, empty on purpose
  privacy.ts      the privacy policy as typed blocks

lib/            framework-free helpers (motion variants, contact details,
                device-image helpers, GitHub fetch, Redis calls, icons)
public/
  images/work/<slug>/   case-study screenshots (.webp)
  images/about/         portrait
  files/                resume PDF
```

**The `ui` / `motion` / `sections` / `case-study` split is the useful
convention.** `ui/*` and `motion/*` take props and render; they don't import
from `content/*`. `sections/*` may import `ui/*`, `motion/*`, `lib/*` and
`content/*`.

---

## 4. Content: how a case study becomes pages

`content/case-studies/` is the single source of truth. Ten project files,
one exported object each, all typed by `CaseStudy` in `types.ts`:

```
types.ts               CaseStudy, CaseStudyImage, default aspect ratios
sher-e-bihar.ts        ─┐
shatabdi.ts             │
reisagri.ts             │
vikings.ts              │
gemora-dashboard.ts     │  one exported const each
ivps.ts                 │
roman-enterprises.ts    │
bharatbhramana.ts       │
gemora-storefront.ts    │
dropwatch.ts           ─┘
index.ts               caseStudies[] (display order) + getCaseStudy(slug)
                       + getFeaturedCaseStudies()
```

**The file name is not always the slug.** `shatabdi.ts` is
`shatabdi-public-school`, `vikings.ts` is `vikings-gym`, `ivps.ts` is
`indo-valley-public-school`. Links use the slug, so check the `slug:` field.

The order of the array in `index.ts` is the display order, strongest first.
Five are `featured: true` (Sher-e-Bihar, Shatabdi, REISAGRI, Vikings, Gemora
dashboard) and appear on the home page.

| Where | Uses |
|---|---|
| `/` home | `getFeaturedCaseStudies()` → `WorkShowcase` |
| `/work` | `caseStudies` (all ten) → `WorkShowcase showHeader={false}` |
| `/work/[slug]` | `getCaseStudy(slug)`, `notFound()` if missing |
| `/work/[slug]` build | `generateStaticParams()` pre-renders all ten |
| `Services` | hard-coded links to specific slugs (keep them in step) |

**To add a case study:** create `content/case-studies/foo.ts`, import it in
`index.ts` and put it in the array where it should appear, then add
screenshots under `public/images/work/foo/`. The grid, detail page, metadata
and static params all come from the array.

Optional fields: `role` (a short "Design & build" label on the card),
`liveUrl`, `liveNote` (one-sentence caveat beside the live link),
`demoCredentials` (a read-only login, shown with copy buttons on the detail
page so a visitor doesn't hit a login wall).

House rule from `CLAUDE.md`: **never invent metrics.** `outcome` is
qualitative unless a real number was supplied.

---

## 5. Screenshots and device frames

Each `CaseStudyImage` has `src`, `alt`, an optional `device` (`"desktop"`
default, `"tablet"`, `"phone"`) and an optional `aspect`. Standard capture
sizes, with matching defaults in `types.ts`:

| Device | Size | Default `aspect` |
|---|---|---|
| desktop | 1466×734 | `"1466 / 734"` |
| tablet | 550×734 (a 768px layout scaled 0.716) | `"550 / 734"` |
| phone | 390×734 | `"390 / 734"` |

Set `aspect` only when a capture differs. Crop browser chrome, cursors and
phone status bars out of the file itself; the frames add their own.

The pieces:

- **`lib/device-images.ts`**: `deviceOf(image)`, `aspectOf(image)` and
  `splitByDevice(images)`, which returns every desktop/tablet/phone image plus
  the *first* of each.
- **`components/ui/DeviceFrame.tsx`**: `BrowserFrame` (three grey dots and the
  site's domain, never a real browser capture), `TabletFrame`, `PhoneFrame`.
  Server components; the screenshot is a `next/image` with `fill` inside a box
  that has the capture's `aspect-ratio`, so nothing is cropped.
- **`components/sections/DeviceScene.tsx`**: the "three screens on a desk"
  composition. Desktop at the back, tablet to the right, phone in front. Each
  layer has its own scroll parallax (§6). It lays itself out for whatever
  subset exists: desktop only, desktop + phone, or all three.
- **`ProjectVisual`**: a thin wrapper, `DeviceScene size="card"`, used by
  `WorkShowcase`.
- **`CaseStudyGallery`**: on the detail page, three parts: the `DeviceScene`
  at `size="hero"` in a black panel; "Pages" (every desktop capture after
  the first, in `BrowserFrame`s); and "On phones and tablets" (every
  tablet and phone capture, bottoms aligned).

So the **first** desktop, tablet and phone images are the ones in the scene
and on the card. Put the best capture of each first.

---

## 6. The motion system

Modelled on imperialmilestone.com. Everything is Framer Motion, and every
moving thing has a reduced-motion path.

### The components (`components/motion/`)

| Component | What it does | Where |
|---|---|---|
| `RevealText` | Display heading whose words slide up out of a mask, one after another. `trigger="mount"` plays on load (page titles), `"view"` on scroll-in (section headings). Optional `muted` tail renders dimmer. | Hero, WorkShowcase, Services, Faq, /work, /contact titles |
| `ScrollFillText` | A statement whose words go from faint to full as you scroll, scrubbed to scroll position. | AboutTeaser |
| `Marquee` | Huge display-type strip. Drifts on its own (CSS `.marquee-track`) and is pushed sideways by scroll (Framer `useScroll`). | Home, under the hero |
| `SpinBadge` | Circular text badge rotated by page scroll. Decorative, `aria-hidden`. | Hero, over the portrait |
| `CountUp` | Number that counts up from 0 when scrolled into view. | **Not used anywhere yet** |

Plus two pieces of motion that live outside that folder:

- **Device parallax** in `DeviceScene`: three `useTransform`s on the same
  `scrollYProgress`, with the back layer moving least and the front most.
  Hovering the project card also lifts each frame a few pixels (CSS
  `group-hover`).
- **Entrance fades** with the shared `fadeUp` / `staggerChildren` variants:
  hero intro copy, nav, case-study hero, `CaseStudySection`, setup and
  privacy cards.

### Shared variants (`lib/motion.ts`)

Import these; **don't hand-roll variant objects in a component**
(`CLAUDE.md` convention).

- `fadeUp`: 24px rise + fade. `staggerChildren`: parent orchestrator.
- `wordRevealContainer` / `wordReveal`: the masked heading reveal.
- `slideInLeft`: the nav's back button appearing off the home page.
- `scaleIn`, `crossFade`: defined but **not currently used**.

Every ease on the site is `[0.16, 1, 0.3, 1]` (an ease-out-expo curve). If you
write a one-off `transition`, use that.

### Reduced motion (`lib/reduced-motion.ts`)

```ts
export function useReducedMotion(): boolean   // live; updates if the OS setting flips
```

Built on `useSyncExternalStore` with a server snapshot of `false`, so there's
no hydration mismatch. The usual pattern:

```tsx
const reduced = useReducedMotion();

<motion.section
  initial={reduced ? "visible" : "hidden"}   // start in the final state
  whileInView="visible"
  viewport={{ once: true, margin: "-80px" }}
  variants={fadeUp}
/>
```

Scroll-driven components drop the motion value instead:
`style={reduced ? undefined : { y }}`. `ScrollFillText` renders a plain
`<p>` under reduced motion.

CSS has a safety net at the top of `globals.css` that collapses every
transition and animation to 0.01ms, and a block at the bottom that stops the
marquee and the button lift.

### What deliberately doesn't move

- **`ContactBlock`**: no animation at all. Contact details that are still
  fading in read as missing.
- **Case-study body copy**: only the section container fades in, once.
- **`Faq`**: native `<details>`; only the plus icon rotates.
- Nothing loops or pulses on its own except the marquee drift.

---

## 7. Rendering model: which components run where

Everything is a **Server Component** unless the file starts with
`"use client"`.

**Client (`"use client"`):** `Nav`, `Toast`, `ViewCounter`,
`DemoCredentials`, every file in `components/motion/`, `Hero`,
`WorkShowcase`, `DeviceScene`, `AboutIntro`, `ContactForm`,
`GithubActivity`, `SetupContent`, `PolicyContent`, `CaseStudyHero`,
`CaseStudySection` (in `CaseStudyContent.tsx`), `lib/reduced-motion.ts`.

**Server:** `app/layout.tsx`, every `page.tsx` and `route.ts`, `Footer`,
`Button`, `Badge`, `BackButton`, `LiveSiteLink`, `DeviceFrame`,
`ProjectVisual`, `Services`, `AboutTeaser`, `ContactBlock`, `Faq`,
`CaseStudyGallery`, everything else in `lib/` and all of `content/`.

Worth noticing:

1. **`Button` stays a server component.** Its hover lift is CSS
   (`.btn-premium`), so a hover state doesn't pull every section that renders
   a button into the client bundle.
2. **Server components render client children freely.** `Footer` (server)
   renders `ViewCounter` (client); `AboutTeaser` (server) renders
   `ScrollFillText` (client); `ProjectVisual` (server) renders `DeviceScene`
   (client).
3. **`AboutPage` is `async`.** It awaits `getGithubContributions()` on the
   server and passes plain data to the client `GithubActivity`.
4. **`lib/views.ts` is server-only by construction**: it reads non-
   `NEXT_PUBLIC_` env vars, so it only works inside the route handler.

### The one server-side fetch

`lib/github.ts` calls a public mirror of GitHub's contribution calendar with
`{ next: { revalidate: 3600 } }`, so Next caches it for an hour. It returns
`null` on any failure and the About page leaves the section out. No error
box, no spinner. That `revalidate` is also why /about shows "1h" in the build
output.

---

## 8. Colour, type and layout

### Tokens

All colours are CSS variables on `:root` in `app/globals.css`, mapped into
Tailwind by the `@theme inline` block (that's what makes `bg-surface`,
`text-muted`, `border-line` exist). **To add a colour you add it twice**: a
`:root` variable and a `--color-*` line in `@theme inline`.

| Token | Light (`:root`) | Inside `.section-dark` |
|---|---|---|
| `--background` | `#f5f5f5` | `#0a0a0a` |
| `--foreground` | `#0b0b0b` | `#ffffff` |
| `--muted` | `#666666` | white at 62% |
| `--subtle` | `#8c8c8c` | white at 40% |
| `--line` / `--line-strong` | black at 8% / 16% | white at 12% / 22% |
| `--surface` / `--surface-2` | `#ffffff` / `#ececec` | `#1a1b1d` / `#222326` |
| `--accent*` | near-black | white |
| `--gh-level-0…4` | greys | (unchanged) |

**There is no colour accent.** The `--accent*` names survive from the old
green design so components didn't need rewriting, but they all resolve to ink.
Don't point them at a colour again.

### `.section-dark` is how black sections work

It re-declares the colour variables inside itself, so everything in it (text,
borders, cards, buttons, device panels) flips to the dark palette with no
dark styles of its own. It's used for:

- `WorkShowcase` (home and /work): a rounded black panel inset from the edge
  (`mx-2 rounded-[28px]`, wider on desktop);
- `AboutTeaser`: same treatment;
- the device-scene panel at the top of `CaseStudyGallery`;
- `Footer`: full-bleed.

Need a black section? Use the class. Don't hard-code `bg-black text-white`.

A few spots do hard-code black-on-light values that won't flip
(`hover:border-black/30`, `bg-black/[0.02]` on inputs, `.btn-ghost:hover`).
They're only used on light sections today. If you move one of those
components into a dark panel, check the hover states.

### The CSS classes (in `@layer components`)

| Class | Use |
|---|---|
| `.heading-display` | Funnel Display, weight 400, -3% tracking, tight leading. `<em>` or `.muted` inside it renders dimmer. |
| `.section-dark` | see above |
| `.eyebrow` | small section label, **sentence case**, muted |
| `.marquee-track` | the CSS drift used by `Marquee` |
| `.btn-premium` + `.btn-primary` / `.btn-ghost` | buttons: solid ink pill, or hairline pill |
| `.link-underline` | 2px underline that grows from the left on hover; `data-active="true"` holds it open |
| `.surface-accent` | card ground with a hairline border that firms on hover |
| `.text-accent-glow` | leftover; now just `color: foreground`, unused |

### Radius and spacing

Radius varies by role (a `CLAUDE.md` rule): inputs `rounded-md`, cards
~14px, project visuals ~20px, black panels 28–36px, buttons fully round.
Section padding varies by weight too: big sections use `py-28 md:py-40`, case
study sections `py-12`.

---

## 9. The two API routes

### /api/contact: the contact form

```
ContactForm (client) --POST JSON--> app/api/contact/route.ts --> Resend --> CONTACT.formInbox
      ↑ Toast on success/error           ↑ validates, holds RESEND_API_KEY
```

- `isContactPayload(body): body is ContactPayload` narrows `unknown` to a
  typed object without `any`.
- Trims; requires first name, email and message; rejects digits in names;
  checks the optional phone and the email with regexes.
- 400 bad input, 500 when `RESEND_API_KEY` is missing (real error to the
  server log), 502 if Resend fails, 200 `{ ok: true }`.
- `replyTo` is the visitor, so replying from the inbox reaches them.
- Mail goes to `CONTACT.formInbox`, **not** `CONTACT.email`. On Resend's free
  tier without a verified domain, it can only deliver to the account's own
  address. Don't merge the two until that changes.

`ContactForm` also strips digits from the name fields and stray characters
from the phone field as you type. The route checks again regardless.

### /api/views: the visit counter

```
ViewCounter (client) --GET or POST--> app/api/views/route.ts --> lib/views.ts --> Upstash Redis REST
```

The footer's visit total. Rules are in `CLAUDE.md` ("Visit counter"); the
mechanics:

- **One key, `portfolio:visits`, bumped with `INCR`**, which is atomic.
  Reached with a plain `fetch` and a bearer token. No client library.
- **Either env pair works**: `KV_REST_API_URL`/`KV_REST_API_TOKEN` (Vercel
  Marketplace) or `UPSTASH_REDIS_REST_URL`/`UPSTASH_REDIS_REST_TOKEN`.
- **Unconfigured means empty, not broken.** No env → `null` →
  `{"visits":null}` → `ViewCounter` renders an empty, height-reserved slot.
  Never put a placeholder number there.
- **A missing key is a real 0.** Redis returns `null`; `redis()` maps that to
  `0` and keeps `null` for real failures.
- **One visit, not one page view.** `ViewCounter` checks the
  `visit-counted` sessionStorage key: not set → `POST` (count it), set →
  `GET`. If storage throws, it assumes "already counted".
- **No caching anywhere**: `dynamic = "force-dynamic"`, a `no-store` response
  header and `cache: "no-store"` on the fetch.
- The number rolls up when it arrives (snaps under reduced motion). Screen
  readers get the final figure from an `sr-only` span.

**Anything that stores, counts or sends data changes `content/privacy.ts` in
the same commit** and bumps `PRIVACY_LAST_UPDATED`. That file lists the
sessionStorage keys and third parties by name.

---

## 10. Page by page

| Page | Built from |
|---|---|
| `/` | `Hero` → `Marquee` → `WorkShowcase` (featured) → `Services` → `AboutTeaser` → `Faq withSchema` → `ContactBlock` |
| `/work` | page title (`RevealText`) → `WorkShowcase` (all, no header) |
| `/work/[slug]` | `CaseStudyHero` → `CaseStudyGallery` → `CaseStudySection`s (problem, approach, outcome, stack, live link + `DemoCredentials`) → "Need something like this?" |
| `/about` | `AboutIntro` → `CaseStudySection`s (skills, education, experience, GitHub) |
| `/contact` | page title → `ContactBlock showHeading={false}` → `Faq` |
| `/setup` | title → `SetupContent` with `SETUP_SECTIONS` |
| `/gear` | title → `SetupContent` with `GEAR_SECTIONS`, or "Still writing this one up" |
| `/privacy` | title → `PolicyContent` with `PRIVACY_SECTIONS` |

Notes:

- `Faq withSchema` (home only) adds `FAQPage` JSON-LD for Google. The contact
  page renders the same FAQ without it, so the schema appears once.
- Skills, education and experience on /about are inline constants in the page
  file, not in `/content`.
- `Services` holds its own copy and hard-coded case-study links. It's
  "four kinds of work" with a paragraph for the process: no numbered steps,
  per `CLAUDE.md`.
- `/about`, `/setup`, `/gear` and `/privacy` haven't had the full redesign
  pass. Several spots there still use `text-accent-bright` for highlights;
  those render in ink, so nothing is green. `Badge` (the skill and tool pills)
  is still uppercase and tracked, which the sentence-case rule discourages.

---

## 11. Env, commands, deploy

`.env.local` (never committed; `.env.example` documents it):

```
RESEND_API_KEY=       server-only, contact form
KV_REST_API_URL=      server-only, visit counter (or UPSTASH_REDIS_REST_URL)
KV_REST_API_TOKEN=    server-only, visit counter (or UPSTASH_REDIS_REST_TOKEN)
```

All optional. Leaving one unset switches its feature off (no email, no
counter); the rest of the site runs. There are no `NEXT_PUBLIC_` variables, so
nothing from `.env.local` reaches the browser.

```bash
npm run dev     # local, http://localhost:3000
npm run build   # must pass with zero TypeScript errors before work is "done"
npm run lint    # must pass too
```

Deployed to Vercel on a `*.vercel.app` subdomain, built from `main`. No
custom domain (client decision). Set the same env vars in the Vercel project
settings; attaching an Upstash Redis store from Vercel's Storage tab injects
the two `KV_*` ones for you.

---

## 12. Gotchas: things that look like bugs but aren't

- **`LayoutProps<"/">` in `app/layout.tsx` isn't imported.** Next 16
  generates it into `.next/types`, which `tsconfig.json` includes.
- **`/api/views` answering `{"visits":null}`** means Redis isn't configured or
  reachable. The footer correctly shows nothing. Check env vars first.
- **`/gear` is reachable but unlinked.** `GEAR_SECTIONS` is empty, so
  `hasGearContent` is false and the footer and /setup leave the link out.
  Filling in the array is the only step to publish it.
- **`getSkillIcon` returns `undefined` on purpose** for tools with no
  official brand mark. They render as plain text with no stand-in icon.
- **`WorkShowcase` cards have several links, not one stretched link.** The
  visual, the title and "Read the case study" each link to the case study,
  and "Visit …" goes to the live site. Since nothing is nested, no z-index
  tricks are needed.
- **`Hero`'s portrait and `SpinBadge` are `md:` only.** On phones the hero is
  text and buttons, which keeps the first paint light.
- **Unused code that's safe to leave or delete:** `CountUp`, `LiveSiteLink`
  (only mentioned in a `DemoCredentials` comment), `DemoCredentials`'
  `compact` mode, `Badge`'s `"accent"` variant, the `scaleIn` and
  `crossFade` variants, `.text-accent-glow`.
- **Stray files at the repo root**: three `Screenshot 2026-09-02 ….png`
  files, untracked and unreferenced.

---

## 13. Where to start for a given task

| Task | Files |
|---|---|
| Add or edit a case study | `content/case-studies/<file>.ts` + `index.ts` + `public/images/work/<slug>/` |
| Change which projects are on the home page | `featured` in each case-study file; order in `index.ts` |
| Add screenshots | `images` array in the case-study file; sizes in §5 |
| Change colours | `:root` and `.section-dark` in `app/globals.css` |
| Make a section black | add `section-dark` to it |
| Change an animation's feel | `lib/motion.ts`, or the component in `components/motion/` |
| Change contact details | `lib/contact.ts` (nav, footer, hero, contact block and FAQ link all read it) |
| Change the FAQ | `content/faq.ts` (true answers only, no prices or timelines) |
| Change services copy | `components/sections/Services.tsx` |
| Change skills, education, experience | `app/(site)/about/page.tsx` (inline constants) |
| Change the marquee words | `app/(site)/page.tsx` (must stay true to `/content`) |
| Change the editor list | `content/setup.ts` (+ `lib/skill-icons.tsx` for a new brand mark) |
| Publish /gear | fill `GEAR_SECTIONS` in `content/gear.ts` |
| Change the privacy policy | `content/privacy.ts` + bump `PRIVACY_LAST_UPDATED` |
| Change the visit counter | `lib/views.ts` (server) + `components/ui/ViewCounter.tsx` |
| Add a page | `app/(site)/<name>/page.tsx` + a link in `Nav` and/or `Footer` |
| Change the site icon | `app/icon.svg`, then regenerate `app/favicon.ico` from it |
