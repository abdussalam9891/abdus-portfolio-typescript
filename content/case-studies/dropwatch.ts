import type { CaseStudy } from "./types";

export const dropwatch: CaseStudy = {
  slug: "dropwatch",
  clientName: "DropWatch",
  category: "My own product",
  oneLiner:
    "A price tracker I built on my own: paste a product link, get an email when the price drops.",
  problem:
    "Wanted to build and ship a full end-to-end product solo: price tracking for online products, notifying users when prices drop.",
  approach:
    "Built with Next.js App Router and TypeScript, Firecrawl for scraping target product pages, Supabase for auth, database, and scheduled jobs (pg_cron), Resend for email alerts, and Recharts for price history visualization.",
  techStack: [
    "Next.js",
    "TypeScript",
    "Supabase",
    "Firecrawl",
    "Resend",
    "Recharts",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  outcome: "Live and functional at get-dropwatch.vercel.app.",
  images: [
    {
      src: "/images/work/dropwatch/landing.webp",
      alt: "Landing page: Never miss a price drop",
    },
    {
      src: "/images/work/dropwatch/home.webp",
      alt: "Tracked products list on a phone",
      device: "phone",
      aspect: "900 / 1734",
    },
    {
      src: "/images/work/dropwatch/price-history.webp",
      alt: "Price history chart on a phone",
      device: "phone",
      aspect: "900 / 1699",
    },
  ],
  liveUrl: "https://get-dropwatch.vercel.app",
  role: "Solo product, end to end",
  featured: false,
};
