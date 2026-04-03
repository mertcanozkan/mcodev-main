"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { adminLoginSchema, type AdminLoginInput } from "@/lib/validation";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { FiLock, FiMail, FiEye, FiEyeOff } from "react-icons/fi";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AdminLoginInput>({
    resolver: zodResolver(adminLoginSchema),
  });

  const onSubmit = async (data: AdminLoginInput) => {
    try {
      const res  = await fetch("/api/admin/auth", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Login failed.");
      toast.success(`Welcome back, ${json.data?.name ?? "Admin"}!`);
      router.push("/admin");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center gradient-hero px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-600 shadow-lg shadow-brand-900/50 mb-4">
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 12L5 4L8 9L11 6L14 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-text-primary">MCODev Admin</h1>
          <p className="text-sm text-text-secondary mt-1">Sign in to your dashboard</p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Admin login form"
          className="glass rounded-2xl p-7 space-y-5"
        >
          <Input
            {...register("email")}
            type="email"
            label="Email Address"
            placeholder="admin@mcodev.co.uk"
            required
            error={errors.email?.message}
            autoComplete="email"
            leftIcon={<FiMail className="w-4 h-4" aria-hidden="true" />}
          />

          <div className="relative">
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="••••••••"
              required
              error={errors.password?.message}
              autoComplete="current-password"
              leftIcon={<FiLock className="w-4 h-4" aria-hidden="true" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-text-muted hover:text-text-secondary transition-colors"
                >
                  {showPassword ? (
                    <FiEyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <FiEye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              }
            />
          </div>

          <Button
            type="submit"
            size="lg"
            loading={isSubmitting}
            className="w-full justify-center"
          >
            Sign In
          </Button>
        </form>

        <p className="text-center text-xs text-text-muted mt-6">
          <a href="/" className="hover:text-text-secondary transition-colors">
            ← Back to website
          </a>
        </p>
      </div>
    </div>
  );
}
