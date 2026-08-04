import React from "react";
import { Gem } from "lucide-react";
import { Button } from "./Button";
import { cn } from "../../lib/utils";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  actionLabel,
  onAction,
  icon,
  className,
}) => {
  return (
    <div className={cn("flex flex-col items-center justify-center p-12 text-center bg-[#FAF9F6] border border-dashed border-gray-300 my-6", className)}>
      <div className="w-16 h-16 rounded-full bg-[#F9F5E8] flex items-center justify-center text-[#D4AF37] mb-4 shadow-sm border border-[#D4AF37]/30">
        {icon || <Gem className="w-8 h-8" />}
      </div>
      <h3 className="text-lg font-serif font-bold text-[#1E1E1E] mb-1">{title}</h3>
      <p className="text-xs text-gray-500 max-w-md leading-relaxed mb-6">{description}</p>
      {actionLabel && onAction && (
        <Button variant="gold" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
};
