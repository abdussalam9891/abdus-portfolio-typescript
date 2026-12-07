# ONBOARDING.md — for a developer new to TypeScript and Next.js

You know HTML, CSS and some JavaScript/React. You haven't written TypeScript
or used the Next.js App Router before. This document teaches both **using
this repo's actual code as the examples**, so by the end you can open any
file here and know what you're looking at.

Read it once, top to bottom. Then use `NOTES.md` as the map when you go to
change something, and `CLAUDE.md` for the rules.

**Contents**

1. [Get it running](#1-get-it-running)
2. [What TypeScript actually adds](#2-what-typescript-actually-adds)
3. [The TypeScript you need for this repo](#3-the-typescript-you-need-for-this-repo)
4. [Next.js: the file system is the router](#4-nextjs-the-file-system-is-the-router)
5. [Server Components vs Client Components](#5-server-components-vs-client-components)
6. [Data flow in this site](#6-data-flow-in-this-site)
7. [Tailwind v4 as used here](#7-tailwind-v4-as-used-here)
8. [React hooks you will meet in this repo](#8-react-hooks-you-will-meet-in-this-repo)
9. [Animation with Framer Motion](#9-animation-with-framer-motion)
10. [Accessibility rules that are not optional here](#10-accessibility-rules-that-are-not-optional-here)
11. [Your first three tasks](#11-your-first-three-tasks)
12. [Debugging: common errors and what they mean](#12-debugging-common-errors-and-what-they-mean)
13. [Glossary](#13-glossary)

---

## 1. Get it running

```bash
npm install
npm run dev          # http://localhost:3000
```

Environment variables live in `.env.local` at the repo root. It is **not**
committed. Start from the example:

```bash
cp .env.example .env.local
```

- `RESEND_API_KEY`: without it the contact form returns a friendly error.
  Everything else works.
- `KV_REST_API_URL` / `KV_REST_API_TOKEN`: without them the visit counter in
  the footer shows nothing. Everything else works.

So a fresh clone with an empty `.env.local` runs. That's deliberate.

Before you call a piece of work done, both of these must pass:

```bash
npm run build     # type errors are build failures, not warnings
npm run lint
```

---

## 2. What TypeScript actually adds

TypeScript is JavaScript plus **type annotations that are erased before the
code runs**. No types reach the browser. Their only job is to make the
compiler complain in your editor and during `npm run build`.

```ts
// JavaScript
function greet(name) { return "Hi " + name.toUpperCase(); }
greet(42);            // crashes at runtime: name.toUpperCase is not a function

// TypeScript
function greet(name: string) { return "Hi " + name.toUpperCase(); }
greet(42);            // red squiggle in your editor, build fails. Never runs.
```

This project has `"strict": true` in `tsconfig.json`, which turns on the
strongest checks. The one you'll feel most: a value that could be `null` or
`undefined` must be handled before you use it.

Two house rules from `CLAUDE.md`:

- **No `any`.** `any` switches type checking off for that value. Use
  `unknown` plus a check (§3.7).
- **Type errors are build blockers.** Don't reach for `// @ts-ignore`.

### Where the types live

Mostly right next to the code that uses them:

- `content/case-studies/types.ts`: `CaseStudy` and `CaseStudyImage`.
- `content/faq.ts`, `content/setup.ts`, `content/privacy.ts`: each declares
  the shape of its own data at the top.
- `lib/github.ts`: `ContributionDay`, `GithubContributions`.
- Components declare their props inline, at the top of the file.

---

## 3. The TypeScript you need for this repo

### 3.1 `interface`: the shape of an object

From `content/case-studies/types.ts` (trimmed):

```ts
export interface CaseStudyImage {
  src: string;
  alt: string;
  device?: "phone" | "tablet" | "desktop";   // ? = optional
  aspect?: string;
}

export interface CaseStudy {
  slug: string;
  clientName: string;
  techStack: string[];                        // array of strings
  images: CaseStudyImage[];                   // array of objects
  liveUrl?: string;
  demoCredentials?: { email: string; password: string };
  featured: boolean;
}
```

Each project file then *uses* it:

```ts
import type { CaseStudy } from "./types";

export const reisagri: CaseStudy = {
  slug: "reisagri",
  // forget `featured`, or typo `clientname`, and the build fails
};
```

That's the payoff: ten content files can't drift apart, and every component
that renders one knows exactly what it's getting.

**`import type`** (rather than plain `import`) says "I only need this for
type checking; erase it from the output." Use it when you only use the
import in an annotation.

### 3.2 Union types: a value from a fixed set

`components/sections/ContactForm.tsx`:

```ts
type Status = "idle" | "submitting" | "success" | "error";
const [status, setStatus] = useState<Status>("idle");

setStatus("sucess");   // typo caught at build time
```

Unions are everywhere in props, too. `DeviceScene` takes
`size?: "card" | "hero"`; `RevealText` takes
`as?: "h1" | "h2" | "h3" | "p"` and `trigger?: "mount" | "view"`.

### 3.3 `Record`: an object with one entry per key

`components/sections/GithubActivity.tsx`:

```ts
const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--gh-level-0)",
  1: "var(--gh-level-1)",
  2: "var(--gh-level-2)",
  3: "var(--gh-level-3)",
  4: "var(--gh-level-4)",
};
```

Leave out level `3` and it won't compile. That's the point of `Record` over a
plain object.

### 3.4 Discriminated unions: different shapes, told apart by a field

`content/privacy.ts`:

```ts
export type PolicyBlock =
  | { kind: "text"; lead?: string; body: string }
  | { kind: "list"; items: string[] };
```

A block is either a paragraph or a list, and `kind` says which. In
`PolicyContent.tsx`:

```tsx
function Block({ block }: { block: PolicyBlock }) {
  if (block.kind === "list") {
    return <ul>{block.items.map(...)}</ul>;   // TypeScript knows `items` exists here
  }
  return <p>{block.body}</p>;                  // ...and that this one is the text kind
}
```

After the `if`, TypeScript knows which shape you have, so `block.items` and
`block.body` are both safe in their branches.

### 3.5 Typing component props

The convention here: an `interface` right above the component.

```tsx
// components/ui/Badge.tsx
interface BadgeProps {
  icon?: IconType;
  variant?: "subtle" | "accent";
  children: ReactNode;          // anything React can render
}

export function Badge({ icon: Icon, variant = "subtle", children }: BadgeProps) { ... }
```

Two JavaScript things in there that aren't TypeScript:

- `{ icon: Icon }` is destructuring **with a rename**. The prop is `icon`, but
  JSX only treats capitalised names as components, so it's renamed to `Icon`
  and `<Icon />` works.
- `variant = "subtle"` is a default value.

Small components often type props inline instead:

```tsx
// components/motion/Marquee.tsx
export function Marquee({ items }: { items: string[] }) { ... }
```

Extending a built-in element's props, `components/ui/Button.tsx`:

```tsx
interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: IconType;
}
```

`extends AnchorHTMLAttributes<HTMLAnchorElement>` means "everything a real
`<a>` accepts (`target`, `rel`, `aria-label`, …) plus my four." The extras are
collected with `...rest` and spread onto the `<Link>`.

### 3.6 Generics: `<Something>` after a name

A generic is a type that takes a type as an argument. You'll mostly *use*
them:

```ts
useState<Status>("idle")               // state holding a Status
useState<number | null>(null)          // ViewCounter: a number, or nothing yet
useRef<HTMLDivElement>(null)           // a ref that will point at a <div>
Record<0 | 1 | 2 | 3 | 4, string>      // object keyed by those numbers
```

### 3.7 `unknown` + a type predicate: the safe way to handle input

The most important pattern in the repo, from `app/api/contact/route.ts`.
Data arriving over the network is genuinely unknown; you have to *prove* its
shape before trusting it.

```ts
interface ContactPayload {
  firstName: string; lastName: string; phone?: string; email: string; message: string;
}

//                                     ↓ "if this returns true, treat body as ContactPayload"
function isContactPayload(body: unknown): body is ContactPayload {
  if (typeof body !== "object" || body === null) return false;
  const b = body as Record<string, unknown>;
  return (
    typeof b.firstName === "string" &&
    typeof b.lastName === "string" &&
    (b.phone === undefined || typeof b.phone === "string") &&
    typeof b.email === "string" &&
    typeof b.message === "string"
  );
}

const body: unknown = await request.json().catch(() => null);
if (!isContactPayload(body)) {
  return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
}
// from here down, TypeScript knows body.email is a string
```

`body is ContactPayload` is a **type predicate**. It's how you narrow
`unknown` to a real type without writing `any`. `lib/views.ts` does a smaller
version of the same thing with Redis's response.

### 3.8 Narrowing

TypeScript follows your `if`s. That's why strict null checks aren't painful:

```tsx
const caseStudy = getCaseStudy(slug);   // CaseStudy | undefined
if (!caseStudy) notFound();             // notFound() never returns
// below this line caseStudy is CaseStudy
```

```tsx
// components/sections/DeviceScene.tsx
const { desktop, tablet, phone } = splitByDevice(caseStudy.images);  // each may be undefined
{desktop && <BrowserFrame image={desktop} ... />}                     // only rendered if present
```

```ts
// components/ui/ViewCounter.tsx
const total = body?.visits;              // unknown
if (typeof total !== "number") return;   // now it's a number
setVisits(total);
```

### 3.9 `as const`

```ts
// components/motion/RevealText.tsx
{ animate: "visible" as const }
```

Without `as const`, TypeScript widens `"visible"` to `string`. With it, the
type stays the literal `"visible"`, which is what Framer Motion's props
expect.

---

## 4. Next.js: the file system is the router

This project uses the **App Router** (the `app/` directory). There's no
routes file. The folder structure *is* the URL structure.

| File | URL |
|---|---|
| `app/(site)/page.tsx` | `/` |
| `app/(site)/work/page.tsx` | `/work` |
| `app/(site)/work/[slug]/page.tsx` | `/work/reisagri`, `/work/vikings-gym`, … |
| `app/(site)/about/page.tsx` | `/about` |
| `app/(site)/contact/page.tsx` | `/contact` |
| `app/(site)/setup/page.tsx` | `/setup` |
| `app/(site)/gear/page.tsx` | `/gear` |
| `app/(site)/privacy/page.tsx` | `/privacy` |
| `app/api/contact/route.ts` | `POST /api/contact` |
| `app/api/views/route.ts` | `GET` / `POST /api/views` |
| `app/icon.svg`, `app/favicon.ico` | the site icon, picked up automatically |

Filenames with special meaning:

- **`page.tsx`**: a page. Its default export is the component.
- **`layout.tsx`**: wraps every page beneath it. `app/layout.tsx` is the root
  layout: it loads the fonts and renders `<html>`, `<body>`, `Nav` and
  `Footer`. It **doesn't re-render when you navigate**; only `{children}`
  changes.
- **`route.ts`**: an API endpoint instead of a page. It exports functions
  named after HTTP verbs (`export async function POST(request: Request)`).
- **`(site)`**: a **route group**. Parentheses mean "keep these files
  together but leave this name out of the URL." `/about`, not `/site/about`.
- **`[slug]`**: a **dynamic segment**. Whatever is in that part of the URL
  arrives as a param.

### Dynamic routes, concretely

`app/(site)/work/[slug]/page.tsx`:

```tsx
interface WorkDetailPageProps {
  params: Promise<{ slug: string }>;    // a Promise in this Next version
}

export default async function WorkDetailPage({ params }: WorkDetailPageProps) {
  const { slug } = await params;        // so you must await it
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) notFound();           // renders the 404 page
  ...
}
```

`params` being a Promise is newer and catches people out. If you see
"property slug does not exist on type Promise", you forgot the `await`.

### `generateStaticParams`: pre-render at build time

```tsx
export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}
```

This tells Next "here's every slug; build all ten pages as static HTML now."
No server work per visitor.

### `metadata`: the `<title>` and `<meta>` tags

Static, in `app/(site)/work/page.tsx`:

```tsx
export const metadata: Metadata = {
  title: "Work · Abdus Salam",
  description: "...",
};
```

Per URL, in `app/(site)/work/[slug]/page.tsx`:

```tsx
export async function generateMetadata({ params }: WorkDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = getCaseStudy(slug);
  if (!caseStudy) return {};
  return { title: `${caseStudy.clientName} · Case study`, description: caseStudy.oneLiner };
}
```

You never write a `<head>` tag yourself.

### `<Link>` and `<Image>`

```tsx
import Link from "next/link";
import Image from "next/image";
```

- **`<Link href="/work">`** navigates without a full page reload and
  prefetches. Use it for internal links. For external links, `mailto:` and
  `tel:`, a plain `<a>` with `target="_blank" rel="noopener noreferrer"` is
  fine. (`Button` handles this: it spots `http` hrefs and adds both
  attributes.)
- **`<Image>`** is required for every image (perf budget). It needs either
  `width` + `height`, or `fill`. `fill` makes the image cover its nearest
  positioned ancestor, so it always sits in a `relative` box with a size. In
  the device frames that box gets the screenshot's own aspect ratio:

```tsx
// components/ui/DeviceFrame.tsx
<div className="relative bg-surface-2" style={{ aspectRatio: aspect }}>
  <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover object-top" />
</div>
```

`sizes` tells the browser how wide the image will be on screen, so it can
download a suitably sized file. `priority` (the hero portrait, the first
project) means "above the fold, load now"; everything else lazy-loads.

### The `@/` import alias

```tsx
import { Button } from "@/components/ui/Button";
```

`@/` is the repo root, set in `tsconfig.json` under `paths`. Prefer it to
`../../../components/ui/Button`.

---

## 5. Server Components vs Client Components

The biggest conceptual difference from plain React, and the source of most
confusing errors.

**In the App Router every component is a Server Component by default.** It
runs on the server (or at build time) and its JavaScript is never sent to the
visitor. To make a file a **Client Component**, put this as its very first
line:

```tsx
"use client";
```

|  | Server Component (default) | Client Component (`"use client"`) |
|---|---|---|
| `useState`, `useEffect`, `useRef` | no | yes |
| `onClick`, `onChange`, any handler | no | yes |
| `window`, `document`, `sessionStorage` | no | yes |
| Framer Motion (`motion.div`, `useScroll`) | no | yes |
| `async` / `await` in the component | yes | no |
| Read secret env vars | yes | no |
| Ships JS to the browser | no | yes |

Two things that trip people up:

**1. `"use client"` marks a boundary.** Everything a client component imports
becomes client code too, so keep the boundary low in the tree. That's why
`Button` is a *server* component whose hover lift is plain CSS: making it a
client component for a hover effect would push its code to every page that
renders a button.

**2. A server component can render a client component and pass it data**, as
long as the data is serialisable (plain objects, arrays, strings, numbers;
not functions or class instances). Examples in this repo:

```tsx
// components/ui/Footer.tsx: server component
<ViewCounter />                                 // client: fetches and animates

// components/sections/AboutTeaser.tsx: server component
<ScrollFillText text="I studied electronics…" /> // client: reacts to scroll

// app/(site)/about/page.tsx: async server component
const contributions = await getGithubContributions(GITHUB_USERNAME);
{contributions && <GithubActivity username={GITHUB_USERNAME} data={contributions} />}
```

In that last one the network request happens on the server. The browser gets
the finished data, not the fetch.

**How to decide:** start as a server component. Add `"use client"` only when
you need state, an event handler, a browser API or Framer Motion. If only one
small part of a section needs it, split that part into its own component, the
way `ContactBlock` (server) renders `ContactForm` (client).

---

## 6. Data flow in this site

Nothing on the site comes from a database except the footer's visit total, a
single number in Redis. All the content is typed objects in `/content`. One
case study, end to end:

```
content/case-studies/reisagri.ts         one typed object
        ↓ imported by
content/case-studies/index.ts            caseStudies[] + getCaseStudy() + getFeaturedCaseStudies()
        ↓ imported by
app/(site)/page.tsx (server)             const featured = getFeaturedCaseStudies()
        ↓ passed as a prop
components/sections/WorkShowcase.tsx     one big card per project
        ↓ renders
ProjectVisual → DeviceScene              desktop, tablet and phone screenshots
Link → /work/reisagri
        ↓
app/(site)/work/[slug]/page.tsx          getCaseStudy("reisagri")
        ↓ passed as props to
CaseStudyHero / CaseStudyGallery / CaseStudySection
```

The FAQ works the same way: `content/faq.ts` → `Faq` component, used on the
home and contact pages.

The one piece of fetched data:

```
lib/github.ts  →  fetch(public mirror, { next: { revalidate: 3600 } })
               →  GithubContributions | null    (null on ANY failure)
               →  /about renders the section only if non-null
```

`revalidate: 3600` is Next's caching: fetch once, reuse for an hour, then
fetch again. The `| null` isn't defensive noise: if a third party is down, the
section disappears instead of showing a broken box.

The two write paths:

```
ContactForm (client)  → fetch("/api/contact", { method: "POST", body: JSON })
                      → app/api/contact/route.ts (server, holds RESEND_API_KEY)
                      → Resend → inbox
                      → { ok: true } or { error: "..." } → <Toast />

ViewCounter (client)  → fetch("/api/views", { method: "POST" or "GET" })
                      → app/api/views/route.ts → lib/views.ts (holds the Redis token)
                      → { visits: number | null }
```

**Why API routes at all?** Because the API key and the Redis token must never
reach the browser. Anything in a client component is public. The route is the
private half.

### Env var rule

Anything prefixed `NEXT_PUBLIC_` is copied into the browser bundle at build
time. **Never put a secret behind that prefix.** This repo has no
`NEXT_PUBLIC_` variables at all; every variable is server-only.

### Anything that stores or sends data updates the privacy policy

`content/privacy.ts` names the one sessionStorage key (`visit-counted`) and
every third party. If your change stores, counts or sends anything new,
update that file in the same commit and bump `PRIVACY_LAST_UPDATED`.

---

## 7. Tailwind v4 as used here

Tailwind means you write utility classes instead of a stylesheet:

```tsx
<div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
```

= margin-top, flexbox, wrapping, vertically centred, different horizontal and
vertical gaps.

Things specific to **v4** (don't follow a v3 tutorial):

- **There's no `tailwind.config.js`.** Configuration is CSS, in
  `app/globals.css`.
- One import replaces the old three directives: `@import "tailwindcss";`
- Custom colours are declared twice: as a CSS variable on `:root`, then
  mapped into Tailwind in `@theme inline`:

```css
:root          { --muted: #666666; }
@theme inline  { --color-muted: var(--muted); }
```

  The second line is what creates `text-muted`, `bg-muted`, `border-muted`
  and opacity variants like `bg-muted/20`.

### One theme, plus dark panels

The site is light grey and white, with big black rounded panels (the work
list, the about teaser, the footer). The black panels use one class,
`.section-dark`, which **re-declares the colour variables inside itself**:

```css
.section-dark {
  --background: #0a0a0a;
  --foreground: #ffffff;
  --muted: rgb(255 255 255 / 0.62);
  /* … */
}
```

So `text-foreground` is near-black on the page and white inside a
`.section-dark` panel, with no extra classes. That's why components use
`text-foreground`, `text-muted` and `border-line` rather than
`text-black` or `text-white`: they work in both places. There's no dark mode,
no theme toggle and no `dark:` variants (`CLAUDE.md`).

There's also **no colour accent**. You'll see `accent` names
(`text-accent-bright`, `--accent`) left over from an older green design; they
all resolve to black, or white inside a dark panel.

### Syntax you'll see a lot

| Pattern | Meaning |
|---|---|
| `md:grid-cols-12` | applies at ≥768px (mobile-first: unprefixed = all sizes) |
| `md:col-span-7` | spans 7 of the 12 columns |
| `text-foreground/90` | that colour at 90% opacity |
| `text-[2.6rem]`, `rounded-[28px]` | arbitrary values in brackets |
| `[mask-image:linear-gradient(…)]` | arbitrary CSS property (the marquee's faded edges) |
| `group` + `group-hover:-translate-y-1.5` | child reacts to the *parent's* hover (project cards) |
| `group/btn` + `group-hover/btn:` | a **named** group, so nested groups don't collide |
| `group-open:rotate-45` | child reacts to a parent `<details>` being open (FAQ) |
| `size-4` | width and height together |
| `text-pretty` / `text-balance` | better line breaking |

**When to write CSS instead of utilities:** when you need keyframes,
pseudo-elements or something reused everywhere. Those live in the
`@layer components` block of `globals.css`: `.heading-display`, `.eyebrow`,
`.btn-premium` / `.btn-primary` / `.btn-ghost`, `.link-underline`,
`.surface-accent`, `.marquee-track`. Use those rather than rebuilding the
effect inline.

---

## 8. React hooks you will meet in this repo

The one rule that matters: **hooks run at the top level of a component, in
the same order every render.** Never inside an `if`, a loop, or after an
early `return`.

### `useState`

```tsx
const [open, setOpen] = useState(false);
setOpen((v) => !v);   // use the function form when the new value depends on the old
```

### `useEffect`: run something *after* render, and clean up

Anything you start (a timer, a listener, a fetch, an animation) must be
stopped in the function you return. From `components/ui/Nav.tsx`, which locks
page scroll while the mobile menu is open:

```tsx
useEffect(() => {
  if (!open) return;
  const previous = document.body.style.overflow;
  document.body.style.overflow = "hidden";
  return () => {
    document.body.style.overflow = previous;   // ← cleanup
  };
}, [open]);                                     // ← re-run when `open` changes
```

The array at the end is the **dependency array**: `[]` = run once after the
first render, `[x]` = re-run whenever `x` changes, left out = run after every
render.

`ViewCounter` shows the fetch version of cleanup: a `cancelled` flag, set in
the cleanup, so a response that arrives after the component is gone is
ignored.

### `useRef`: a box that doesn't trigger re-renders

Two uses here:

```tsx
const ref = useRef<HTMLDivElement>(null);   // 1. point at a DOM node
<div ref={ref} />                           //    (DeviceScene, Marquee: to measure scroll)

const armed = useRef(false);                // 2. remember a value between renders
armed.current = true;                       //    (CountUp)
```

### `useLayoutEffect`: like `useEffect`, but before the browser paints

Used once, in `CountUp`. It checks whether the number starts off-screen and,
if so, sets it to `0` before the browser shows anything. With `useEffect`
you'd see the real number for a frame, then 0, then the count. (It's aliased
to `useEffect` on the server, where layout effects don't run.)

### `useSyncExternalStore`: subscribe to something outside React

Used in `lib/reduced-motion.ts` to follow the OS "reduce motion" setting:

```ts
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
```

You supply three functions: how to subscribe, how to read the current value,
and **what the value is on the server**. That third one is the point. There's
no `window` during server rendering, so it returns a safe default (`false`),
and the browser switches to the real value without a hydration mismatch.

The naive version, `useState` + `useEffect` reading `matchMedia`, is
rejected by the `react-hooks/set-state-in-effect` lint rule. If you need a
browser-only value, copy this file's shape.

### Framer Motion's hooks

These come from `framer-motion`, not React, but follow the same rules:

```tsx
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
const y = useTransform(scrollYProgress, [0, 1], [30, -30]);
<motion.div style={{ y }} />
```

`useScroll` gives a value from 0 to 1 as an element moves through the
viewport. `useTransform` maps it to something else (here, 30px to -30px).
These are **motion values**: they update the element directly, without
re-rendering React, so scroll effects stay smooth. See §9.

### Sometimes you need no hook at all

`Nav` closes its mobile menu when the route changes by adjusting state during
render:

```tsx
const [prevPathname, setPrevPathname] = useState(pathname);
if (pathname !== prevPathname) { setPrevPathname(pathname); setOpen(false); }
```

That's a legitimate React pattern ("You Might Not Need an Effect" in the React
docs) and saves a second render.

---

## 9. Animation with Framer Motion

All motion on this site is Framer Motion. The style is modelled on
imperialmilestone.com: headings that rise out of a mask, a statement that
fills in as you scroll, a huge drifting marquee, a badge turned by scroll and
screenshots with parallax. Everything else stays still.

### The basics

Swap an element for its `motion` version and give it animation props:

```tsx
import { motion } from "framer-motion";

<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
```

Instead of writing those objects inline, this repo uses **named variants**
defined once in `lib/motion.ts`:

```ts
export const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};
```

and referred to by name:

```tsx
<motion.section
  variants={fadeUp}
  initial="hidden"
  whileInView="visible"                       // when scrolled into view
  viewport={{ once: true, margin: "-80px" }}  // only once, a little inside the edge
/>
```

**Stagger.** A parent with `staggerChildren` starts its children one after
another. Children just need `variants`; they inherit the parent's state:

```tsx
// components/sections/Hero.tsx
<motion.section variants={staggerChildren} initial="hidden" animate="visible">
  <motion.p variants={fadeUp}>…</motion.p>
  <motion.p variants={fadeUp}>…a moment later</motion.p>
</motion.section>
```

**The house rule:** need a new animation? Add a variant to `lib/motion.ts`
and import it. Don't write variant objects inside components.

### The masked heading reveal (`RevealText`)

Each word sits in an `overflow-hidden` box and its inner span starts pushed
down out of sight (`y: "105%"`). The `wordReveal` variant slides it to `0%`,
staggered word by word, so the heading rises into place:

```tsx
<span className="inline-block overflow-hidden">        {/* the mask */}
  <motion.span className="inline-block" variants={wordReveal}>{word}</motion.span>
</span>
```

Usage:

```tsx
<RevealText as="h1" trigger="mount" text="Client sites and products," muted="shipped end to end." />
```

`trigger="mount"` plays on page load; the default `"view"` plays on scroll-in.
The whole sentence goes on the heading's `aria-label`, and the animated word
spans are `aria-hidden`, so a screen reader reads it once, not word by word.

### Scroll-linked motion

`Marquee`, `ScrollFillText`, `SpinBadge` and `DeviceScene` don't play an
animation; they tie a value to scroll position with `useScroll` +
`useTransform`:

```tsx
// components/sections/DeviceScene.tsx
const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
const yBack  = useTransform(scrollYProgress, [0, 1], [30, -30]);    // browser window: moves least
const yFront = useTransform(scrollYProgress, [0, 1], [120, -80]);   // phone: moves most
```

Different speeds for each layer make the screens separate in depth: that's
parallax. `ScrollFillText` does the same per word, mapping scroll to opacity.

### `AnimatePresence`: animating things out

React removes an element instantly. `AnimatePresence` lets it play an `exit`
animation first. It needs a `key` to know what changed. `Nav` uses it for the
back button (shown on every page except home) and the mobile menu:

```tsx
<AnimatePresence initial={false}>
  {pathname !== "/" && (
    <motion.div key="back" variants={slideInLeft} initial="hidden" animate="visible" exit="exit">
      <BackButton />
    </motion.div>
  )}
</AnimatePresence>
```

### What not to animate

From `CLAUDE.md`: no fade-up on every element, nothing that pulses or loops by
itself, and **case-study body copy stays still**. `ContactBlock` isn't
animated at all, because contact details that are still fading in look
missing.

---

## 10. Accessibility rules that are not optional here

`CLAUDE.md` makes these requirements, not preferences.

**1. `prefers-reduced-motion`, every animation, every time.** Some people get
motion sickness from parallax and big movement. Their OS setting says so and
we obey it.

- Entrance animations start in the final state:
  `initial={reduced ? "visible" : "hidden"}`.
- Scroll-linked motion drops the motion value:
  `style={reduced ? undefined : { y }}`.
- `ScrollFillText` renders a plain paragraph.
- CSS: the reduced-motion blocks in `globals.css` stop the marquee and cut
  transitions to nothing.

**2. Every page must make sense with zero motion.** If stripping the
animation leaves content that doesn't read properly, the structure is wrong.
Fix the structure, not the animation.

**3. Decorative things are hidden from screen readers.** `aria-hidden="true"`
on the spin badge, the device-frame camera dots, the FAQ plus icon, and every
icon that sits next to a text label.

**4. Interactive things are labelled.** Icon-only buttons and links need an
`aria-label` (`BackButton`, the social icons in `ContactBlock`, the menu
button). Toggles that open something need `aria-expanded` and
`aria-controls` (the mobile menu button).

**5. Use real elements.** The FAQ is native `<details>` / `<summary>`, so it
works with a keyboard, a screen reader and no JavaScript at all. Prefer that
to a hand-built accordion.

**6. Contrast.** Body text is `--foreground`; secondary text is `--muted`.
`--subtle` is lighter; keep it for small labels, not paragraphs.

**7. Every image needs a real `alt`** describing what's shown, not the file
name. The case-study files show the tone. On the detail page, the `alt` also
becomes the visible caption under each screenshot, so write it as a caption.

---

## 11. Your first three tasks

Do them in order. They cover content, styling and components.

### Task 1: add a case study (content only, no components)

1. Create `content/case-studies/my-project.ts`:

```ts
import type { CaseStudy } from "./types";

export const myProject: CaseStudy = {
  slug: "my-project",                       // becomes /work/my-project
  clientName: "My Project",
  category: "Product / Solo build",         // sentence case
  oneLiner: "One line for the card.",
  problem: "2–4 sentences on what was needed.",
  approach: "2–4 sentences on what was actually built and decided.",
  techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
  outcome: "Live and in active use.",       // NEVER invent a metric
  images: [
    { src: "/images/work/my-project/home.webp", alt: "Home page" },                     // desktop (default)
    { src: "/images/work/my-project/tablet.webp", alt: "Home on a tablet", device: "tablet" },
    { src: "/images/work/my-project/phone.webp", alt: "Home on a phone", device: "phone" },
  ],
  liveUrl: "https://example.com",           // optional
  featured: false,                          // true = also on the home page
};
```

2. Register it in `content/case-studies/index.ts`: import it and put it in
   the array where it should appear (the order is the display order).
3. Put the screenshots in `public/images/work/my-project/` at the standard
   sizes (desktop 1466×734, tablet 550×734, phone 390×734). `NOTES.md` §5 has
   the details.
4. `npm run dev`, then visit `/work` and `/work/my-project`.

Notice what you didn't touch: the list, the detail page, the device scene,
`generateStaticParams`, the metadata. They all come from the array.

### Task 2: retune a colour

Open `app/globals.css` and change `--muted` on `:root`. Reload: every piece
of secondary text on the light sections changes together, because nothing
hard-codes a colour. Now change `--muted` inside `.section-dark` and watch the
black panels change instead.

Then try adding a token. It takes **two** lines (a `:root` variable *and* a
`--color-*` entry in `@theme inline`) before `text-my-token` exists. If it
should look different on black panels, add a third line inside
`.section-dark`. Remember the rule: greys only, no colour accent.

### Task 3: add a section to the About page

Open `app/(site)/about/page.tsx` and copy the shape of the Education block:

```tsx
<CaseStudySection label="Certifications" center>
  <p className="mt-4 text-lg text-muted">…</p>
</CaseStudySection>
```

`CaseStudySection` (in `components/case-study/CaseStudyContent.tsx`) already
handles the label, the top border, the one-time scroll reveal and the
reduced-motion path. That's the general lesson: **look for an existing
component before building one.**

---

## 12. Debugging: common errors and what they mean

| Error | Cause | Fix |
|---|---|---|
| `You're importing a component that needs useState. This React hook only works in a client component.` | A hook in a server component | Add `"use client"`, or better, move the interactive part into its own small client component |
| Same message, but for `motion` or `useScroll` | Framer Motion in a server component | Same fix: Framer Motion only works in client components |
| `window is not defined` / `sessionStorage is not defined` | A browser API used during server rendering | Move it into a `useEffect`, or use the `useSyncExternalStore` shape in `lib/reduced-motion.ts` |
| `Hydration failed because the server rendered HTML didn't match the client` | Something differs between the server and the first browser render: `Date.now()`, `Math.random()`, `window.matchMedia` | Render the same thing on both, then correct it after mount. `useReducedMotion` is the worked example |
| `Property 'slug' does not exist on type 'Promise<...>'` | Forgot to `await params` | `const { slug } = await params;` |
| `Type 'string \| undefined' is not assignable to type 'string'` | An optional field used without a check | Narrow first: `if (!x) return null;` or `{x && <Thing />}` |
| `Image with src ... is missing required "width" property` | `<Image>` without `fill` or dimensions | Add `fill` and wrap it in a `relative` box with a size or aspect ratio |
| `Functions cannot be passed directly to Client Components` | A function prop passed from a server to a client component | Move the handler inside the client component |
| A screenshot looks cropped or squashed | `aspect` doesn't match the file | Set `aspect` on that image to its real width / height, or re-export at the standard size |
| Text is black on a black panel | A hard-coded colour (`text-black`, `bg-white`) inside `.section-dark` | Use the variable-based classes (`text-foreground`, `bg-surface`) |
| `react-hooks/set-state-in-effect` lint error | `setState` inside an effect that reads browser state | Use `useSyncExternalStore` |

Useful habits: read the **first** error, not the last. `npm run build` catches
things `npm run dev` lets slide. When an animation misbehaves, first check
whether the reduced-motion branch is the one running.

---

## 13. Glossary

- **App Router**: Next's routing system based on the `app/` folder.
- **Server Component**: the default; runs on the server, ships no JS.
- **Client Component**: marked `"use client"`; runs in the browser, can use
  hooks, events and Framer Motion.
- **Hydration**: React attaching event handlers to server-rendered HTML in the
  browser. A "hydration mismatch" means the two renders disagreed.
- **Route group**: a folder in parentheses, e.g. `(site)`; groups files
  without affecting the URL.
- **Dynamic segment**: a folder in brackets, e.g. `[slug]`; matches any value
  and passes it as a param.
- **`generateStaticParams`**: lists every value of a dynamic segment so Next
  can build those pages ahead of time.
- **Variant** (Framer Motion): a named animation state (`hidden` / `visible`)
  defined once and referred to by name.
- **Stagger**: children of an animated parent starting one after another.
- **Motion value**: a Framer Motion value (from `useScroll`, `useTransform`)
  that updates an element directly, without a React re-render.
- **Parallax**: layers moving at different speeds as you scroll, to suggest
  depth.
- **Type predicate**: a function returning `x is T`, used to narrow `unknown`
  safely.
- **Discriminated union**: a union of object types told apart by a shared
  field, like `kind` in `PolicyBlock`.
- **Narrowing**: TypeScript working out a more specific type from your `if`
  checks.
- **Design token**: a CSS variable holding a colour (or font), used
  everywhere instead of a literal value.

---

## Where to go next

- `NOTES.md`: the map. What each folder holds, how the screenshots, motion
  and visit counter fit together, known gotchas, and a "where to start for a
  given task" table.
- `CLAUDE.md`: the product decisions and rules. Read "Animation philosophy",
  "Human-touch rules" and "What NOT to do" before you change anything visual.
- `README.md`: setup and deployment.
- `node_modules/next/dist/docs/`: the docs for *this exact* Next version,
  more reliable than a blog post or an LLM's memory.
