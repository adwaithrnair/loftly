"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Link } from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginSchema } from "@/lib/schemas";
import { createClient } from "@/lib/supabase/browser";
import { Loader2, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const supabase = createClient();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: z.infer<typeof loginSchema>) => {
    setError("");
    setLoading(true);
    const { error: err } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    router.replace("/dashboard");
  };

  return (
    <div className="min-h-screen flex flex-col surface-card">
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="w-full max-w-md space-y-8">
          <div className="mx-auto">
            <div className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M14 8 L18.5 10.5 L14 13 L9.5 10.5 Z" fill="#FAFAFA" stroke="rgba(255,255,255,0.2)" strokeWidth="0.75" />
                <path d="M9.5 10.5 L14 13 L14 19 L9.5 16.5 Z" fill="#121215" stroke="rgba(255,255,255,0.14)" strokeWidth="0.75" />
                <path d="M14 13 L18.5 10.5 L18.5 16.5 L14 19 Z" fill="#18181B" stroke="rgba(255,255,255,0.14)" strokeWidth="0.75" />
              </svg>
              <span className="font-bold text-xl tracking-tighter text-[#FAFAFA]">Loftly</span>
            </div>
            <p className="mt-4 text-sm text-[#A1A1AA] text-center">
              Welcome back. Sign in to your storage dashboard.
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            {error && (
              <div className="rounded-lg bg-[#F43F5E]/10 border border-[#F43F5E]/20 px-4 py-3 text-sm text-[#F43F5E]">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Input label="Email" placeholder="name@example.com" type="email" {...form.register("email")} />
              <Input label="Password" type="password" {...form.register("password")} />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null} Sign in
            </Button>
          </form>

          <p className="text-center text-sm text-[#A1A1AA]">
            Don't have an account?{" "}
            <Link href="/signup" className="text-[#38BDF8] hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
