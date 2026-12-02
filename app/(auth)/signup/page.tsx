"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Link } from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signupSchema } from "@/lib/schemas";
import { createClient } from "@/lib/supabase/browser";
import { Loader2, Mail, Lock, User } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const supabase = createClient();

  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: { email: "", password: "", full_name: "", phone: "" },
  });

  const onSubmit = async (data: z.infer<typeof signupSchema>) => {
    setError("");
    setLoading(true);
    const { error: err, data: authData } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: { full_name: data.full_name, phone: data.phone },
      },
    });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    if (authData?.user) {
      router.replace("/dashboard");
    } else {
      setError("Unable to create account. Please try again.");
    }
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
              Create your account to start storing.
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            {error && (
              <div className="rounded-lg bg-[#F43F5E]/10 border border-[#F43F5E]/20 px-4 py-3 text-sm text-[#F43F5E]">
                {error}
              </div>
            )}
            <Input label="Full name" placeholder="Rahul Sharma" {...form.register("full_name")} />
            <Input label="Email" placeholder="rahul@example.com" type="email" {...form.register("email")} />
            <Input label="Phone (India)" placeholder="+91 98765 43210" {...form.register("phone")} />
            <Input label="Password" type="password" {...form.register("password")} />
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null} Create account
            </Button>
          </form>

          <p className="text-center text-sm text-[#A1A1AA]">
            Already have an account?{" "}
            <Link href="/login" className="text-[#38BDF8] hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
