import React from "react";

interface JJLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

export const JJEmblemIcon: React.FC<{ size?: "sm" | "md" | "lg"; className?: string }> = ({
  size = "md",
  className = "",
}) => {
  const dimensions = {
    sm: "w-9 h-9",
    md: "w-11 h-11",
    lg: "w-14 h-14",
  }[size];

  return (
    <div
      className={`relative ${dimensions} rounded-md bg-gradient-to-br from-[#1E1E1E] via-[#2A2415] to-[#121212] border-2 border-[#D4AF37] p-1 shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center group-hover:border-[#F3E5AB] group-hover:shadow-[#D4AF37]/40 transition-all duration-300 shrink-0 ${className}`}
    >
      {/* Corner Royal Gold Accent Dots */}
      <span className="absolute top-0.5 left-0.5 w-1 h-1 bg-[#F3E5AB] rounded-full" />
      <span className="absolute top-0.5 right-0.5 w-1 h-1 bg-[#F3E5AB] rounded-full" />
      <span className="absolute bottom-0.5 left-0.5 w-1 h-1 bg-[#F3E5AB] rounded-full" />
      <span className="absolute bottom-0.5 right-0.5 w-1 h-1 bg-[#F3E5AB] rounded-full" />

      {/* SVG Royal Gold Monogram JJ with Crown */}
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full drop-shadow-[0_1px_2px_rgba(212,175,55,0.5)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="royalGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF2B2" />
            <stop offset="35%" stopColor="#F3E5AB" />
            <stop offset="65%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#997508" />
          </linearGradient>

          <linearGradient id="crownGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFF" />
            <stop offset="50%" stopColor="#F3E5AB" />
            <stop offset="100%" stopColor="#D4AF37" />
          </linearGradient>
        </defs>

        {/* Outer Fine Gold Filigree Ring */}
        <circle cx="50" cy="50" r="44" stroke="url(#royalGoldGrad)" strokeWidth="1.5" strokeDasharray="3 2" />

        {/* Royal Crown Crest on Top */}
        <path
          d="M36 28 L40 37 L50 30 L60 37 L64 28 L68 40 H32 L36 28 Z"
          fill="url(#crownGrad)"
        />
        <circle cx="36" cy="26" r="2" fill="#FFF2B2" />
        <circle cx="50" cy="27" r="2.5" fill="#FFF2B2" />
        <circle cx="64" cy="26" r="2" fill="#FFF2B2" />

        {/* Interlocked Monogram 'JJ' Serif Typography */}
        {/* First J */}
        <text
          x="33"
          y="76"
          fontFamily="Cinzel, Cormorant Garamond, Times New Roman, serif"
          fontSize="48"
          fontWeight="900"
          fill="url(#royalGoldGrad)"
          letterSpacing="-2"
        >
          J
        </text>

        {/* Second J - Overlapped & Slightly Offset for Monogram Lockup */}
        <text
          x="48"
          y="76"
          fontFamily="Cinzel, Cormorant Garamond, Times New Roman, serif"
          fontSize="48"
          fontWeight="900"
          fill="url(#royalGoldGrad)"
          opacity="0.95"
        >
          J
        </text>

        {/* Sparkle Gem Diamond Accent */}
        <path
          d="M50 42 L52 46 L56 48 L52 50 L50 54 L48 50 L44 48 L48 46 Z"
          fill="#FFF"
          opacity="0.9"
        />
      </svg>
    </div>
  );
};

export const JJLogo: React.FC<JJLogoProps> = ({
  variant = "light",
  size = "md",
  showText = true,
  className = "",
}) => {
  const isDark = variant === "dark";

  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      <JJEmblemIcon size={size} />

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-serif font-bold text-xl sm:text-2xl tracking-tight leading-none ${
                isDark ? "text-white" : "text-[#1E1E1E]"
              }`}
            >
              JAGADISH
            </span>
          </div>

          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-[10px] tracking-[0.22em] text-[#997508] dark:text-[#D4AF37] uppercase font-bold">
              JEWELLERS • ESTD 1982
            </span>
            <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
            <span className="text-[9px] tracking-widest text-amber-700/80 uppercase font-semibold">
              ROYAL EDITION
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
