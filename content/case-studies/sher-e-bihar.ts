import type { CaseStudy } from "./types";

export const sherEBihar: CaseStudy = {
  slug: "sher-e-bihar",
  clientName: "Hotel Sher-e-Bihar",
  category: "Hotel, restaurant and banquet hall",
  oneLiner:
    "A direct-booking website for a highway hotel, restaurant and banquet hall on NH-19 in Sherghati, Gaya.",
  problem:
    "A family-run hotel on the GT Road (NH-19) at Sherghati serves families, Bodh Gaya pilgrims, wedding parties and highway travellers. It needed a site that answers their questions (rooms, food, banquets, directions) and turns visits into direct bookings by phone or WhatsApp instead of commission-charging booking sites.",
  approach:
    "Designed and built a multi-page site around direct booking: an availability form on the hero that hands off to phone or WhatsApp, room types with capacity details, an in-house dining section, a banquet page for weddings and family functions, a gallery, a 30-question FAQ, a Google-reviews section and a getting-here section with distances to Gaya and Bodh Gaya. Also produced the hotel's print brochure, downloadable from the site.",
  // TODO(abdus): confirm the stack.
  techStack: ["Next.js", "Tailwind CSS", "Vercel"],
  outcome: "Live at hotelsherebihar.com, taking room and banquet enquiries by phone and WhatsApp.",
  images: [
    {
      src: "/images/work/sher-e-bihar/home.webp",
      alt: "Home page: Stay, dine and celebrate on NH-19, with the availability form",
    },
    {
      src: "/images/work/sher-e-bihar/rooms.webp",
      alt: "Rooms page: family room with photos, amenities and booking buttons",
    },
    {
      src: "/images/work/sher-e-bihar/banquet.webp",
      alt: "Banquet page for weddings, parties and family functions",
    },
    {
      src: "/images/work/sher-e-bihar/gallery.webp",
      alt: "Photo gallery with filters for exterior, rooms, dining and banquet",
    },
    {
      src: "/images/work/sher-e-bihar/dining.webp",
      alt: "Dining section with dish photos and the restaurant",
    },
    {
      src: "/images/work/sher-e-bihar/about.webp",
      alt: "Welcome section with the hotel building and key facts",
    },
    {
      src: "/images/work/sher-e-bihar/t-home.webp",
      alt: "Home page on a tablet",
      device: "tablet",
    },
    {
      src: "/images/work/sher-e-bihar/m-home.webp",
      alt: "Home page on a phone, with the sticky Book bar",
      device: "phone",
    },
    {
      src: "/images/work/sher-e-bihar/m-rooms.webp",
      alt: "Rooms page on a phone",
      device: "phone",
    },
  ],
  liveUrl: "https://hotelsherebihar.com",
  role: "Design, build & print brochure",
  featured: true,
};
