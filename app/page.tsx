import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Box, Truck, Sparkles, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/sections/navbar";
import { LOFTLY_MARK } from "@/components/sections/navbar";
import { Navbar } from "@/components/sections/navbar";

const steps = [
  {
    number: "01",
    title: "You Pack",
    description:
      "Fill your boxes with clothes, books, kitchenware — anything taking up space in your flat.",
    icon: Box,
    accent: "cyan",
  },
  {
    number: "02",
    title: "We Pick Up",
    description:
      "Schedule a pickup from your doorstep across Indian cities. We collect at your chosen time slot.",
    icon: Truck,
    accent: "amber",
  },
  {
    number: "03",
    title: "Photographed",
    description:
      "Warehouse staff catalog every item with real photos in your digital inventory.",
    icon: Sparkles,
    accent: "emerald",
  },
  {
    number: "04",
    title: "Stored Safely",
    description:
      "Your boxes live in our secure warehouse at ₹500/box/month. Request return delivery anytime.",
    icon: ShieldCheck,
    accent: "rose",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col text-[#FAFAFA]">
      <Navbar />

      <main className="flex-1 relative overflow-hidden">
        {/* Hero */}
        <section className="relative pt-24 pb-32 lg:pt-36 lg:pb-40 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              className="text-5xl md:text-7xl font-bold tracking-tighter text-[#FAFAFA] leading-[1.1] mb-6 text-balance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              Your stuff,<br />
              out of your flat.
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-[#A1A1AA] mb-10 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            >
              On-demand personal storage and digital inventory for homes across
              India. Pack, we pick up, photograph, store safely.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
            >
              <Button size="lg" asChild>
                <Link href="/signup">Get Started — Free</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/login">Sign in</Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Pricing band */}
        <section className="bg-[#121215] border-y border-[rgba(255,255,255,0.06)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-xl font-bold text-[#FAFAFA] mb-2">
                  Transparent pricing
                </h3>
                <p className="text-[#A1A1AA]">
                  One flat rate per box, per month. No hidden fees.
                </p>
              </div>
              <div className="flex items-baseline gap-4 md:ml-auto">
                <span className="text-3xl font-bold text-[#FAFAFA] mono">
                  ₹500
                </span>
                <span className="text-sm text-[#A1A1AA]">/ box / month</span>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tighter text-[#FAFAFA] mb-4">
                How Loftly works
              </h2>
              <p className="text-[#A1A1AA] max-w-xl mx-auto">
                From your doorstep to the warehouse, tracked at every step.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, i) => (
                <motion.div
                  key={step.number}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    transition: { type: "spring", stiffness: 400, damping: 32 },
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  viewport={{ once: true }}
                  className="group relative surface-card border-card rounded-xl p-6"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 flex-shrink-0 border border-[rgba(255,255,255,0.08)]">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-[#A1A1AA] uppercase tracking-wider mb-3 block">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-bold text-[#FAFAFA] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">
                    {step.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[rgba(255,255,255,0.06)] bg-[#09090B] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {LOFTLY_MARK}
            <span className="font-bold text-lg tracking-tighter text-[#FAFAFA] font-plus-jakarta-sans">
              Loftly
            </span>
          </div>
          <p className="text-xs text-[#6B6B80]">
            Too much stuff? Give it room to breathe. On-demand personal storage
            in India.
          </p>
          <div className="flex items-center gap-6 text-xs text-[#6B6B80]">
            <span>© 2026 Loftly</span>
            <span>•</span>
            <a href="/" className="hover:text-[#FAFAFA] transition-colors">
              Privacy
            </a>
            <a href="/" className="hover:text-[#FAFAFA] transition-colors">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
