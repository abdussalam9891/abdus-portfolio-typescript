import type { CaseStudy } from "./types";

export const gemoraStorefront: CaseStudy = {
  slug: "gemora-storefront",
  clientName: "Gemora Storefront",
  category: "E-commerce, jewellery",
  oneLiner:
    "A jewellery shop online, built from scratch: sign-in, wishlist, cart and checkout.",
  problem:
    "Needed a full jewelry e-commerce storefront (browsing, cart, wishlist, checkout, auth) built and owned end to end.",
  approach:
    "Built the customer-facing storefront with vanilla HTML, Tailwind CSS, and JavaScript. Implemented multi-method auth (Google OAuth, email OTP, phone OTP), wishlist and cart (including atomic move-from-wishlist), a product catalog with filtering and pagination, and a full CMS module (announcement bar, static pages, homepage hero banners, site settings).",
  techStack: ["JavaScript", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
  outcome: "Live storefront in production.",
  images: [
    {
      src: "/images/work/gemora-storefront/home.webp",
      alt: "Home page with the wedding collection banner",
    },
    {
      src: "/images/work/gemora-storefront/product.webp",
      alt: "Product page: material options, wishlist, add to cart and buy now",
      aspect: "1466 / 678",
    },
    {
      src: "/images/work/gemora-storefront/catalogue.webp",
      alt: "Catalogue with category and style filters",
      aspect: "1466 / 678",
    },
    {
      src: "/images/work/gemora-storefront/campaign.webp",
      alt: "Campaign banner: Designed to shine with you",
    },
    {
      src: "/images/work/gemora-storefront/t-products.webp",
      alt: "All jewellery page on a tablet",
      device: "tablet",
      aspect: "550 / 678",
    },
    {
      src: "/images/work/gemora-storefront/m-home.webp",
      alt: "Home page on a phone",
      device: "phone",
      aspect: "390 / 678",
    },
    {
      src: "/images/work/gemora-storefront/m-product.webp",
      alt: "Product page on a phone",
      device: "phone",
      aspect: "390 / 678",
    },
  ],
  liveUrl: "https://gemora-jwelry.vercel.app",
  liveNote:
    "Phone and email OTP sign-in is paused right now because the Firebase free tier quota ran out. Browsing, filtering, cart and wishlist all still work.",
  role: "Storefront, auth & CMS",
  featured: false,
};
