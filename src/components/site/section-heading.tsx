import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  onDark?: boolean;
  className?: string;
}

export function SectionHeading({ eyebrow, title, children, onDark, className }: SectionHeadingProps) {
  return (
    <div className={cn("flex max-w-[640px] flex-col gap-4", className)}>
      <p className={cn("eyebrow", onDark ? "text-on-dark-muted" : "text-muted-foreground")}>
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-display text-[clamp(1.875rem,3.6vw,2.625rem)] leading-[1.12] font-semibold text-balance",
          onDark ? "text-primary-foreground" : "text-navy-deep",
        )}
      >
        {title}
      </h2>
      {children ? (
        <p className={cn("text-lg leading-[1.6]", onDark ? "text-on-dark" : "text-foreground")}>
          {children}
        </p>
      ) : null}
    </div>
  );
}
