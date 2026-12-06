import type { CaseStudy } from "./types";

export const shatabdi: CaseStudy = {
  slug: "shatabdi-public-school",
  clientName: "Shatabdi Public School",
  category: "Education / CBSE School",
  oneLiner:
    "A website and content management system for a 25-year-old CBSE school in Gaya Ji — plus its domain and school email.",
  problem:
    "Shatabdi Public School, an English-medium CBSE senior secondary school on Katari Hill Road in Gaya Ji running since 2000, needed a credible online home for parents and students — admissions, academics, events and news — that school staff could keep up to date themselves.",
  approach:
    "Built a dynamic school website with a CMS behind it so staff can edit content without a developer, working with two other developers on the CMS. Covered admissions and enquiries, academics, the Silver Jubilee celebration, the principal's message and reviews. Registered the shatabdigaya.com domain and set up professional school email as part of the project.",
  // TODO(abdus): confirm the stack.
  techStack: ["Next.js", "Tailwind CSS", "CMS"],
  outcome: "Live at shatabdigaya.com, with content managed by the school.",
  images: [
    {
      src: "/images/work/shatabdi/home.webp",
      alt: "Shatabdi Public School homepage hero with the school assembly and admissions bar",
    },
    {
      src: "/images/work/shatabdi/about.webp",
      alt: "Shatabdi Public School welcome section with school facts: years of teaching, students, library books, campus area",
    },
  ],
  liveUrl: "https://shatabdigaya.com",
  role: "Website, CMS, domain & email",
  featured: true,
};
