import React, { useState, useEffect } from "react";
import { impactMetricsData } from "../data";
import { 
  Users, 
  Heart, 
  Calendar, 
  Globe, 
  Award, 
  Sparkles, 
  TrendingUp,
  Coins
} from "lucide-react";

export function Impact() {
  const [liveDonationTotal, setLiveDonationTotal] = useState<number>(4825000);
  const [liveVolunteerCount, setLiveVolunteerCount] = useState<number>(4524);

  // Read local storage settings if any simulated actions occurred
  useEffect(() => {
    const checkState = () => {
      const extraDonated = Number(localStorage.getItem("total_donated") || "0");
      if (extraDonated > 0) {
        setLiveDonationTotal(4825000 + extraDonated);
      }

      const extraVols = JSON.parse(localStorage.getItem("inamigos_volunteers") || "[]");
      if (extraVols.length > 0) {
        setLiveVolunteerCount(4524 + extraVols.length);
      }
    };
    
    checkState();
    // Setup interval to check for changes
    const interval = setInterval(checkState, 2000);
    return () => clearInterval(interval);
  }, []);

  const getMetricIcon = (name: string) => {
    switch (name) {
      case "Users": return <Users className="w-6 h-6 text-teal-650" />;
      case "Heart": return <Heart className="w-6 h-6 text-rose-500 fill-rose-50" />;
      case "Calendar": return <Calendar className="w-6 h-6 text-indigo-500" />;
      case "Globe": return <Globe className="w-6 h-6 text-emerald-500" />;
      default: return <Award className="w-6 h-6 text-teal-650" />;
    }
  };

  return (
    <section 
      id="impact" 
      className="py-20 sm:py-24 bg-gradient-to-tr from-slate-900 via-teal-950 to-slate-950 text-white overflow-hidden relative"
    >
      {/* Decorative backdrop bubbles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-3xl z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-400/20 px-3 py-1.5 rounded-full inline-block">
            Our Transparent Audit
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display leading-tight tracking-tight text-white">
            Our Social Reform Footprint
          </h2>
          <div className="w-16 h-1 bg-amber-400 mx-auto rounded-full"></div>
          <p className="text-slate-350 text-sm font-light leading-relaxed">
            Every operational metric is verified via regional dispatch reports. Together, our community is transforming lives, restoring animal safety, and greening neighborhoods.
          </p>
        </div>

        {/* Live Counters Banner */}
        <div className="mb-14 p-6 sm:p-8 bg-white/5 border border-white/10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 max-w-4xl mx-auto relative overflow-hidden backdrop-blur-md">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-amber-500/10 rounded-full blur-xl"></div>
          
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0">
              <Coins className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Live Verified Contribution Chest</span>
              <h3 className="text-2xl sm:text-3xl font-mono font-extrabold text-amber-400 mt-0.5 tracking-tight">
                ₹{liveDonationTotal.toLocaleString()}
              </h3>
              <p className="text-[11px] text-slate-300 font-light mt-0.5">Directly utilized in dynamic child tuition, saplings, and veterinary meds.</p>
            </div>
          </div>

          <div className="h-px w-full md:h-12 md:w-px bg-white/10 shrink-0"></div>

          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 text-teal-300 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-[10px] uppercase font-bold text-slate-400 tracking-wider">Active Regional Volunteers</span>
              <h3 className="text-2xl sm:text-3xl font-mono font-extrabold text-teal-300 mt-0.5 tracking-tight">
                {liveVolunteerCount.toLocaleString()}
              </h3>
              <p className="text-[11px] text-slate-300 font-light mt-0.5">Enrolled student advocates, counselors, and community mentors.</p>
            </div>
          </div>
        </div>

        {/* Dynamic Static Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {impactMetricsData.map(metric => {
            // override the volunteers card value live
            const finalValue = metric.id === "metric-volunteers" ? `${liveVolunteerCount}+` : metric.value;
            
            return (
              <div 
                key={metric.id}
                className="bg-slate-900/60 p-6 rounded-2xl border border-white/5 shadow-lg space-y-4 hover:border-teal-500/20 hover:bg-slate-900/90 transition-all text-left flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                    {getMetricIcon(metric.iconName)}
                  </div>

                  <div className="space-y-1">
                    <span className="block text-3xl font-mono font-extrabold text-white tracking-tight">
                      {finalValue}
                    </span>
                    <h4 className="text-sm font-bold text-amber-400 font-display">
                      {metric.label}
                    </h4>
                  </div>
                </div>

                <p className="text-xs text-slate-350 leading-relaxed font-light pt-3 border-t border-white/5 mt-2">
                  {metric.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Visual Call To Join */}
        <div className="mt-14 pt-6 border-t border-white/5 flex flex-col items-center justify-center text-center gap-2">
          <div className="flex items-center gap-1 text-slate-400 text-xs font-semibold">
            <TrendingUp className="w-4 h-4 text-teal-400" />
            <span>Monthly Growth rate: +14% Social Reach expansion</span>
          </div>
        </div>

      </div>
    </section>
  );
}
