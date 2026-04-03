"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size    = "sm" | "md" | "lg" | "xl";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  asChild?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-900/40 hover:shadow-brand-600/30 border border-brand-500/20",
  secondary:
    "bg-surface-600 hover:bg-surface-500 text-text-primary border border-white/10 hover:border-white/20",
  ghost:
    "text-text-secondary hover:text-text-primary hover:bg-surface-600/50",
  outline:
    "border border-brand-500/40 text-brand-400 hover:bg-brand-600/10 hover:border-brand-400",
  danger:
    "bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 hover:border-red-400/50",
};

const sizeClasses: Record<Size, string> = {
  sm:  "h-8  px-3  text-sm  gap-1.5",
  md:  "h-10 px-5  text-sm  gap-2",
  lg:  "h-12 px-6  text-base gap-2.5",
  xl:  "h-14 px-8  text-lg  gap-3",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      leftIcon,
      rightIcon,
      disabled,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-semibold",
          "transition-all duration-200 focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-900",
          "disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",
          "select-none",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {loading ? (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : (
          leftIcon
        )}
        {children}
        {!loading && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
