import type { CaseStudy } from "./types";

export const shatabdi: CaseStudy = {
  slug: "shatabdi-public-school",
  clientName: "Shatabdi Public School",
  category: "CBSE school in Gaya",
  oneLiner:
    "A website and content management system for a 25-year-old CBSE school in Gaya Ji, plus its domain and school email.",
  problem:
    "Shatabdi Public School, an English-medium CBSE senior secondary school on Katari Hill Road in Gaya Ji running since 2000, needed a credible online home for parents and students (admissions, academics, events and news) that school staff could keep up to date themselves.",
  approach:
    "Built a dynamic school website with a CMS behind it so staff can edit content without a developer, working with two other developers on the CMS. Covered admissions and enquiries, academics, the Silver Jubilee celebration, the principal's message and reviews. Registered the shatabdigaya.com domain and set up professional school email as part of the project.",
  // TODO(abdus): confirm the stack.
  techStack: ["Next.js", "Tailwind CSS", "CMS"],
  outcome: "Live at shatabdigaya.com, with content managed by the school.",
  images: [
    {
      src: "/images/work/shatabdi/home.webp",
      alt: "Home page hero with the admissions bar",
    },
    {
      src: "/images/work/shatabdi/campus.webp",
      alt: "Campus and school life page",
    },
    {
      src: "/images/work/shatabdi/academics.webp",
      alt: "Academics page: a complete CBSE pathway",
    },
    {
      src: "/images/work/shatabdi/about.webp",
      alt: "Welcome section with years of teaching, students, library books and campus area",
    },
    {
      src: "/images/work/shatabdi/t-campus.webp",
      alt: "Campus page on a tablet, with school facts",
      device: "tablet",
    },
    {
      src: "/images/work/shatabdi/m-home.webp",
      alt: "Home page on a phone",
      device: "phone",
    },
    {
      src: "/images/work/shatabdi/m-academics.webp",
      alt: "Academics page on a phone",
      device: "phone",
    },
  ],
  liveUrl: "https://shatabdigaya.com",
  role: "Website, CMS, domain & email",
  featured: true,
};
