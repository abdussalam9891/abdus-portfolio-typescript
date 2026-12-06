import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

/**
 * Takes the visitor back to the home page. Deliberately a `Link` to `/`
 * rather than `router.back()`: history could point anywhere (a case study,
 * an external referrer), and "back" here should always mean the same place.
 */
export function BackButton() {
  return (
    <Link
      href="/"
      aria-label="Back to home"
      title="Back to home"
      className="group flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong text-foreground transition-all duration-300 hover:border-black/30 hover:bg-accent/10 hover:text-foreground hover:"
    >
      <FiArrowLeft
        size={18}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:-translate-x-0.5"
      />
    </Link>
  );
}
