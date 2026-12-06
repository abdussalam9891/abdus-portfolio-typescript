import type { CaseStudy } from "./types";

export const romanEnterprises: CaseStudy = {
  slug: "roman-enterprises",
  clientName: "Roman Enterprises",
  category: "B2B, leather finishing products",
  oneLiner:
    "A product site and an 'Academy' of how-to guides for a leather edge-finishing company with 30+ years in the trade.",
  problem:
    "A New Delhi-based leather edge-finishing products company (edge paint, filler/primer, finishing cream; 30+ years in the industry) needed a site that could speak credibly to both individual craftspeople and industrial manufacturers evaluating their products.",
  approach:
    "Built a multi-page site with dedicated product pages, an applications section (bags, wallets, belts, briefcases, industrial manufacturing), a process breakdown covering their 5-stage finishing process, and an \"Academy\" educational content section, positioning the client as a knowledge authority, not just a supplier.",
  techStack: ["Next.js", "Tailwind CSS"],
  outcome:
    "Live at their production domain, serving both retail craftspeople and manufacturing clients.",
  images: [
    {
      src: "/images/work/roman-enterprises/home.webp",
      alt: "Roman Enterprises homepage hero: Precision at the edge",
    },
    {
      src: "/images/work/roman-enterprises/products.webp",
      alt: "Roman Enterprises product range: professional edge paint and edge filler & primer",
    },
    {
      src: "/images/work/roman-enterprises/applications.webp",
      alt: "Roman Enterprises applications grid: belts, briefcases, small leather goods, industrial manufacturing",
    },
    {
      src: "/images/work/roman-enterprises/hero.webp",
      alt: "Roman Enterprises homepage on mobile",
      device: "phone",
    },
  ],
  liveUrl: "https://roman-liart.vercel.app",
  role: "Design & build",
  featured: false,
};
