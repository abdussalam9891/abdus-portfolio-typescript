import type { CaseStudy } from "./types";

export const ivps: CaseStudy = {
  slug: "indo-valley-public-school",
  clientName: "Indo Valley Public School",
  category: "CBSE school in Aurangabad, Bihar",
  oneLiner:
    "A marketing website for an English-medium CBSE school in War, Aurangabad (Bihar), built to bring in admission enquiries.",
  problem:
    "Indo Valley Public School, a Nursery-to-Class-X CBSE school run by the Indo Valley Foundation Trust, needed a site that gives parents a clear picture of the school (academics, campus, school life, safety) and makes it easy to start an admission enquiry.",
  approach:
    "Built a multi-page site with Next.js App Router: academics, campus, school life, admissions and contact pages, a 'why families choose us' section, news and events, an always-visible enquiry button and a light/dark theme toggle. Set up the production domain indovalleypublicschool.in on Vercel.",
  techStack: ["Next.js 15", "React 19", "Tailwind CSS 4", "Vercel"],
  outcome: "Live at indovalleypublicschool.in, with admissions open for 2026–27.",
  images: [
    {
      src: "/images/work/ivps/home.webp",
      alt: "Indo Valley Public School homepage hero: Where curiosity grows deep roots",
    },
    {
      src: "/images/work/ivps/promises.webp",
      alt: "Indo Valley Public School 'Four promises we keep every single day' section",
    },
  ],
  liveUrl: "https://indovalleypublicschool.in",
  role: "Design, build & domain",
  featured: false,
};
