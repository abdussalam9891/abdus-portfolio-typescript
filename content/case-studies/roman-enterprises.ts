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
      alt: "Home page: Precision at the edge",
    },
    {
      src: "/images/work/roman-enterprises/academy.webp",
      alt: "Academy: we don't just sell a product, we teach the process",
    },
    {
      src: "/images/work/roman-enterprises/product.webp",
      alt: "Product page for Professional Edge Paint",
    },
    {
      src: "/images/work/roman-enterprises/products.webp",
      alt: "Product range: edge paint and edge filler & primer",
    },
    {
      src: "/images/work/roman-enterprises/applications.webp",
      alt: "Applications: belts, briefcases, small leather goods, industrial",
    },
    {
      src: "/images/work/roman-enterprises/t-academy.webp",
      alt: "Academy page on a tablet",
      device: "tablet",
    },
    {
      src: "/images/work/roman-enterprises/m-product.webp",
      alt: "Product page on a phone",
      device: "phone",
    },
    {
      src: "/images/work/roman-enterprises/m-applications.webp",
      alt: "Applications page on a phone",
      device: "phone",
    },
  ],
  liveUrl: "https://roman-liart.vercel.app",
  role: "Design & build",
  featured: false,
};
