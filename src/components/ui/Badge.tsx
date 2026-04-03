import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "brand" | "accent" | "success" | "warning" | "danger" | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default:  "bg-surface-500 text-text-secondary border-surface-400",
  brand:    "bg-brand-600/20 text-brand-300 border-brand-500/30",
  accent:   "bg-accent-600/20 text-accent-400 border-accent-500/30",
  success:  "bg-emerald-600/20 text-emerald-400 border-emerald-500/30",
  warning:  "bg-amber-600/20 text-amber-400 border-amber-500/30",
  danger:   "bg-red-600/20 text-red-400 border-red-500/30",
  outline:  "bg-transparent text-text-secondary border-surface-400",
};

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
