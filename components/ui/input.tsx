"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ className, label, error, ...props }: InputProps) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <Label className="text-sm font-medium text-[#FAFAFA]">
          {label}
        </Label>
      )}
      <input
        className={cn(
          "flex h-10 w-full rounded-lg border border-[rgba(255,255,255,0.14)] bg-[#121215]/50 px-3 py-2 text-sm text-[#FAFAFA] placeholder:text-[#6B6B80] focus:outline-none focus:ring-1 focus:ring-[#38BDF8] transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-[#F43F5E] focus:ring-[#F43F5E]",
          className,
        )}
        {...props}
      />
      {error && <p className="text-xs text-[#F43F5E]">{error}</p>}
    </div>
  );
}

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}

export function Label({ className, ...props }: LabelProps) {
  return (
    <label
      className={cn("text-sm font-medium text-[#FAFAFA]", className)}
      {...props}
    />
  );
}
