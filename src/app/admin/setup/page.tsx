"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import {
  FiUser, FiMail, FiLock, FiEye, FiEyeOff,
  FiShield, FiCheck, FiAlertTriangle,
} from "react-icons/fi";

// Client-side schema — mirrors the server schema (without the DB-level uniqueness check)
const setupSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name must be under 100 characters"),
    email: z.string().email("Please enter a valid email address").max(254),
    password: z
      .string()
      .min(10, "Password must be at least 10 characters")
      .max(128)
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/,
        "Must contain uppercase, lowercase, a number, and a special character"
      ),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type SetupFormData = z.infer<typeof setupSchema>;

type PageState = "checking" | "available" | "unavailable" | "success";

function PasswordStrengthBar({ password }: { password: string }) {
  const checks = [
    { label: "10+ characters",   pass: password.length >= 10 },
    { label: "Uppercase letter", pass: /[A-Z]/.test(password) },
    { label: "Lowercase letter", pass: /[a-z]/.test(password) },
    { label: "Number",           pass: /\d/.test(password) },
    { label: "Special character",pass: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) },
  ];

  const score = checks.filter((c) => c.pass).length;
  const colours = ["", "bg-red-500", "bg-orange-500", "bg-amber-500", "bg-lime-500", "bg-emerald-500"];
  const labels  = ["", "Very weak", "Weak", "Fair", "Strong", "Very strong"];

  if (!password) return null;

  return (
    <div className="mt-2 space-y-2">
      {/* Strength bar */}
      <div className="flex gap-1" aria-label={`Password strength: ${labels[score]}`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-colors duration-200 ${
              i < score ? colours[score] : "bg-surface-500"
            }`}
          />
        ))}
      </div>
      <p className={`text-xs font-medium ${score >= 4 ? "text-emerald-400" : score >= 3 ? "text-amber-400" : "text-red-400"}`}>
        {labels[score]}
      </p>
      {/* Criteria checklist */}
      <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
        {checks.map(({ label, pass }) => (
          <li key={label} className={`flex items-center gap-1.5 text-xs ${pass ? "text-emerald-400" : "text-text-muted"}`}>
            <FiCheck className={`w-3 h-3 ${pass ? "opacity-100" : "opacity-30"}`} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AdminSetupPage() {
  const router  = useRouter();
  const [state, setState]             = useState<PageState>("checking");
  const [showPassword, setShowPassword]       = useState(false);
  const [showConfirm,  setShowConfirm]         = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SetupFormData>({ resolver: zodResolver(setupSchema) });

  const passwordValue = watch("password") ?? "";

  // On mount, check if setup is still available
  useEffect(() => {
    fetch("/api/admin/setup")
      .then((r) => r.json())
      .then((j) => {
        setState(j.data?.setupRequired === true ? "available" : "unavailable");
      })
      .catch(() => setState("unavailable"));
  }, []);

  const onSubmit = async (data: SetupFormData) => {
    try {
      const res  = await fetch("/api/admin/setup", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) throw new Error(json.error ?? "Setup failed.");

      setState("success");
      toast.success("Admin account created!");
      setTimeout(() => router.push("/admin/login"), 2500);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Setup failed. Please try again.");
    }
  };

  // ── Checking ──────────────────────────────────────────────────────
  if (state === "checking") {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-hero">
        <span className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // ── Already set up ────────────────────────────────────────────────
  if (state === "unavailable") {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-hero px-4">
        <div className="w-full max-w-sm text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/30 mb-5">
            <FiAlertTriangle className="w-7 h-7 text-amber-400" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-text-primary mb-3">Setup Unavailable</h1>
          <p className="text-sm text-text-secondary leading-relaxed mb-6">
            An admin account already exists. This registration page is disabled once
            setup has been completed.
          </p>
          <Button
            variant="outline"
            className="w-full justify-center"
            onClick={() => router.push("/admin/login")}
          >
            Go to Login
          </Button>
        </div>
      </div>
    );
  }

  // ── Success ───────────────────────────────────────────────────────
  if (state === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-hero px-4">
        <div className="w-full max-w-sm text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 mb-5">
            <FiCheck className="w-7 h-7 text-emerald-400" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold text-text-primary mb-3">Account Created!</h1>
          <p className="text-sm text-text-secondary leading-relaxed mb-2">
            Your admin account has been created. This setup page is now permanently disabled.
          </p>
          <p className="text-xs text-text-muted">Redirecting to login…</p>
        </div>
      </div>
    );
  }

  // ── Registration form ─────────────────────────────────────────────
  return (
    <div className="min-h-screen flex items-center justify-center gradient-hero px-4 py-12">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-600 shadow-lg shadow-brand-900/50 mb-4">
            <svg width="20" height="20" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 12L5 4L8 9L11 6L14 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-text-primary">MCODev Admin Setup</h1>
          <p className="text-sm text-text-secondary mt-1">Create your administrator account</p>
        </div>

        {/* One-time notice */}
        <div className="flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/8 px-4 py-3 mb-6">
          <FiShield className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs text-amber-300 leading-relaxed">
            This page is available <strong>one time only</strong>. Once your account is
            created it will be permanently disabled. Store your credentials securely.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Admin account setup form"
          className="glass rounded-2xl p-7 space-y-5"
        >
          {/* Name */}
          <Input
            {...register("name")}
            label="Full Name"
            placeholder="Your name"
            required
            error={errors.name?.message}
            autoComplete="name"
            leftIcon={<FiUser className="w-4 h-4" aria-hidden="true" />}
          />

          {/* Email */}
          <Input
            {...register("email")}
            type="email"
            label="Email Address"
            placeholder="admin@example.com"
            required
            error={errors.email?.message}
            autoComplete="email"
            leftIcon={<FiMail className="w-4 h-4" aria-hidden="true" />}
          />

          {/* Password */}
          <div className="space-y-1.5">
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              label="Password"
              placeholder="Create a strong password"
              required
              error={errors.password?.message}
              autoComplete="new-password"
              leftIcon={<FiLock className="w-4 h-4" aria-hidden="true" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-text-muted hover:text-text-secondary transition-colors focus-visible:outline-none"
                >
                  {showPassword
                    ? <FiEyeOff className="w-4 h-4" aria-hidden="true" />
                    : <FiEye   className="w-4 h-4" aria-hidden="true" />}
                </button>
              }
            />
            <PasswordStrengthBar password={passwordValue} />
          </div>

          {/* Confirm Password */}
          <Input
            {...register("confirmPassword")}
            type={showConfirm ? "text" : "password"}
            label="Confirm Password"
            placeholder="Repeat your password"
            required
            error={errors.confirmPassword?.message}
            autoComplete="new-password"
            leftIcon={<FiLock className="w-4 h-4" aria-hidden="true" />}
            rightIcon={
              <button
                type="button"
                onClick={() => setShowConfirm((s) => !s)}
                aria-label={showConfirm ? "Hide password" : "Show password"}
                className="text-text-muted hover:text-text-secondary transition-colors focus-visible:outline-none"
              >
                {showConfirm
                  ? <FiEyeOff className="w-4 h-4" aria-hidden="true" />
                  : <FiEye   className="w-4 h-4" aria-hidden="true" />}
              </button>
            }
          />

          <Button
            type="submit"
            size="lg"
            loading={isSubmitting}
            className="w-full justify-center"
          >
            {isSubmitting ? "Creating account…" : "Create Admin Account"}
          </Button>
        </form>

        <p className="text-center text-xs text-text-muted mt-5">
          Already have an account?{" "}
          <a href="/admin/login" className="text-brand-400 hover:text-brand-300 transition-colors">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
