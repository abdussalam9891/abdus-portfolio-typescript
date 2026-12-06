import type { CaseStudy } from "./types";

export const vikings: CaseStudy = {
  slug: "vikings-gym",
  clientName: "Vikings Gym & Spa",
  category: "Gym and spa in Aurangabad, Bihar",
  oneLiner:
    "A bold, video-led website for a gym and steam-bath spa on MG Road, Aurangabad (Bihar).",
  problem:
    "Vikings Gym & Spa needed a site that matches the energy of the gym floor and answers what people ask before joining (facilities, membership fees, trainers and timings), with a quick way to get in touch.",
  approach:
    "Built a dark, high-contrast site with a looping hero video made from the gym's own footage, facilities zones, a membership page with plan pricing, trainer profiles, a gallery, a BMI calculator and WhatsApp/enquiry buttons on every page, plus a light/dark theme toggle.",
  // TODO(abdus): confirm the stack.
  techStack: ["Next.js", "Tailwind CSS", "Vercel"],
  outcome: "Live at vikings-one.vercel.app, with membership plans and enquiries on every page.",
  images: [
    {
      src: "/images/work/vikings/home.webp",
      alt: "Vikings Gym homepage hero: Train like a champion, over gym footage",
    },
    {
      src: "/images/work/vikings/membership.webp",
      alt: "Vikings Gym membership plans: monthly, quarterly, half-year and annual",
    },
    {
      src: "/images/work/vikings/zones.webp",
      alt: "Vikings Gym 'Four zones. One standard.' facilities section",
    },
  ],
  liveUrl: "https://vikings-one.vercel.app",
  role: "Design & build",
  featured: true,
};
