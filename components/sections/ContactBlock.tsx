import Link from "next/link";
import type { IconType } from "react-icons";
import { FaWhatsapp, FaPhone, FaEnvelope, FaGithub, FaLinkedin, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { CONTACT, SOCIAL } from "@/lib/contact";
import { ContactForm } from "@/components/sections/ContactForm";

interface ContactMethod {
  icon: IconType;
  label: string;
  value: string;
  href: string;
  external?: boolean;
}

const methods: ContactMethod[] = [
  { icon: FaWhatsapp, label: "WhatsApp", value: CONTACT.phoneDisplay, href: CONTACT.whatsappHref, external: true },
  { icon: FaEnvelope, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: FaPhone, label: "Call", value: CONTACT.phoneDisplay, href: CONTACT.phoneHref },
];

const socials: { icon: IconType; label: string; href: string }[] = [
  { icon: FaGithub, label: "GitHub", href: SOCIAL.github },
  { icon: FaLinkedin, label: "LinkedIn", href: SOCIAL.linkedin },
  { icon: FaInstagram, label: "Instagram", href: SOCIAL.instagram },
  { icon: FaXTwitter, label: "X", href: SOCIAL.twitter },
];

/**
 * Contact section. Deliberately not animated: everything here is visible the
 * moment it scrolls into view — contact details that are still fading in
 * read as missing (that is what the old staggered version looked like).
 */
export function ContactBlock({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section
      id="contact"
      className={`scroll-mt-24 px-6 md:px-10 ${
        showHeading ? "border-t border-line py-24 md:py-32" : "pt-12 pb-24 md:pb-32"
      }`}
    >
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          {showHeading && (
            <>
              <p className="eyebrow">Contact</p>
              <h2 className="heading-display mt-4 text-5xl md:text-7xl">
                Have a project <span className="muted">in mind?</span>
              </h2>
            </>
          )}
          <p className={`${showHeading ? "mt-6" : ""} max-w-md text-lg leading-relaxed text-muted`}>
            Tell me what you&apos;re building. WhatsApp is fastest — I usually
            reply the same day.
          </p>

          <div className="mt-8">
            <Button href={CONTACT.whatsappHref} icon={FaWhatsapp}>
              Message me on WhatsApp
            </Button>
          </div>

          <ul className="mt-12 divide-y divide-line border-y border-line">
            {methods.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <Link
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 py-4"
                >
                  <Icon className="size-4 shrink-0 text-subtle transition-colors group-hover:text-foreground" aria-hidden="true" />
                  <span className="w-20 shrink-0 text-sm text-subtle">{label}</span>
                  <span className="min-w-0 flex-1 truncate text-sm text-foreground">{value}</span>
                  <FiArrowUpRight
                    className="size-4 shrink-0 text-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-2">
            {socials.map(({ icon: Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-line-strong hover:text-foreground"
              >
                <Icon className="size-4" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>

        <div className="md:col-span-7">
          <div className="rounded-2xl border border-line bg-surface p-6 md:p-10">
            <h3 className="text-xl font-medium tracking-tight">Or send a message</h3>
            <p className="mt-2 mb-8 text-sm text-muted">
              A few lines about the project is enough — I&apos;ll reply by email.
            </p>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
