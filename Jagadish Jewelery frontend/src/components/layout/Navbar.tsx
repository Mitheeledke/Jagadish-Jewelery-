import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Sparkles, Camera, Search, User, Menu, X, PhoneCall } from "lucide-react";
import { Button } from "../ui/Button";
import { JJEmblemIcon } from "../common/JJLogo";

interface NavbarProps {
  onOpenConcierge: () => void;
  onOpenVisualSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConcierge, onOpenVisualSearch }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Catalogue", href: "/products" },
    { label: "About Heritage", href: "/about" },
    { label: "Showroom Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo - JJ Royal Gold Edition */}
          <Link to="/" className="flex items-center gap-3 group">
            <JJEmblemIcon size="md" />
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif font-extrabold text-xl sm:text-2xl tracking-tight text-[#1E1E1E] block leading-none">
                  JAGADISH
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-[10px] tracking-[0.22em] text-[#997508] uppercase font-bold block">
                  JEWELLERS • 2000
                </span>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-[#1E1E1E]">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`relative py-1 transition-colors hover:text-[#D4AF37] ${
                    isActive ? "text-[#D4AF37] font-bold" : ""
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#D4AF37]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Search Input Bar */}
            <form onSubmit={handleSearchSubmit} className="relative w-48 xl:w-60">
              <input
                type="text"
                placeholder="Search catalogue..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#FAF9F6] border border-gray-300 text-xs pl-8 pr-3 py-2 focus:outline-none focus:border-[#D4AF37] focus:bg-white"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </form>

            {/* Visual Search AI */}
            <button
              onClick={onOpenVisualSearch}
              className="p-2 border border-gray-200 text-gray-700 hover:text-[#D4AF37] hover:border-[#D4AF37] hover:bg-[#F9F5E8] transition-all"
              title="Visual Style Finder (Gemini Vision)"
            >
              <Camera className="w-4 h-4" />
            </button>

            {/* AI Concierge Trigger */}
            <Button
              variant="gold"
              size="sm"
              onClick={onOpenConcierge}
              leftIcon={<Sparkles className="w-3.5 h-3.5" />}
            >
              AI Concierge
            </Button>

            {/* Admin Portal Gateway */}
            <Link
              to="/admin/login"
              className="p-2 text-gray-500 hover:text-[#1E1E1E] transition-colors"
              title="Admin Staff Portal"
            >
              <User className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenConcierge}
              className="p-2 bg-[#F9F5E8] text-[#997508] border border-[#D4AF37]/50"
              title="AI Concierge"
            >
              <Sparkles className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#1E1E1E] hover:text-[#D4AF37]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-4 pt-4 pb-6 space-y-4 animate-in slide-in-from-top-2">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              placeholder="Search necklace, ring, bangle..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#FAF9F6] border border-gray-300 text-xs pl-9 pr-3 py-2.5"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </form>

          <nav className="flex flex-col gap-2 border-y border-gray-100 py-3 text-sm font-semibold uppercase text-[#1E1E1E]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#D4AF37]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-2 pt-2">
            <Button variant="gold" onClick={() => { setMobileMenuOpen(false); onOpenConcierge(); }} leftIcon={<Sparkles className="w-4 h-4" />}>
              Royal AI Concierge
            </Button>
            <Button variant="outline" onClick={() => { setMobileMenuOpen(false); onOpenVisualSearch(); }} leftIcon={<Camera className="w-4 h-4" />}>
              Visual Jewellery Finder
            </Button>
            <Link
              to="/admin/login"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center text-xs text-gray-500 py-2 hover:underline"
            >
              Admin Staff Portal Login
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
