import Link from "next/link";
import type { IconType } from "react-icons";
import type { AnchorHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: IconType;
}

/*
 * The hover lift and press live in `.btn-premium`, and the solid / hairline
 * looks in `.btn-primary` / `.btn-ghost`, all in app/globals.css. CSS rather
 * than Framer Motion so this stays a server component: it renders in the
 * hero, on case-study pages and in the about teaser, and none of those need
 * to become client bundles for a hover state.
 */
const base =
  "btn-premium group/btn inline-flex items-center justify-center rounded-full px-5 py-3 md:px-6 text-sm font-medium";
const variants = {
  primary: "btn-primary",
  ghost: "btn-ghost",
};

export function Button({
  href,
  children,
  variant = "primary",
  icon: Icon,
  className = "",
  ...rest
}: ButtonProps) {
  const isExternal = href.startsWith("http") || href.startsWith("https://wa.me");

  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${Icon ? "gap-2" : ""} ${className}`}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {Icon && (
        <Icon
          className="relative z-[2] size-4 shrink-0 transition-transform duration-300 ease-out group-hover/btn:-translate-y-px group-hover/btn:scale-110"
          aria-hidden="true"
        />
      )}
      <span className="relative z-[2]">{children}</span>
    </Link>
  );
}
