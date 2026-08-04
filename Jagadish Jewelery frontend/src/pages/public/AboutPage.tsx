import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Award, HeartHandshake, Sparkles, Gem, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { Breadcrumb } from "../../components/ui/Breadcrumb";

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-16">
      <Breadcrumb items={[{ label: "About Our Heritage" }]} />

      {/* Hero Banner */}
      <section className="relative bg-[#1E1E1E] text-white p-10 md:p-16 border-2 border-[#D4AF37] overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D4AF37]/20 border border-[#D4AF37] text-[#D4AF37] text-xs font-semibold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Heritage Since 1982</span>
          </div>
          <h1 className="font-serif font-bold text-3xl sm:text-5xl leading-tight">
            The Royal Legacy of Jagadish Jewellers
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            For over four decades, Jagadish Jewellers has defined the epitome of Indian fine jewellery design, preserving ancient Nakashi goldsmithing and sourcing conflict-free certified solitaires.
          </p>
        </div>
      </section>

      {/* Craftsmanship Methodology */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-semibold text-[#997508] uppercase tracking-widest">Artisanal Precision</span>
          <h2 className="font-serif font-bold text-3xl text-[#1E1E1E]">Our 5-Stage Craftsmanship Process</h2>
          <p className="text-xs text-gray-500">How every master jewel is brought to life by master artisans</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {[
            { step: "01", title: "Royal Blueprint", desc: "Hand-sketched design by royal motif historians." },
            { step: "02", title: "Gold Smelting", desc: "916 Hallmarked 22K gold alloy preparation." },
            { step: "03", title: "Nakashi Relief", desc: "Ancestral hand carving of temple & floral motifs." },
            { step: "04", title: "Polki Setting", desc: "Traditional foil setting for uncut diamonds & rubies." },
            { step: "05", title: "Purity Testing", desc: "XRF Karatometer audit before showroom display." },
          ].map((item) => (
            <div key={item.step} className="bg-[#FAF9F6] border border-gray-200 p-5 space-y-2 relative">
              <span className="text-2xl font-serif font-bold text-[#D4AF37] block">{item.step}</span>
              <h4 className="font-serif font-bold text-sm text-[#1E1E1E]">{item.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust & Certifications */}
      <section className="bg-[#FAF9F6] border border-gray-200 p-8 md:p-12 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-1">
          <h3 className="font-serif font-bold text-2xl text-[#1E1E1E]">Uncompromised Purity Guarantees</h3>
          <p className="text-xs text-gray-500">Your trust is our most treasured heirloom</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 border border-gray-200 text-center space-y-3">
            <ShieldCheck className="w-10 h-10 text-[#D4AF37] mx-auto" />
            <h4 className="font-serif font-bold text-base text-[#1E1E1E]">BIS 916 Hallmarked</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Every gold creation bears the official Bureau of Indian Standards 916 laser hallmark verifying 22K purity.
            </p>
          </div>

          <div className="bg-white p-6 border border-gray-200 text-center space-y-3">
            <Award className="w-10 h-10 text-[#D4AF37] mx-auto" />
            <h4 className="font-serif font-bold text-base text-[#1E1E1E]">GIA & IGI Diamond Certs</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              All solitaire rings, pendants, and diamond bangles come with individual grading certificates.
            </p>
          </div>

          <div className="bg-white p-6 border border-gray-200 text-center space-y-3">
            <HeartHandshake className="w-10 h-10 text-[#D4AF37] mx-auto" />
            <h4 className="font-serif font-bold text-base text-[#1E1E1E]">Lifetime Buyback Policy</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Enjoy 100% gold rate buyback and transparent exchange policies across all our showrooms.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <div className="bg-[#1E1E1E] text-white p-8 md:p-12 border-t-2 border-[#D4AF37] flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="font-serif font-bold text-2xl">Visit Our Flagship Showroom</h3>
          <p className="text-xs text-gray-300 mt-1">Book a private VIP bridal suite consultation with our senior gemologists.</p>
        </div>
        <Link to="/contact">
          <Button variant="gold" size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>
            Book Appointment
          </Button>
        </Link>
      </div>
    </div>
  );
};
