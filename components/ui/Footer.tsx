import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { FooterQuote } from "@/components/ui/FooterQuote";
import { ViewCounter } from "@/components/ui/ViewCounter";
import { CONTACT } from "@/lib/contact";
import { hasGearContent } from "@/content/gear";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/setup", label: "Setup" },
  // /gear exists but stays out of the footer until content/gear.ts has
  // something in it — no link to an empty page.
  ...(hasGearContent ? [{ href: "/gear", label: "Gear" }] : []),
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="section-dark mt-auto px-6 md:px-10 pt-20 pb-10">
      <div className="mx-auto max-w-6xl">
        <FooterQuote />

        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="heading-display text-4xl md:text-5xl">Abdus Salam</p>
            <p className="mt-3 text-sm text-muted">
              Full-stack developer · New Delhi, India
            </p>
          </div>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-premium btn-ghost inline-flex w-fit items-center gap-2 rounded-full px-5 py-3 text-sm"
          >
            <FaWhatsapp className="size-4" aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </a>
        </div>

        <nav
          aria-label="Footer"
          className="mt-12 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted"
        >
          {LINKS.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="link-underline transition-colors duration-200 hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Abdus Salam. All rights reserved.</p>
          <ViewCounter />
          <p>Designed &amp; developed by Abdus</p>
        </div>
      </div>
    </footer>
  );
}
