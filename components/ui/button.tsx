"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "destructive" | "outline" | "ghost" | "link";
  size?: "default" | "sm" | "lg";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", asChild = false, ...props }, ref) => {
    const Comp = asChild ? React.Fragment : "button";

    const variants = {
      default: "bg-white text-[#09090B] hover:bg-[#FAFAFA] active:scale-95",
      destructive:
        "bg-[#F43F5E] text-white hover:bg-[#E11D48] active:scale-95",
      outline:
        "border border-[rgba(255,255,255,0.14)] bg-transparent hover:bg-[rgba(255,255,255,0.06)] active:scale-95",
      ghost:
        "hover:bg-[rgba(255,255,255,0.06)] hover:text-[#FAFAFA] active:scale-95",
      link: "text-[#38BDF8] hover:underline active:scale-95",
    };

    const sizes = {
      default: "h-10 px-4 py-2 text-sm font-medium",
      sm: "h-8 px-3 text-xs font-medium",
      lg: "h-12 px-8 text-lg font-medium",
    };

    return (
      <Comp
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-body transition-all duration-150 ease-out disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";

export { Button };
