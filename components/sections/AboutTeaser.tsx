import { Button } from "@/components/ui/Button";

export function AboutTeaser() {
  return (
    <section className="border-t border-line px-6 md:px-10 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="eyebrow">About</p>
        </div>
        <div className="md:col-span-8">
          <p className="heading-display text-3xl leading-[1.2] md:text-5xl md:leading-[1.15]">
            I&apos;m a full-stack developer in New Delhi. I like taking an idea
            from <em>&ldquo;what if we built this?&rdquo;</em> to something
            real, live and in use.
          </p>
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
