import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Gem,
  Layers,
  CircleDollarSign,
  Store,
  Users,
  History,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Badge } from "../ui/Badge";

export const Sidebar: React.FC<{ isOpen?: boolean; onClose?: () => void }> = () => {
  const location = useLocation();
  const { user } = useAuth();

  const menuItems = [
    { label: "Dashboard", href: "/admin/dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { label: "Product Management", href: "/admin/products", icon: <Gem className="w-4 h-4" /> },
    { label: "Category Management", href: "/admin/categories", icon: <Layers className="w-4 h-4" /> },
    { label: "Pricing & Rates", href: "/admin/pricing", icon: <CircleDollarSign className="w-4 h-4" /> },
    { label: "Shop Information", href: "/admin/shop-info", icon: <Store className="w-4 h-4" /> },
    { label: "Admin Management", href: "/admin/admins", icon: <Users className="w-4 h-4" /> },
    { label: "Activity Logs", href: "/admin/activity-logs", icon: <History className="w-4 h-4" /> },
  ];

  return (
    <aside className="w-64 bg-[#1E1E1E] text-white flex flex-col h-full border-r border-[#27272A] shrink-0">
      {/* Brand Header */}
      <div className="p-6 border-b border-[#27272A] flex items-center gap-3">
        <div className="w-9 h-9 bg-[#D4AF37] text-white flex items-center justify-center font-bold">
          <Gem className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-serif font-bold text-lg text-white leading-tight">JAGADISH</h2>
          <span className="text-[10px] text-[#D4AF37] tracking-widest uppercase font-semibold">ADMIN PORTAL</span>
        </div>
      </div>

      {/* Admin User Profile Quick Summary */}
      <div className="p-4 mx-4 my-4 bg-[#27272A] rounded-none border border-gray-800 flex items-center gap-3">
        <img src={user?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"} alt={user?.name} className="w-9 h-9 rounded-full object-cover border border-[#D4AF37]" />
        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-semibold text-white truncate">{user?.name || "Admin Staff"}</h4>
          <Badge variant="gold" size="sm" className="mt-1 text-[9px]">
            {user?.role?.replace("_", " ") || "SUPER ADMIN"}
          </Badge>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center justify-between px-3.5 py-3 text-xs font-medium transition-all duration-150 ${
                isActive
                  ? "bg-[#D4AF37] text-white shadow-md shadow-[#D4AF37]/20 font-bold"
                  : "text-gray-300 hover:bg-[#27272A] hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                {item.icon}
                <span>{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer Link to Public Site */}
      <div className="p-4 border-t border-[#27272A]">
        <Link
          to="/"
          target="_blank"
          className="flex items-center justify-center gap-2 w-full py-2.5 text-xs text-[#D4AF37] border border-[#D4AF37]/40 hover:bg-[#D4AF37] hover:text-white transition-colors uppercase font-medium tracking-wider"
        >
          <span>View Public Store</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>
    </aside>
  );
};
