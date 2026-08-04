import React from "react";
import { cn } from "../../lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  bordered?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hoverEffect = true,
  bordered = true,
  ...props
}) => {
  return (
    <div
      className={cn(
        "bg-white transition-all duration-300 relative overflow-hidden",
        bordered && "border border-gray-200",
        hoverEffect && "hover:border-[#D4AF37]/60 hover:shadow-xl hover:shadow-[#D4AF37]/5 hover:-translate-y-1",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
