import React from "react";
import { Link } from "react-router-dom";
import { Gem, ArrowLeft, Home } from "lucide-react";
import { Button } from "../../components/ui/Button";

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-6">
      <div className="w-20 h-20 rounded-full bg-[#F9F5E8] flex items-center justify-center text-[#D4AF37] border-2 border-[#D4AF37]">
        <Gem className="w-10 h-10" />
      </div>
      <span className="text-4xl font-serif font-bold text-[#D4AF37]">404</span>
      <h1 className="font-serif font-bold text-3xl text-[#1E1E1E]">Jewellery Catalogue Page Not Found</h1>
      <p className="text-xs text-gray-500 max-w-md leading-relaxed">
        The royal page or design code you are seeking is either restricted or no longer listed in our public catalogue.
      </p>
      <div className="flex gap-4 pt-2">
        <Link to="/">
          <Button variant="gold" leftIcon={<Home className="w-4 h-4" />}>
            Back to Home
          </Button>
        </Link>
        <Link to="/products">
          <Button variant="outline" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Browse Catalogue
          </Button>
        </Link>
      </div>
    </div>
  );
};
