import React from "react";
import { cn } from "../../lib/utils";

export const Table: React.FC<React.TableHTMLAttributes<HTMLTableElement>> = ({
  children,
  className,
  ...props
}) => (
  <div className="w-full overflow-x-auto border border-gray-200">
    <table className={cn("w-full text-left text-sm text-gray-700 border-collapse", className)} {...props}>
      {children}
    </table>
  </div>
);

export const TableHeader: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({
  children,
  className,
  ...props
}) => (
  <thead className={cn("bg-[#FAF9F6] border-b border-gray-200 text-xs font-semibold text-[#1E1E1E] uppercase tracking-wider", className)} {...props}>
    {children}
  </thead>
);

export const TableBody: React.FC<React.HTMLAttributes<HTMLTableSectionElement>> = ({
  children,
  className,
  ...props
}) => (
  <tbody className={cn("divide-y divide-gray-100 bg-white", className)} {...props}>
    {children}
  </tbody>
);

export const TableRow: React.FC<React.HTMLAttributes<HTMLTableRowElement>> = ({
  children,
  className,
  ...props
}) => (
  <tr className={cn("hover:bg-[#FAF9F6] transition-colors duration-150", className)} {...props}>
    {children}
  </tr>
);

export const TableHead: React.FC<React.ThHTMLAttributes<HTMLTableCellElement>> = ({
  children,
  className,
  ...props
}) => (
  <th className={cn("px-4 py-3.5 font-semibold text-[#1E1E1E]", className)} {...props}>
    {children}
  </th>
);

export const TableCell: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>> = ({
  children,
  className,
  ...props
}) => (
  <px-4 className={cn("px-4 py-3.5 align-middle text-xs text-gray-700", className)} {...props}>
    {children}
  </px-4>
);
