import React from "react";
import { Heart, Award, ArrowRight, CheckCircle2 } from "lucide-react";

interface HeroProps {
  onDonateClick: () => void;
  onVolunteerClick: () => void;
}

export function Hero({ onDonateClick, onVolunteerClick }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative min-h-[92vh] flex items-center pt-24 bg-gradient-to-b from-teal-950 via-teal-900 to-slate-900 overflow-hidden"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"></div>

      {/* Background visual slide pattern via royalty-free imagery & slate overlays */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=1600" 
          alt="InAmigos Volunteer Campaign" 
          className="w-full h-full object-cover filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-teal-950/80 to-teal-950"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-12 md:py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Content Pane */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Tagline / Mini header */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-400/20 text-amber-400 text-[11px] uppercase tracking-wider font-extrabold rounded-full">
              <Award className="w-3.5 h-3.5" />
              <span>InAmigos State-Registered Social Impact</span>
            </div>

            {/* Core Motto */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display leading-[1.1] tracking-tight text-white">
                Uniting Minds
              </h1>
              <div className="w-64 sm:w-72 md:w-80 h-16 sm:h-20 bg-gradient-to-r from-amber-400 to-emerald-400 rounded-xl flex items-center pl-6 sm:pl-8">
                <span className="text-xl sm:text-2xl font-medium text-slate-900">
                  For Change
                </span>
              </div>
            </div>

            {/* Short Mission Statement */}
            <p className="text-slate-300 text-sm sm:text-base md:text-md leading-relaxed max-w-xl font-light">
              We believe great progress begins when determined minds consolidate effort. From sponsoring education clusters to Project Jeev stray animal relief and local environmental revivals, InAmigos Foundation leads concrete, transparent actions that empower lives across India.
            </p>

            {/* Call to Actions (CTAs) */}
            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <button
                id="hero-donate-cta-btn"
                onClick={onDonateClick}
                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm tracking-uppercase tracking-widest text-center transition-all shadow-lg hover:shadow-amber-500/10 active:scale-98 flex items-center justify-center gap-2"
              >
                <Heart className="w-4.5 h-4.5 fill-slate-950" />
                Sponsor a Cause / Donate
              </button>

              <button
                id="hero-volunteer-cta-btn"
                onClick={onVolunteerClick}
                className="px-6 py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs sm:text-sm tracking-wide text-center transition-all border border-teal-500 hover:border-teal-400 flex items-center justify-center gap-1.5"
              >
                Become a Volunteer
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                id="hero-join-cta-btn"
                href="#about"
                className="px-5 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl text-xs sm:text-sm tracking-wide text-center transition-all"
              >
                Learn More
              </a>
            </div>

            {/* Trust Badges */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-2 max-w-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                <span className="text-[11px] font-semibold text-slate-350">Govt. Certified NGO</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                <span className="text-[11px] font-semibold text-slate-350">80G Tax Deductible</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                <span className="text-[11px] font-semibold text-slate-350">100% Direct Impact</span>
              </div>
            </div>

          </div>

          {/* Graphical Right Panel showing active campaign focal point */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-[360px] aspect-square rounded-3xl p-1 bg-gradient-to-tr from-amber-400 via-teal-500 to-teal-300 shadow-2xl">
              <div className="w-full h-full rounded-[20px] overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600" 
                  alt="Volunteer planting saplings" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded Floating Metrics Box */}
                <div className="absolute bottom-4 left-4 right-4 p-4.5 bg-slate-900/90 backdrop-blur-md rounded-2xl border border-white/10 text-white flex items-center justify-between shadow-xl">
                  <div className="space-y-0.5">
                    <span className="block text-[8px] tracking-widest text-amber-400 uppercase font-bold font-display">Active Drive</span>
                    <h3 className="font-bold text-xs tracking-tight">GoGreen Tree Plantation</h3>
                    <p className="text-[10px] text-slate-305">Objective: 10,000 native saplings in June</p>
                  </div>
                  <div className="bg-teal-500 text-slate-950 font-extrabold text-[10px] px-2.5 py-1.5 rounded-lg">
                    84% Funded
                  </div>
                </div>
                
                <div className="absolute top-4 right-4 px-3 py-1.5 bg-teal-500 text-slate-950 text-[10px] font-extrabold tracking-widest uppercase rounded-lg shadow-md animate-pulse">
                  Ongoing Campaign
                </div>
              </div>
            </div>
            
            {/* Ambient Background Glow Badge */}
            <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-slate-800 p-3.5 rounded-2xl shadow-xl flex items-center gap-2.5 max-w-[200px]">
              <div className="w-8 h-8 rounded-full bg-amber-400 flex items-center justify-center font-bold text-xs text-slate-950">
                5★
              </div>
              <div>
                <p className="text-[10px] font-bold text-white uppercase tracking-wider leading-none">India NGO Portal</p>
                <p className="text-[9px] text-slate-400 mt-1">Excellent Verified Rating</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
