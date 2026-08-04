import React from "react";
import { cn } from "../../lib/utils";

export const Skeleton: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => {
  return (
    <div
      className={cn("animate-pulse bg-gray-200/80 rounded-none", className)}
      {...props}
    />
  );
};

export const ProductCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white border border-gray-200 p-4 space-y-4">
      <Skeleton className="w-full h-64" />
      <Skeleton className="w-2/3 h-4" />
      <Skeleton className="w-1/2 h-3" />
      <div className="flex justify-between items-center pt-2">
        <Skeleton className="w-1/3 h-5" />
        <Skeleton className="w-1/4 h-8" />
      </div>
    </div>
  );
};
