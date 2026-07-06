import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

/* ============================================================
   Button — proof-of-concept token consumer
   Uses only design tokens via Tailwind classes.
   No hardcoded colors.
   ============================================================ */

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-primary text-primary-foreground",
    "hover:brightness-110",
    // Glow in dark mode only (CSS class conditionally applied via globals)
    "dark:shadow-[0_0_20px_0_hsl(var(--primary)/0.3)]",
    "dark:hover:shadow-[0_0_28px_0_hsl(var(--primary)/0.45)]",
  ].join(" "),

  secondary: [
    "bg-transparent text-foreground",
    "border border-border",
    "hover:bg-surface-hover",
  ].join(" "),

  ghost: [
    "bg-transparent text-muted-foreground",
    "hover:text-foreground hover:bg-surface-hover",
  ].join(" "),

  danger: [
    "bg-danger/10 text-danger",
    "border border-danger/30",
    "hover:bg-danger/20",
  ].join(" "),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-8  px-3  text-sm  gap-1.5",
  md: "h-10 px-4  text-sm  gap-2",
  lg: "h-12 px-6  text-base gap-2.5",
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={cn(
        // Base
        "inline-flex items-center justify-center font-medium",
        "rounded-[var(--radius-md)]",
        "transition-all duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-[hsl(var(--ring)/0.6)] focus-visible:ring-offset-2",
        "focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-40",
        "select-none cursor-pointer",
        // Variant + size
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <span
            className="size-4 rounded-full border-2 border-current border-t-transparent animate-spin"
            aria-hidden
          />
          <span className="sr-only">Loading…</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
