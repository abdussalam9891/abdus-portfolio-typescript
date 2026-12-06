import type { CaseStudy } from "./types";

export const bharatbhramana: CaseStudy = {
  slug: "bharatbhramana",
  clientName: "BharatBhramana",
  category: "Travel, private car tours",
  oneLiner:
    "A conversion-focused, WhatsApp-first booking site for a Jaipur tour operator.",
  problem:
    "A Jaipur-based private car-and-driver tour operator needed a booking-focused site to compete for customers researching India tour packages (Golden Triangle, Rajasthan, Kerala, Kashmir, Himachal, spiritual tours).",
  approach:
    "Built a conversion-focused multi-page site: package/destination pages, fleet/car pages, a trust-building \"why choose us\" section, FAQ, and testimonials, with WhatsApp as the primary conversion path throughout.",
  // TODO(abdus): tech stack unconfirmed — defaulted to match the other client sites, confirm or correct.
  techStack: ["Next.js", "Tailwind CSS"],
  outcome: "Live in production, handling real customer inquiries via WhatsApp.",
  images: [
    {
      src: "/images/work/bharatbhramana/home.webp",
      alt: "Home page: Less noise, more journey",
    },
    {
      src: "/images/work/bharatbhramana/kerala.webp",
      alt: "Kerala tour page with a photo grid",
      aspect: "1466 / 678",
    },
    {
      src: "/images/work/bharatbhramana/trips.webp",
      alt: "Tour packages: Golden Triangle, Kerala, Goa, Manali",
    },
    {
      src: "/images/work/bharatbhramana/why.webp",
      alt: "Why travellers choose us",
    },
    {
      src: "/images/work/bharatbhramana/t-kerala.webp",
      alt: "Kerala tour page on a tablet",
      device: "tablet",
      aspect: "550 / 678",
    },
    {
      src: "/images/work/bharatbhramana/m-home.webp",
      alt: "Home page on a phone",
      device: "phone",
      aspect: "390 / 678",
    },
    {
      src: "/images/work/bharatbhramana/m-cars.webp",
      alt: "Cars page on a phone",
      device: "phone",
      aspect: "390 / 678",
    },
  ],
  liveUrl: "https://bharat-bharman.vercel.app",
  role: "Design & build",
  featured: false,
};
