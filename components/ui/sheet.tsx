"use client";

import * as React from "react";
import { AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export function Sheet({ open, onOpenChange, title, description, children }: SheetProps) {
  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    onOpenChange(false);
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
      >
        <div
          className="fixed right-0 top-0 h-full w-full sm:w-[480px] max-w-full surface-elevated border-l border-[rgba(255,255,255,0.08)] shadow-2xl flex flex-col z-[101] transition-all duration-300 ease-out"
          style={{
            transform: open ? "translateX(0)" : "translateX(100%)",
            opacity: open ? 1 : 0,
          }}
        >
          <div className="flex items-center justify-between p-6 border-b border-[rgba(255,255,255,0.08)]">
            <div>
              {title && (
                <h2 className="text-lg font-semibold text-[#FAFAFA] tracking-tight">
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-sm text-[#A1A1AA] mt-1">{description}</p>
              )}
            </div>
            <Button variant="ghost" size="sm" onClick={handleClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">{children}</div>
        </div>
      </div>
    </AnimatePresence>
  );
}
