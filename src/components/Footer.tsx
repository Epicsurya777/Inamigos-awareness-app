import React, { useState } from "react";
import { Mail, Heart, ArrowUp, Send, Check } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsSubmitted, setNewsSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsSubmitted(true);
    setTimeout(() => {
      setNewsletterEmail("");
    }, 3000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hashtags = ["InAmigos", "UnitingMindsForChange", "Volunteer", "SocialImpact", "NGO"];

  return (
    <footer id="main-app-footer" className="bg-slate-950 text-white pt-16 pb-8 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12 items-start">
          
          {/* Column 1: NGO Identity */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="full" textColor="white" size="md" />

            <p className="text-slate-400 text-xs font-light leading-relaxed max-w-sm">
              InAmigos Foundation is a registered Section 8 NGO under the Ministry of Corporate Affairs, Gov of India. We are committed to uniting individual capabilities toward durable societal welfare.
            </p>

            {/* Required Hashtags listed dynamically */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {hashtags.map(tag => (
                <span 
                  key={tag}
                  className="text-[10px] bg-white/5 text-slate-300 px-2 py-0.5 rounded font-mono hover:bg-white/10 transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-3.5 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-display">Outreach Topics</h4>
            <div className="flex flex-col gap-2 text-xs text-slate-400">
              <a href="#about" className="hover:text-white transition-colors">Our Vision & Values</a>
              <a href="#projects" className="hover:text-white transition-colors">Education (InAmigos Shiksha)</a>
              <a href="#projects" className="hover:text-white transition-colors">Animal Rescue (Project Jeev)</a>
              <a href="#projects" className="hover:text-white transition-colors">GoGreen Forestation</a>
              <a href="#gallery" className="hover:text-white transition-colors">Recent Campaign Snapshots</a>
            </div>
          </div>

          {/* Column 3: Newsletter & Interaction */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-display">Action Bulletins</h4>
            <p className="text-slate-400 text-xs font-light leading-relaxed">
              Subscribe to gather month-end report card summaries, physical volunteer calls, and impact breakdowns.
            </p>

            {!newsSubmitted ? (
              <form onSubmit={handleNewsletter} className="flex gap-1.5 max-w-sm">
                <input 
                  type="email" 
                  value={newsletterEmail}
                  onChange={e => setNewsletterEmail(e.target.value)}
                  placeholder="name@email.com"
                  required
                  className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs flex-1 text-white focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
                <button 
                  type="submit"
                  className="bg-teal-700 hover:bg-teal-650 px-3.5 py-2 rounded-lg text-xs font-bold shrink-0 transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2 p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg text-xs max-w-sm">
                <Check className="w-4 h-4 shrink-0" />
                <span>Enrolled successfully for monthly dispatches!</span>
              </div>
            )}
          </div>

        </div>

        {/* Footnotes copyright & social */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-450 font-light">
          
          <div className="space-y-1 text-left">
            <p>© {new Date().getFullYear()} InAmigos Foundation. All Rights Reserved.</p>
            <p className="text-[10px] text-slate-500">Registered Section 8 NGO (U85300DL2024NPL128456) | Ministry of Corporate Affairs, India.</p>
          </div>

          {/* Decorative Social links */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-amber-400 transition-colors" aria-label="InAmigos India Twitter">Twitter</a>
            <a href="#" className="hover:text-amber-400 transition-colors" aria-label="InAmigos India Instagram">Instagram</a>
            <a href="#" className="hover:text-amber-400 transition-colors" aria-label="InAmigos India Facebook">Facebook</a>
            <a href="#" className="hover:text-amber-400 transition-colors" aria-label="InAmigos India YouTube">YouTube</a>
            
            <button 
              onClick={scrollToTop}
              className="p-1.5 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors ml-2"
              aria-label="Scroll to top of page"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </footer>
  );
}
