import Link from "next/link";
import { FiPlus } from "react-icons/fi";
import { RevealText } from "@/components/motion/RevealText";
import { CONTACT } from "@/lib/contact";
import { FAQ } from "@/content/faq";

/**
 * Two columns, as on imperialmilestone.com's FAQ: heading and a "something
 * else?" link on the left, questions on the right. Built on native
 * <details>/<summary> so it works without JavaScript, is keyboard and
 * screen-reader friendly, and the shared `name` keeps one answer open at a
 * time in browsers that support it.
 */
export function Faq({ withSchema = false }: { withSchema?: boolean }) {
  return (
    <section id="faq" className="scroll-mt-24 px-6 md:px-10 py-28 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12 md:gap-10">
        <div className="self-start md:sticky md:top-28 md:col-span-5">
          <p className="eyebrow">Questions</p>
          <RevealText
            text="Before you message me,"
            muted="the usual questions."
            className="mt-3 text-5xl md:text-6xl"
          />
          <p className="mt-8 max-w-sm text-muted">
            Something else on your mind?{" "}
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-medium text-foreground"
            >
              Ask me on WhatsApp
            </a>{" "}
            or use the{" "}
            <Link href="/contact" className="link-underline font-medium text-foreground">
              contact form
            </Link>
            .
          </p>
        </div>

        <div className="border-t border-line-strong md:col-span-7">
          {FAQ.map((item, i) => (
            <details
              key={item.question}
              name="faq"
              open={i === 0}
              className="group border-b border-line"
            >
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                <span className="heading-display text-2xl leading-tight md:text-[1.7rem]">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-foreground group-open:text-background"
                >
                  <FiPlus className="size-4" />
                </span>
              </summary>
              <div className="max-w-xl pb-7 pr-12 leading-relaxed text-muted">
                {item.answer.split("\n\n").map((para) => (
                  <p key={para} className="mt-3 first:mt-0">
                    {para}
                  </p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>

      {withSchema && (
        <script
          type="application/ld+json"
          // Static, trusted content from /content/faq.ts — lets Google show
          // these as FAQ results.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: FAQ.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: { "@type": "Answer", text: item.answer },
              })),
            }),
          }}
        />
      )}
    </section>
  );
}
