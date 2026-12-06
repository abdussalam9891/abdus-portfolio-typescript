export interface CaseStudyImage {
  src: string;
  alt: string;
  device?: "phone" | "tablet" | "desktop";
  /**
   * CSS aspect-ratio of the capture when it isn't the default for its device
   * (desktop 1466 / 734, tablet 550 / 734, phone 390 / 734).
   */
  aspect?: string;
}

/** Aspect ratio of the standard captures, per device. */
export const DEFAULT_DESKTOP_ASPECT = "1466 / 734";
export const DEFAULT_TABLET_ASPECT = "550 / 734";
export const DEFAULT_PHONE_ASPECT = "390 / 734";

export interface CaseStudy {
  slug: string;
  clientName: string;
  category: string; // e.g. "B2B / Commodity Trading"
  oneLiner: string; // shown on the grid card
  problem: string; // what the client needed, 2-4 sentences
  approach: string; // what Abdus actually built/decided, 2-4 sentences
  techStack: string[];
  outcome: string; // status/result — live traffic, delivered, client type
  /**
   * Screenshots, first one is the cover. `device` picks the frame they are
   * shown in: "desktop" (the default) is a browser-width capture — the
   * standard capture is 1466×734, so `aspect` defaults to that; "phone" is a
   * tall mobile capture. Crop browser chrome, scrollbars and phone status
   * bars out of the file itself.
   */
  images: CaseStudyImage[];
  liveUrl?: string;
  /**
   * Caveat shown alongside the live link — a feature that's currently paused,
   * a known limitation. Keep it to one sentence; it renders on cards too.
   */
  liveNote?: string;
  /** Read-only demo account for a live site that sits behind a login. */
  demoCredentials?: { email: string; password: string };
  /** Short label for what Abdus did — "Design & build", "Solo product". */
  role?: string;
  featured: boolean; // controls home page condensed grid
}
