import type { CaseStudy } from "./types";

export const reisagri: CaseStudy = {
  slug: "reisagri",
  clientName: "REISAGRI",
  category: "B2B / Commodity Trading",
  oneLiner:
    "Brand and a 6-page site built from scratch for an international commodity trading company.",
  problem:
    "Reis Agri Trading Private Limited, a New Delhi-based commodity trading company founded in 2022 and focused on African export markets — rice, sugar, spices, grains, pulses, and maize — needed a professional web presence to establish credibility with international buyers. They had none.",
  approach:
    "Designed and built a 6-page multi-page site (Home, About, Products, Contact, plus Privacy/Terms/Disclaimer) from scratch — sitemap, brand direction (bold and ambitious positioning over heritage or tech-forward), color palette (black, cream, orange accent), and typography (Fraunces + Inter). Used Olam Agri's site as a design and animation reference point. Handled design, content, and photo sourcing independently.",
  techStack: ["Next.js", "Tailwind CSS"],
  outcome: "Live in production at reisagritrading.com, in active use by the client.",
  images: [
    {
      src: "/images/work/reisagri/hero.webp",
      alt: "REISAGRI Trading about page hero — Building trusted agricultural supply chains worldwide",
      aspect: "1385 / 544",
    },
    {
      src: "/images/work/reisagri/products.webp",
      alt: "REISAGRI product list — basmati and non-basmati rice, wheat, sugar, maize, pulses",
    },
    {
      src: "/images/work/reisagri/values.webp",
      alt: "REISAGRI values section — transparent communication, reliable delivery, long-term partnerships",
    },
  ],
  liveUrl: "https://reisagritrading.com",
  role: "Brand, design & build",
  featured: true,
};
