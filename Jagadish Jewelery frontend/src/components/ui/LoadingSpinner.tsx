import React from "react";
import { cn } from "../../lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "md",
  label = "Loading royal catalogue...",
  className,
}) => {
  const sizeMap = {
    sm: "w-5 h-5 border-2",
    md: "w-8 h-8 border-2",
    lg: "w-12 h-12 border-3",
  };

  return (
    <div className={cn("flex flex-col items-center justify-center p-8 gap-3 text-center", className)}>
      <div className={cn("animate-spin rounded-full border-t-[#D4AF37] border-r-transparent border-b-[#D4AF37] border-l-transparent", sizeMap[size])} />
      {label && <p className="text-xs tracking-widest text-[#997508] uppercase font-medium">{label}</p>}
    </div>
  );
};
