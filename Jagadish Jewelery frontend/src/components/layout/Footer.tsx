import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Award, HeartHandshake, Instagram, Facebook } from "lucide-react";
import { JJEmblemIcon } from "../common/JJLogo";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1E1E1E] text-white pt-16 pb-12 border-t-2 border-[#D4AF37]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gray-800">
          {/* Brand & Story */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <JJEmblemIcon size="md" />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-serif font-bold text-2xl tracking-wider text-white">JAGADISH</span>
                </div>
                <span className="text-[10px] tracking-[0.2em] text-[#D4AF37] font-semibold block mt-0.5">
                  JJ JEWELLERS • ESTD 1982
                </span>
              </div>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Serving royal families and connoisseurs of fine craftsmanship since 1982. Every piece in our catalogue represents uncompromised purity, heritage Nakashi carving, and GIA-certified diamond perfection.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-[#D4AF37] hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-300 hover:bg-[#D4AF37] hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Catalogue Navigation */}
          <div>
            <h4 className="font-serif font-bold text-[#D4AF37] uppercase tracking-widest text-xs mb-4">
              Catalogue Galleries
            </h4>
            <ul className="space-y-2.5 text-xs text-gray-300 font-sans">
              <li><Link to="/products?category=cat-necklaces" className="hover:text-[#D4AF37] transition-colors">Antique Temple Harams</Link></li>
              <li><Link to="/products?category=cat-bridal" className="hover:text-[#D4AF37] transition-colors">Royal Bridal Sets</Link></li>
              <li><Link to="/products?category=cat-rings" className="hover:text-[#D4AF37] transition-colors">GIA Solitaire Rings</Link></li>
              <li><Link to="/products?category=cat-bangles" className="hover:text-[#D4AF37] transition-colors">22K Gold Kadas & Bangles</Link></li>
              <li><Link to="/products?category=cat-earrings" className="hover:text-[#D4AF37] transition-colors">Heritage Jhumka Earrings</Link></li>
              <li><Link to="/products?category=cat-mangalsutra" className="hover:text-[#D4AF37] transition-colors">Contemporary Mangalsutras</Link></li>
            </ul>
          </div>

          {/* Showroom Location & Contact */}
          <div>
            <h4 className="font-serif font-bold text-[#D4AF37] uppercase tracking-widest text-xs mb-4">
              Flagship Showroom
            </h4>
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <p className="leading-relaxed">104 Heritage Jewel Plaza, M.G. Road, Fort, Mumbai - 400001</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <p>+91 22 2847 9000 / +91 98200 12345</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <p>concierge@jagadishjewellers.com</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <p className="leading-relaxed">Mon - Sat: 10:30 AM - 8:30 PM | Sun: 11 AM - 6 PM</p>
              </div>
            </div>
          </div>

          {/* Trust Guarantees */}
          <div>
            <h4 className="font-serif font-bold text-[#D4AF37] uppercase tracking-widest text-xs mb-4">
              Purity Assurance
            </h4>
            <div className="space-y-3 text-xs text-gray-300">
              <div className="flex items-center gap-2.5 p-2 bg-gray-900 border border-gray-800">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <div>
                  <p className="font-semibold text-white">100% BIS Hallmarked</p>
                  <p className="text-[10px] text-gray-400">Guaranteed 916 / 750 Gold Standard</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-2 bg-gray-900 border border-gray-800">
                <Award className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <div>
                  <p className="font-semibold text-white">GIA & IGI Certified</p>
                  <p className="text-[10px] text-gray-400">Natural Conflict-Free Diamonds</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5 p-2 bg-gray-900 border border-gray-800">
                <HeartHandshake className="w-5 h-5 text-[#D4AF37] shrink-0" />
                <div>
                  <p className="font-semibold text-white">Lifetime Buyback Guarantee</p>
                  <p className="text-[10px] text-gray-400">Transparent Exchange & Valuation</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Jagadish Jewellers. All rights reserved. Catalogue website only — non e-commerce.</p>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-[#D4AF37]">Privacy Policy</Link>
            <Link to="/about" className="hover:text-[#D4AF37]">Certification Guarantee</Link>
            <Link to="/admin/login" className="hover:text-[#D4AF37]">Staff Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
