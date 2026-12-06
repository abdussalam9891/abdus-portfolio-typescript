import type { IconType } from "react-icons";
import type { ReactNode } from "react";

interface BadgeProps {
  icon?: IconType;
  /**
   * "accent" fills the pill with a green tint and green text — for the one
   * badge that should carry weight in a group. "subtle" (the default) keeps
   * a green rim over the page ground so a wall of them stays quiet.
   */
  variant?: "subtle" | "accent";
  children: ReactNode;
}

export function Badge({ icon: Icon, variant = "subtle", children }: BadgeProps) {
  const styles =
    variant === "accent"
      ? "border-accent/30 bg-accent/10 text-accent-bright"
      : "border-line bg-white/[0.02] text-muted";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.12em] transition-colors duration-300 ${styles}`}
    >
      {Icon && <Icon className="size-3.5 shrink-0" aria-hidden="true" />}
      {children}
    </span>
  );
}
