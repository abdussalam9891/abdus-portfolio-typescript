import { DeviceScene } from "@/components/sections/DeviceScene";
import { BrowserFrame, PhoneFrame, TabletFrame } from "@/components/ui/DeviceFrame";
import { aspectOf, splitByDevice } from "@/lib/device-images";
import type { CaseStudy } from "@/content/case-studies";

/**
 * Case study screenshots in three acts:
 * 1. the device scene — desktop, tablet and phone together;
 * 2. "Pages" — every other desktop page, uncropped, in browser windows
 *    (first one wide, the rest two to a row);
 * 3. "On phones and tablets" — the mobile captures side by side, bottoms
 *    aligned like devices standing on a shelf.
 */
export function CaseStudyGallery({ caseStudy }: { caseStudy: CaseStudy }) {
  const { desktops, tablets, phones } = splitByDevice(caseStudy.images);
  const pages = desktops.slice(1);
  const handhelds = [...tablets, ...phones];

  return (
    <section className="border-t border-line px-6 md:px-10 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="section-dark rounded-[28px] p-3 md:rounded-[36px] md:p-5">
          <DeviceScene caseStudy={caseStudy} size="hero" priority />
        </div>

        {pages.length > 0 && (
          <div className="mt-20 md:mt-28">
            <div className="flex items-baseline justify-between gap-6">
              <h2 className="heading-display text-3xl md:text-5xl">Pages</h2>
              <p className="text-sm text-muted">
                {desktops.length} desktop screens from the live site
              </p>
            </div>
            <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {pages.map((image, i) => (
                <figure key={image.src} className={i === 0 && pages.length % 2 === 1 ? "md:col-span-2" : ""}>
                  <BrowserFrame
                    image={image}
                    url={caseStudy.liveUrl}
                    aspect={aspectOf(image)}
                    sizes={i === 0 && pages.length % 2 === 1 ? "(min-width: 1024px) 1100px, 92vw" : "(min-width: 768px) 46vw, 92vw"}
                  />
                  <figcaption className="mt-3 text-sm text-muted">{image.alt}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {handhelds.length > 0 && (
          <div className="mt-20 md:mt-28">
            <h2 className="heading-display text-3xl md:text-5xl">
              On phones <span className="muted">and tablets</span>
            </h2>
            <div className="mt-10 flex flex-wrap items-end justify-center gap-x-8 gap-y-12 rounded-[20px] bg-surface px-6 pb-10 pt-14 md:gap-x-12 md:px-12">
              {handhelds.map((image) => {
                const tablet = image.device === "tablet";
                return (
                  <figure key={image.src} className={tablet ? "w-[78%] max-w-[360px] sm:w-[320px]" : "w-[58%] max-w-[230px] sm:w-[210px]"}>
                    {tablet ? (
                      <TabletFrame image={image} aspect={aspectOf(image)} sizes="(min-width: 640px) 320px, 78vw" />
                    ) : (
                      <PhoneFrame image={image} aspect={aspectOf(image)} sizes="(min-width: 640px) 210px, 58vw" />
                    )}
                    <figcaption className="mt-4 text-center text-sm text-muted">{image.alt}</figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
