/**
 * FAQ shown on the home and contact pages. Same rules as the case studies:
 * every answer must be true of how Abdus actually works, with no invented
 * prices, timelines or guarantees. If an answer needs a number, the number
 * goes in the quote, not here.
 */
export interface FaqItem {
  question: string;
  /** Plain text. Paragraphs split on blank lines. */
  answer: string;
}

export const FAQ: FaqItem[] = [
  {
    question: "How much does a website cost?",
    answer:
      "It depends on how many pages you need and what the site has to do. A five-page site for a hotel or school costs less than an online store with payments. After a short chat on WhatsApp or a call, you get a written quote with a fixed price before any work starts.",
  },
  {
    question: "How long will it take?",
    answer:
      "A business website is usually the quickest; a store or a site with an admin panel takes longer. The timeline is written into the quote, and you get a live preview link early, so you can watch it come together on your phone.",
  },
  {
    question: "Can you handle the domain, hosting and email too?",
    answer:
      "Yes. I can buy or connect the domain, set up hosting and the business or school email, and make sure Google can find the site. For Shatabdi Public School that meant shatabdigaya.com plus the school's email addresses.",
  },
  {
    question: "Will I be able to update the site myself?",
    answer:
      "If you need to, yes. Sites that change often, like a school's notices and events, can come with a simple admin panel your staff can use. For everything else, send me the change on WhatsApp.",
  },
  {
    question: "Do you work with clients outside Delhi?",
    answer:
      "Many of my clients aren't in Delhi. I've built sites for a hotel in Sherghati, schools in Gaya and Aurangabad (Bihar), a gym in Aurangabad and a travel company in Jaipur. Everything works over WhatsApp, calls and a shared preview link.",
  },
  {
    question: "Will it work properly on phones?",
    answer:
      "Every site I build is designed for phones first, because that is where most of your customers will open it. Each case study on this site shows the same project on a phone, a tablet and a laptop.",
  },
  {
    question: "What do you need from me to get started?",
    answer:
      "Your logo if you have one, real photos of your place or products, and the basics: what you offer, your timings, prices if you show them, and how people should contact you. If writing the text is the hard part, I can draft it for you to check.",
  },
  {
    question: "What happens after the site goes live?",
    answer:
      "You keep the same WhatsApp number to reach me. Small fixes and changes are straightforward; anything bigger, like a new section or feature, gets its own quote first.",
  },
  {
    question: "Are you open to a full-time role?",
    answer:
      "If you're hiring a full-stack developer, you can download my resume from the top of the home page. I work mostly in Next.js, React, Tailwind, Node.js, Supabase and MongoDB.",
  },
];
