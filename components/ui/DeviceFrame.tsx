import Image from "next/image";

interface FrameImage {
  src: string;
  alt: string;
}

interface FrameProps {
  image: FrameImage;
  sizes: string;
  /** CSS aspect-ratio of the screenshot, e.g. "390 / 734". */
  aspect: string;
  className?: string;
  priority?: boolean;
}

/**
 * Phone bezel around a mobile capture: thin black body, a small camera
 * island, and the screenshot at its own aspect ratio so nothing is cropped.
 * Purely decorative chrome — the screenshot carries the alt text.
 */
export function PhoneFrame({ image, sizes, aspect, className = "", priority = false }: FrameProps) {
  return (
    <div
      className={`relative rounded-[2.1rem] bg-[#0d0d0d] p-[7px] shadow-[0_30px_60px_-24px_rgb(0_0_0/0.35)] ring-1 ring-line-strong ${className}`}
    >
      <div className="relative overflow-hidden rounded-[1.7rem] bg-surface-2" style={{ aspectRatio: aspect }}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-[7px] h-[14px] w-[28%] -translate-x-1/2 rounded-full bg-[#0d0d0d]"
        />
      </div>
    </div>
  );
}

/** Tablet bezel: wider, even border and a dot camera on the top edge. */
export function TabletFrame({ image, sizes, aspect, className = "", priority = false }: FrameProps) {
  return (
    <div
      className={`relative rounded-[1.6rem] bg-[#0d0d0d] p-[10px] shadow-[0_30px_60px_-24px_rgb(0_0_0/0.35)] ring-1 ring-line-strong ${className}`}
    >
      <span aria-hidden="true" className="absolute left-1/2 top-[3px] size-[4px] -translate-x-1/2 rounded-full bg-white/20" />
      <div className="relative overflow-hidden rounded-[0.9rem] bg-surface-2" style={{ aspectRatio: aspect }}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

/**
 * Neutral browser window around a wide screenshot: three muted dots and the
 * site's own domain — never a real browser capture with tabs and bookmarks.
 */
export function BrowserFrame({
  image,
  url,
  aspect,
  sizes,
  className = "",
  priority = false,
}: FrameProps & { url?: string }) {
  const host = url ? safeHost(url) : undefined;

  return (
    <div
      className={`overflow-hidden rounded-xl border border-black/10 bg-white shadow-[0_30px_60px_-24px_rgb(0_0_0/0.28)] ${className}`}
    >
      <div className="flex h-8 items-center gap-3 border-b border-black/5 px-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-black/15" />
          <span className="size-2.5 rounded-full bg-black/15" />
          <span className="size-2.5 rounded-full bg-black/15" />
        </span>
        {host && (
          <span className="mx-auto truncate rounded-md bg-black/5 px-3 py-0.5 text-[10px] text-[#8c8c8c]">
            {host}
          </span>
        )}
      </div>
      <div className="relative bg-surface-2" style={{ aspectRatio: aspect }}>
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}

function safeHost(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return undefined;
  }
}
