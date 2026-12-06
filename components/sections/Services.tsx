import Link from "next/link";
import { RevealText } from "@/components/motion/RevealText";

interface Service {
  title: string;
  body: string;
  /** Real projects that show this, linked to their case studies. */
  examples: { label: string; href: string }[];
}

/*
 * A plain list, not a grid of identical icon cards — the icon-on-top
 * feature card is one of the most-cited "AI-generated" tells. Every service
 * points at real work.
 */
const SERVICES: Service[] = [
  {
    title: "Websites for local businesses",
    body: "Hotels, schools and gyms whose customers find them on their phone. Pages that answer the questions people actually call to ask, and a WhatsApp button on every one.",
    examples: [
      { label: "Hotel Sher-e-Bihar", href: "/work/sher-e-bihar" },
      { label: "Shatabdi Public School", href: "/work/shatabdi-public-school" },
      { label: "Vikings Gym", href: "/work/vikings-gym" },
    ],
  },
  {
    title: "Company sites for B2B",
    body: "For firms that sell to other businesses and need to look credible to a buyer abroad or a factory owner next door.",
    examples: [
      { label: "REISAGRI", href: "/work/reisagri" },
      { label: "Roman Enterprises", href: "/work/roman-enterprises" },
    ],
  },
  {
    title: "Online stores and admin panels",
    body: "Catalogue, cart, checkout and Razorpay on the front; orders, coupons, content and staff roles on the back.",
    examples: [
      { label: "Gemora Storefront", href: "/work/gemora-storefront" },
      { label: "Gemora Admin", href: "/work/gemora-dashboard" },
    ],
  },
  {
    title: "Domain, hosting and email",
    body: "I buy or connect the domain, set up hosting and the school or business email, and make sure Google can find the site.",
    examples: [
      { label: "shatabdigaya.com", href: "/work/shatabdi-public-school" },
      { label: "indovalleypublicschool.in", href: "/work/indo-valley-public-school" },
    ],
  },
];

export function Services() {
  return (
    <section className="px-6 md:px-10 pt-16 pb-28 md:pt-20 md:pb-40">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">What I do</p>
        <RevealText
          text="Four kinds of work,"
          muted="all of it shipped."
          className="mt-3 max-w-4xl text-5xl md:text-7xl"
        />

        <ul className="mt-14 border-t border-line-strong">
          {SERVICES.map(({ title, body, examples }) => (
            <li
              key={title}
              className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-10 md:py-10"
            >
              <h3 className="heading-display text-3xl md:col-span-4 md:text-[2.1rem]">{title}</h3>
              <p className="leading-relaxed text-muted md:col-span-5">{body}</p>
              <p className="text-sm md:col-span-3">
                <span className="text-subtle">For example </span>
                {examples.map((ex, i) => (
                  <span key={ex.href}>
                    <Link href={ex.href} className="link-underline text-foreground">
                      {ex.label}
                    </Link>
                    {i < examples.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-6 md:grid-cols-12">
          <p className="eyebrow md:col-span-4">How a project usually goes</p>
          <p className="text-lg leading-relaxed text-foreground md:col-span-8 md:text-xl">
            We talk on WhatsApp or a call about what you need. You get a written
            quote with a fixed price before any work starts. I share a live
            preview link early, so you can open it on your phone and tell me
            what to change. When it&apos;s right, I connect the domain, set up
            hosting and email, and hand it over. After launch I&apos;m still on
            the same WhatsApp number.
          </p>
        </div>
      </div>
    </section>
  );
}
