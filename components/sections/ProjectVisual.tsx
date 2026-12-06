import { BrowserFrame, PhoneFrame } from "@/components/ui/DeviceFrame";
import type { CaseStudy } from "@/content/case-studies";

// Natural size of the desktop captures, so the browser frame never crops
// them. Keyed by src; add an entry when a new desktop screenshot lands.
const DESKTOP_ASPECTS: Record<string, string> = {
  "/images/work/reisagri/hero.webp": "1385 / 544",
};

/**
 * The visual half of a project card: a quiet panel with the project's
 * screenshots set in device frames. Phones rise from the bottom edge; a
 * desktop capture sits in a browser frame. Up to two phones are shown.
 */
export function ProjectVisual({
  caseStudy,
  priority = false,
}: {
  caseStudy: CaseStudy;
  priority?: boolean;
}) {
  const [first, second] = caseStudy.images;

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
      {/* Soft overhead light so the frames have something to sit in. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgb(255_255_255/0.07),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.35] [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(70%_70%_at_50%_40%,#000,transparent)]"
      />

      {!first ? (
        <div className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-wide text-subtle">
          Screenshot coming soon
        </div>
      ) : first.device === "desktop" ? (
        <div className="absolute inset-x-[7%] top-1/2 -translate-y-1/2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[52%]">
          <BrowserFrame
            image={first}
            url={caseStudy.liveUrl}
            aspect={DESKTOP_ASPECTS[first.src] ?? "16 / 10"}
            sizes="(min-width: 768px) 55vw, 90vw"
            priority={priority}
          />
        </div>
      ) : second ? (
        <>
          <PhoneFrame
            image={first}
            sizes="(min-width: 768px) 20vw, 40vw"
            priority={priority}
            className="absolute left-[16%] top-[9%] w-[34%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2"
          />
          <PhoneFrame
            image={second}
            sizes="(min-width: 768px) 20vw, 40vw"
            className="absolute left-[52%] top-[17%] w-[34%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4"
          />
        </>
      ) : (
        <PhoneFrame
          image={first}
          sizes="(min-width: 768px) 22vw, 45vw"
          priority={priority}
          className="absolute left-1/2 top-[9%] w-[38%] -translate-x-1/2 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2"
        />
      )}
    </div>
  );
}
