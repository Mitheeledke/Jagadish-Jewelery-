import React, { useState } from "react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import { LogOut, Menu, ExternalLink, Bell } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";

export const AdminLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.info("Logged Out", "You have been logged out of the admin portal.");
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen flex bg-[#FAF9F6] text-[#1E1E1E]">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block h-screen sticky top-0">
        <Sidebar />
      </div>

      {/* Mobile Drawer Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/60" onClick={() => setSidebarOpen(false)} />
          <div className="relative z-10 h-full w-64 bg-[#1E1E1E]">
            <Sidebar onClose={() => setSidebarOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header Bar */}
        <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-gray-700 hover:text-[#D4AF37]"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="hidden sm:block">
              <span className="text-xs text-gray-500 font-medium">Logged in as</span>
              <h4 className="text-sm font-bold text-[#1E1E1E]">{user?.name}</h4>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 p-2 bg-[#F9F5E8] border border-[#D4AF37]/30 text-[11px] text-[#997508] font-medium hidden md:flex">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Live System Sync Active</span>
            </div>

            <Link
              to="/"
              target="_blank"
              className="hidden sm:flex items-center gap-1.5 text-xs text-gray-600 hover:text-[#D4AF37] font-medium"
            >
              <span>Catalogue Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase text-red-600 hover:bg-red-50 border border-red-200 transition-colors"
              title="Logout session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Page Content View */}
        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
