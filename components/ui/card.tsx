"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, padded = true, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "surface-card border-card rounded-xl transition-all duration-200 hover:border-[rgba(255,255,255,0.2)]/90",
        padded && "p-6",
        className,
      )}
      {...props}
    />
  ),
);

Card.displayName = "Card";

export { Card };
