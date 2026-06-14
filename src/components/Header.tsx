import React, { useState, useEffect } from "react";
import { Heart, Menu, X, MessageSquare } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

interface HeaderProps {
  onDonateClick: () => void;
  onVolunteerClick: () => void;
}

export function Header({ onDonateClick, onVolunteerClick }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Our Projects", href: "#projects" },
    { label: "Social Impact", href: "#impact" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact Us", href: "#contact" }
  ];

  return (
    <header 
      id="main-app-header"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-md py-3 text-slate-800" 
          : "bg-teal-950/80 backdrop-blur-xs text-white py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo / Title Block */}
          <a 
            id="logo-anchor"
            href="#home" 
            className="flex items-center group transition-transform hover:scale-[1.01]"
          >
            <div className="border border-slate-700/80 bg-black/90 px-3 py-2 rounded-md flex items-center gap-3 shadow-lg">
              <BrandLogo variant="full" textColor="white" size="md" />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <a 
                key={link.label}
                id={`nav-${link.label.toLowerCase().replace(" ", "-")}`}
                href={link.href}
                className="text-xs font-semibold uppercase tracking-wider relative py-1.5 transition-colors duration-200 hover:text-amber-500 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-amber-500 hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              id="header-volunteer-btn"
              onClick={onVolunteerClick}
              className={`text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-lg border transition-all ${
                isScrolled 
                  ? "border-teal-700 text-teal-700 hover:bg-teal-750 hover:text-white" 
                  : "border-white/30 text-white hover:bg-white/15"
              }`}
            >
              Volunteer
            </button>
            <button
              id="header-donate-btn"
              onClick={onDonateClick}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase tracking-widest px-4.5 py-2 rounded-lg transition-all shadow-md active:scale-98 flex items-center gap-1.5"
            >
              <Heart className="w-4 h-4 fill-slate-950" />
              Donate
            </button>
          </div>

          {/* Mobile Menu Toggle button */}
          <div className="md:hidden flex items-center gap-3">
            {/* Direct Donate for mobile screen spacing convenience */}
            <button
              id="header-mobile-donate-btn"
              onClick={onDonateClick}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-extrabold uppercase tracking-wider px-3 py-1.5 rounded-md flex items-center gap-1"
            >
              <Heart className="w-3.5 h-3.5 fill-slate-950" />
              Donate
            </button>
            
            <button
              id="mobile-menu-burger-btn"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div id="mobile-nav-panel" className="md:hidden bg-slate-900 border-t border-slate-800 text-white py-4 px-6 space-y-4 shadow-xl">
          <div className="flex flex-col gap-3">
            {navLinks.map(link => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="py-1.5 text-sm font-semibold uppercase tracking-wider hover:text-amber-400 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-2.5">
            <button
              id="mobile-nav-volunteer-btn"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onVolunteerClick();
              }}
              className="w-full text-center text-xs font-bold uppercase tracking-wider py-2.5 rounded-lg border border-teal-500 text-teal-400 hover:bg-teal-500/10 transition-all"
            >
              Volunteer Now
            </button>
            <button
              id="mobile-nav-donate-btn"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onDonateClick();
              }}
              className="w-full text-center text-xs font-extrabold uppercase tracking-widest py-3 rounded-lg bg-amber-500 text-slate-950 hover:bg-amber-600 transition-all shadow-md"
            >
              Support / Donate
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
