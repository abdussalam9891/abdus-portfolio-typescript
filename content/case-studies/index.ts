import type { CaseStudy } from "./types";
import { reisagri } from "./reisagri";
import { romanEnterprises } from "./roman-enterprises";
import { bharatbhramana } from "./bharatbhramana";
import { dropwatch } from "./dropwatch";
import { gemoraStorefront } from "./gemora-storefront";
import { gemoraDashboard } from "./gemora-dashboard";
import { sherEBihar } from "./sher-e-bihar";
import { shatabdi } from "./shatabdi";
import { ivps } from "./ivps";
import { vikings } from "./vikings";

export type { CaseStudy, CaseStudyImage } from "./types";
export { DEFAULT_DESKTOP_ASPECT, DEFAULT_TABLET_ASPECT, DEFAULT_PHONE_ASPECT } from "./types";

// Order is display order, strongest first. The home page shows the
// `featured` ones (client work leads — that is who the home page is for);
// /work shows all of them.
export const caseStudies: CaseStudy[] = [
  sherEBihar,
  shatabdi,
  reisagri,
  vikings,
  gemoraDashboard,
  ivps,
  romanEnterprises,
  bharatbhramana,
  gemoraStorefront,
  dropwatch,
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((caseStudy) => caseStudy.slug === slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((caseStudy) => caseStudy.featured);
}
