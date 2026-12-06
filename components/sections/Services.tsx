"use client";

import { motion } from "framer-motion";
import { RevealText } from "@/components/motion/RevealText";
import { useReducedMotion } from "@/lib/reduced-motion";
import { fadeUp, staggerChildren } from "@/lib/motion";
import { FiGlobe, FiShoppingBag, FiLayout, FiServer } from "react-icons/fi";
import type { IconType } from "react-icons";

interface Service {
  icon: IconType;
  title: string;
  body: string;
  example: string;
}

// Each service points at a real project in /content, so every claim on this
// list can be checked by clicking through to the work.
const SERVICES: Service[] = [
  {
    icon: FiGlobe,
    title: "Business websites",
    body: "Multi-page sites that make a company look as credible online as it is in person — written, designed and built to bring in enquiries.",
    example: "Hotel Sher-e-Bihar, Shatabdi, REISAGRI",
  },
  {
    icon: FiShoppingBag,
    title: "E-commerce",
    body: "Storefronts with catalogue, cart, wishlist, sign-in and checkout, plus the admin side to run orders, coupons and content.",
    example: "Gemora storefront & dashboard",
  },
  {
    icon: FiLayout,
    title: "Web apps & dashboards",
    body: "Custom tools with auth, roles, payments and data — built on Next.js, React, Node and Supabase or MongoDB.",
    example: "Gemora admin, DropWatch",
  },
  {
    icon: FiServer,
    title: "Launch & care",
    body: "Domain, DNS, hosting, email, SEO basics and performance — set up properly, so the site is fast and findable from day one.",
    example: "shatabdigaya.com, indovalleypublicschool.in",
  },
];

const STEPS = [
  {
    title: "Talk",
    body: "A short call or WhatsApp chat about your business, goals and budget. You get a clear scope and a fixed quote.",
  },
  {
    title: "Design",
    body: "Structure, content and look agreed before any code — so there are no surprises later.",
  },
  {
    title: "Build",
    body: "Development with regular previews on a live link you can open on your phone and comment on.",
  },
  {
    title: "Launch",
    body: "Domain, hosting and SEO set up, site handed over — and I stay reachable for changes after go-live.",
  },
];

export function Services() {
  const reduced = useReducedMotion();

  return (
    <section className="border-t border-line px-6 md:px-10 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="eyebrow">What I do</p>
        <RevealText
          text="One developer for the whole job,"
          muted="idea to live site."
          className="mt-4 max-w-4xl text-5xl md:text-7xl"
        />

        <motion.ul
          className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2"
          initial={reduced ? "visible" : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerChildren}
        >
          {SERVICES.map(({ icon: Icon, title, body, example }) => (
            <motion.li key={title} variants={fadeUp} className="flex flex-col bg-background p-8 md:p-10">
              <Icon className="size-5 text-accent-bright" aria-hidden="true" />
              <h3 className="heading-display mt-6 text-3xl">{title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{body}</p>
              <p className="mt-auto pt-6 text-xs text-subtle">
                Seen in: <span className="text-muted">{example}</span>
              </p>
            </motion.li>
          ))}
        </motion.ul>

        <div className="mt-24">
          <p className="eyebrow">How it works</p>
          <ol className="mt-8 grid gap-10 md:grid-cols-4 md:gap-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="border-t border-line-strong pt-6">
                <span className="font-mono text-xs text-subtle">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="heading-display mt-3 text-4xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
