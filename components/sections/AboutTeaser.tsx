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
            text="I'm a full-stack developer in New Delhi. I like taking an idea from “what if we built this?” to something real, live and in use — for hotels, schools, gyms and growing businesses."
            className="text-4xl leading-[1.12] md:text-6xl md:leading-[1.08]"
          />
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
            Alongside a full-time development role, I work with a small number
            of freelance clients at a time — so each project gets direct
            attention from the first line of code to the final deployment, and
            you always talk to the person building it.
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
