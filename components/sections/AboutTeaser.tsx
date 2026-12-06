import { Button } from "@/components/ui/Button";
import { ScrollFillText } from "@/components/motion/ScrollFillText";

export function AboutTeaser() {
  return (
    <section className="border-t border-line px-6 md:px-10 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow">About</p>
        </div>
        <div className="md:col-span-8">
          <ScrollFillText
            text="I studied electronics engineering, moved into web development, and now build sites that people in Sherghati, Gaya and Delhi use to book a room, ask about admissions or request a quote."
            className="text-4xl leading-[1.12] md:text-6xl md:leading-[1.08]"
          />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            I take on a few freelance projects at a time, so each one gets my
            full attention. You talk to the person writing the code, not an
            account manager.
          </p>
          <div className="mt-10">
            <Button href="/about" variant="ghost">
              More about me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
