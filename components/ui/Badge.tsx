import type { IconType } from "react-icons";
import type { ReactNode } from "react";

interface BadgeProps {
  icon?: IconType;
  /**
   * "accent" is a solid black pill — for the one badge that should carry
   * weight in a group. "subtle" (the default) is a hairline pill.
   */
  variant?: "subtle" | "accent";
  children: ReactNode;
}

export function Badge({ icon: Icon, variant = "subtle", children }: BadgeProps) {
  const styles =
    variant === "accent"
      ? "border-foreground bg-foreground text-background"
      : "border-line bg-black/[0.02] text-muted";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] uppercase tracking-[0.12em] transition-colors duration-300 ${styles}`}
    >
      {Icon && <Icon className="size-3.5 shrink-0" aria-hidden="true" />}
      {children}
    </span>
  );
}
