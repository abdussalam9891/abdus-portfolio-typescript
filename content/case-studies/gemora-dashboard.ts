import type { CaseStudy } from "./types";

export const gemoraDashboard: CaseStudy = {
  slug: "gemora-dashboard",
  clientName: "Gemora Admin",
  category: "Admin panel for a jewellery store",
  oneLiner:
    "The back office for a jewellery store: orders, products, coupons, Razorpay payments and role-based access.",
  problem:
    "The storefront needed a companion admin system for managing products, orders, coupons and content, with proper role-based access control.",
  approach:
    "Built the admin dashboard with React 19, Vite, Tailwind CSS v4, and shadcn/ui. Implemented RBAC across all admin routes, Razorpay payment integration with signature verification, and the backend CMS management tools the storefront depends on.",
  techStack: [
    "React 19",
    "Vite",
    "Tailwind CSS v4",
    "shadcn/ui",
    "Node.js",
    "Express",
    "MongoDB",
  ],
  outcome: "Live and in active use for order and content management.",
  images: [
    {
      src: "/images/work/gemora-dashboard/login.webp",
      alt: "Admin console sign-in screen",
    },
    {
      src: "/images/work/gemora-dashboard/dark.webp",
      alt: "Revenue chart and recent orders, dark mode, on a phone",
      device: "phone",
      aspect: "900 / 1751",
    },
    {
      src: "/images/work/gemora-dashboard/light.webp",
      alt: "Revenue chart and recent orders, light mode, on a phone",
      device: "phone",
      aspect: "900 / 1756",
    },
  ],
  liveUrl: "https://jwelry-admin-dashboard.vercel.app/login",
  liveNote: "The dashboard sits behind a login. Sign in with the demo account below.",
  demoCredentials: {
    email: "demo.gemora@example.com",
    password: "demo@9891",
  },
  role: "Admin system & payments",
  featured: true,
};
