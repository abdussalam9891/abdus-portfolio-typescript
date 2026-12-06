import type { CaseStudy } from "./types";

export const reisagri: CaseStudy = {
  slug: "reisagri",
  clientName: "REISAGRI",
  category: "B2B, commodity trading",
  oneLiner:
    "Brand and a 6-page site built from scratch for an international commodity trading company.",
  problem:
    "Reis Agri Trading Private Limited, a New Delhi-based commodity trading company founded in 2022 and focused on African export markets (rice, sugar, spices, grains, pulses and maize), needed a professional web presence to establish credibility with international buyers. They had none.",
  approach:
    "Designed and built a 6-page multi-page site (Home, About, Products, Contact, plus Privacy/Terms/Disclaimer) from scratch: sitemap, brand direction (bold and ambitious positioning over heritage or tech-forward), color palette (black, cream, orange accent), and typography (Fraunces + Inter). Used Olam Agri's site as a design and animation reference point. Handled design, content, and photo sourcing independently.",
  techStack: ["Next.js", "Tailwind CSS"],
  outcome: "Live in production at reisagritrading.com, in active use by the client.",
  images: [
    {
      src: "/images/work/reisagri/hero.webp",
      alt: "About page hero: Building trusted agricultural supply chains worldwide",
      aspect: "1385 / 544",
    },
    {
      src: "/images/work/reisagri/products-page.webp",
      alt: "Products page: premium agricultural commodities for global markets",
    },
    {
      src: "/images/work/reisagri/products.webp",
      alt: "Product list: basmati and non-basmati rice, wheat, sugar, maize, pulses",
    },
    {
      src: "/images/work/reisagri/values.webp",
      alt: "Values: transparent communication, reliable delivery, long-term partnerships",
    },
    {
      src: "/images/work/reisagri/t-products.webp",
      alt: "Products page on a tablet",
      device: "tablet",
    },
    {
      src: "/images/work/reisagri/m-about.webp",
      alt: "About page on a phone",
      device: "phone",
    },
    {
      src: "/images/work/reisagri/m-contact.webp",
      alt: "Contact page on a phone",
      device: "phone",
    },
  ],
  liveUrl: "https://reisagritrading.com",
  role: "Brand, design & build",
  featured: true,
};
