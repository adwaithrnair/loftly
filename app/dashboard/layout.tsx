"use client";

import { usePathname } from "next/navigation";
import { useRouter } from "next/router";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Box, User, ShieldCheck, LogOut, Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/browser";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Box },
  { href: "/warehouse", label: "Warehouse Ops", icon: ShieldCheck },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<{ full_name: string | null; role: string | null } | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(async ({ data }) => {
      if (data.session?.user) {
        const { data: prof } = await supabase
          .from("profiles")
          .select("full_name, role")
          .eq("id", data.session.user.id)
          .single();
        setProfile(prof);
      }
    });
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_OUT") router.replace("/login");
    });
    return () => sub?.subscription.unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/login");
  };

  return (
    <div className="min-h-screen surface-card text-[#FAFAFA]">
      <nav className="fixed inset-y-0 left-0 z-[60] w-64 border-r border-[rgba(255,255,255,0.06)] bg-[#09090B]/90 backdrop-blur-md transform translate-x-full sm:translate-x-0 transition-transform duration-300">
        <div className="flex h-16 items-center justify-between px-6 border-b border-[rgba(255,255,255,0.06)]">
          <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <path d="M14 8 L18.5 10.5 L14 13 L9.5 10.5 Z" fill="#FAFAFA" stroke="rgba(255,255,255,0.2)" strokeWidth="0.75" />
              <path d="M9.5 10.5 L14 13 L14 19 L9.5 16.5 Z" fill="#121215" stroke="rgba(255,255,255,0.14)" strokeWidth="0.75" />
              <path d="M14 13 L18.5 10.5 L18.5 16.5 L14 19 Z" fill="#18181B" stroke="rgba(255,255,255,0.14)" strokeWidth="0.75" />
            </svg>
            <span className="font-bold text-lg tracking-tighter">Loftly</span>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="p-2 text-[#A1A1AA] hover:text-[#FAFAFA]">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-6 space-y-1 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                  active
                    ? "bg-[#121215] text-[#38BDF8]"
                    : "text-[#A1A1AA] hover:bg-[#121215]/50 hover:text-[#FAFAFA]",
                )}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
          <div className="mt-8 pt-6 border-t border-[rgba(255,255,255,0.06)] px-4">
            <p className="text-xs text-[#6B6B80] uppercase tracking-wider mb-3">
              Account
            </p>
            <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#F43F5E] hover:bg-[#F43F5E]/10 transition-colors">
              <LogOut className="w-4 h-4" />
              Sign out
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[55] bg-black/60 sm:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      <div className="flex flex-col lg:pl-64">
        <header className="sticky top-0 z-[40] border-b border-[rgba(255,255,255,0.06)] bg-[#09090B]/80 backdrop-blur-md">
          <div className="flex items-center justify-between px-6 py-4 sm:px-8 lg:px-12">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden p-2 text-[#FAFAFA]"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-lg font-bold tracking-tight">Dashboard</h1>
            </div>
            <div className="flex items-center gap-3">
              {profile && (
                <div className="hidden sm:flex items-center gap-3 px-3 py-1.5 rounded-lg bg-[#121215] border border-[rgba(255,255,255,0.06)]">
                  <span className="text-xs text-[#A1A1AA]">{profile.full_name || "Customer"}</span>
                  <span className="text-[10px] font-mono text-[#38BDF8] uppercase tracking-wider px-1.5 py-0.5 rounded border border-[#38BDF8]/30">
                    {profile.role}
                  </span>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 px-6 sm:px-8 lg:px-12 pb-12">{children}</main>
      </div>
    </div>
  );
}
