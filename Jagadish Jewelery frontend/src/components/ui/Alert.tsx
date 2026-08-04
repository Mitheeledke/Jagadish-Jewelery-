import React from "react";
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from "lucide-react";
import { cn } from "../../lib/utils";

interface AlertProps {
  type?: "info" | "success" | "warning" | "error" | "gold";
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({
  type = "gold",
  title,
  children,
  className,
}) => {
  const styles = {
    gold: "bg-[#F9F5E8] border-[#D4AF37]/50 text-[#1E1E1E]",
    info: "bg-blue-50 border-blue-300 text-blue-900",
    success: "bg-emerald-50 border-emerald-300 text-emerald-900",
    warning: "bg-amber-50 border-amber-300 text-amber-900",
    error: "bg-red-50 border-red-300 text-red-900",
  };

  const icons = {
    gold: <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />,
    info: <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />,
    success: <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />,
    error: <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />,
  };

  return (
    <div className={cn("flex gap-3 p-4 border text-xs leading-relaxed", styles[type], className)}>
      {icons[type]}
      <div className="flex-1">
        {title && <h5 className="font-semibold text-sm mb-0.5">{title}</h5>}
        <div>{children}</div>
      </div>
    </div>
  );
};
