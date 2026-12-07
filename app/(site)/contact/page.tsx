import type { Metadata } from "next";
import { ContactBlock } from "@/components/sections/ContactBlock";
import { Faq } from "@/components/sections/Faq";
import { RevealText } from "@/components/motion/RevealText";

export const metadata: Metadata = {
  title: "Contact · Abdus Salam",
  description: "Start a project on WhatsApp, email, phone or the contact form.",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <header className="px-6 md:px-10 pt-16 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Contact</p>
          <RevealText
            as="h1"
            trigger="mount"
            text="Let's build"
            muted="something good."
            className="mt-4 max-w-4xl text-5xl md:text-8xl"
          />
        </div>
      </header>
      <ContactBlock showHeading={false} />
      <Faq />
    </main>
  );
}
