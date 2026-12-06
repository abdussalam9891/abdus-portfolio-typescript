import type { Metadata } from "next";
import { ContactBlock } from "@/components/sections/ContactBlock";

export const metadata: Metadata = {
  title: "Contact — Abdus Salam",
  description: "Start a project — WhatsApp, email, phone, or the contact form.",
};

export default function ContactPage() {
  return (
    <main className="flex-1">
      <header className="px-6 md:px-10 pt-16 md:pt-24">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Contact</p>
          <h1 className="heading-display mt-4 text-5xl md:text-7xl max-w-4xl">
            Let&apos;s build <em>something good.</em>
          </h1>
        </div>
      </header>
      <ContactBlock showHeading={false} />
    </main>
  );
}
