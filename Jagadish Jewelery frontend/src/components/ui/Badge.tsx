import React from "react";
import { cn } from "../../lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "gold" | "dark" | "outline" | "success" | "warning" | "danger" | "silver";
  size?: "sm" | "md";
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className,
  variant = "gold",
  size = "md",
  ...props
}) => {
  const base = "inline-flex items-center justify-center font-medium uppercase tracking-wider transition-colors";

  const variants = {
    gold: "bg-[#F9F5E8] text-[#997508] border border-[#D4AF37]/40",
    dark: "bg-[#1E1E1E] text-white border border-[#27272A]",
    outline: "border border-gray-300 text-gray-700 bg-transparent",
    success: "bg-emerald-50 text-emerald-700 border border-emerald-300",
    warning: "bg-amber-50 text-amber-700 border border-amber-300",
    danger: "bg-red-50 text-red-700 border border-red-300",
    silver: "bg-slate-100 text-slate-700 border border-slate-300",
  };

  const sizes = {
    sm: "text-[10px] px-2 py-0.5",
    md: "text-[11px] px-2.5 py-1",
  };

  return (
    <span className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </span>
  );
};
