import Link from "next/link";
import { usePathname } from "next/navigation";
import { MotionProps, animate, motion } from "framer-motion";
import { Menu, X, ShieldCheck, LucideProps } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const LOFTLY_MARK = (
  <svg
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Loftly mark"
  >
    <defs>
      <linearGradient
        id="loftly-gradient"
        x1="0%"
        y1="0%"
        x2="100%"
        y2="100%"
      >
        <stop offset="0%" stopColor="#FAFAFA" />
        <stop offset="100%" stopColor="#A1A1AA" />
      </linearGradient>
    </defs>
    {/* Isometric loft cube - top face */}
    <path
      d="M14 8 L18.5 10.5 L14 13 L9.5 10.5 Z"
      fill="url(#loftly-gradient)"
      stroke="rgba(255,255,255,0.2)"
      strokeWidth="0.75"
    />
    {/* Left face */}
    <path
      d="M9.5 10.5 L14 13 L14 19 L9.5 16.5 Z"
      fill="#121215"
      stroke="rgba(255,255,255,0.14)"
      strokeWidth="0.75"
    />
    {/* Right face */}
    <path
      d="M14 13 L18.5 10.5 L18.5 16.5 L14 19 Z"
      fill="#18181B"
      stroke="rgba(255,255,255,0.14)"
      strokeWidth="0.75"
    />
    {/* Interior shelf lines */}
    <path
      d="M14 13 L14 19 M14 16 L18.5 13.5 M9.5 16.5 L14 14"
      stroke="rgba(255,255,255,0.1)"
      strokeWidth="0.75"
      strokeLinecap="round"
    />
    {/* Bottom base */}
    <path
      d="M9.5 16.5 L14 19 L18.5 16.5 L14 14 Z"
      fill="transparent"
      stroke="rgba(56,189,248,0.15)"
      strokeWidth="0.75"
      strokeDasharray="2 2"
    />
  </svg>
);

const NAV_LINKS = [
  { href: "/", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-[50]">
      <div className="border-b border-[rgba(255,255,255,0.06)] bg-[#09090B]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              {LOFTLY_MARK}
              <span className="font-bold text-xl tracking-tighter text-[#FAFAFA] font-plus-jakarta-sans">
                Loftly
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "text-[#38BDF8]"
                    : "text-[#A1A1AA] hover:text-[#FAFAFA]",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>

          <button
            className="md:hidden p-2 text-[#FAFAFA]"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
