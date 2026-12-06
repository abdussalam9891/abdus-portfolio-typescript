import Image from "next/image";

interface FrameImage {
  src: string;
  alt: string;
}

/**
 * Minimal phone bezel around a tall screenshot. Purely decorative chrome —
 * the screenshot itself carries the alt text.
 */
export function PhoneFrame({
  image,
  sizes,
  className = "",
  priority = false,
}: {
  image: FrameImage;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`rounded-[2.2rem] border border-white/10 bg-[#050505] p-[6px] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] ${className}`}
    >
      <div className="relative aspect-[52/100] overflow-hidden rounded-[1.85rem] bg-surface-2">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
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
}: {
  image: FrameImage;
  url?: string;
  /** CSS aspect-ratio of the screenshot, e.g. "1385 / 544". */
  aspect: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const host = url ? safeHost(url) : undefined;

  return (
    <div
      className={`overflow-hidden rounded-xl border border-white/10 bg-[#161618] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)] ${className}`}
    >
      <div className="flex h-8 items-center gap-3 border-b border-white/5 px-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
        </span>
        {host && (
          <span className="mx-auto truncate rounded-md bg-white/5 px-3 py-0.5 text-[10px] text-subtle">
            {host}
          </span>
        )}
      </div>
      <div className="relative bg-surface-2" style={{ aspectRatio: aspect }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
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
