import {
  DEFAULT_DESKTOP_ASPECT,
  DEFAULT_PHONE_ASPECT,
  DEFAULT_TABLET_ASPECT,
  type CaseStudyImage,
} from "@/content/case-studies";

export function deviceOf(image: CaseStudyImage) {
  return image.device ?? "desktop";
}

export function aspectOf(image: CaseStudyImage) {
  if (image.aspect) return image.aspect;
  const device = deviceOf(image);
  if (device === "phone") return DEFAULT_PHONE_ASPECT;
  if (device === "tablet") return DEFAULT_TABLET_ASPECT;
  return DEFAULT_DESKTOP_ASPECT;
}

/** First desktop, tablet and phone capture, plus every image by device. */
export function splitByDevice(images: CaseStudyImage[]) {
  const desktops = images.filter((i) => deviceOf(i) === "desktop");
  const tablets = images.filter((i) => deviceOf(i) === "tablet");
  const phones = images.filter((i) => deviceOf(i) === "phone");
  return { desktops, tablets, phones, desktop: desktops[0], tablet: tablets[0], phone: phones[0] };
}
