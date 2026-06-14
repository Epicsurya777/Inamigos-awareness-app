import React, { useState } from "react";
import { coreValues } from "../data";
import { Handshake, Target, Compass, ArrowRight, Eye, ShieldCheck, Heart } from "lucide-react";

export function About() {
  const [activeTab, setActiveTab] = useState<"vision" | "mission" | "objectives">("mission");

  const tabContent = {
    mission: {
      title: "Our Mission",
      desc: "To empower and safeguard vulnerable human populations and stray animals by bringing passionate minds together. Through direct community distribution, localized educational classes, veterinary aid, and eco-initiatives, we establish robust support frameworks representing compassion and transparency.",
      highlights: [
        "100% Direct resource routing for high integrity",
        "Empirical child-led study centers (InAmigos Shiksha)",
        "Daily street animal nourishment networks (Project Jeev)"
      ],
      icon: <Target className="w-8 h-8 text-amber-500 animate-pulse" />
    },
    vision: {
      title: "Our Vision",
      desc: "To foster an inclusive, compassionate ecosystem within India's civic fabric where every citizen takes personal accountability for ecological sustainability, pediatric literacy, community hygiene, and stray animal welfare.",
      highlights: [
        "Fully equipped smart regional modules for active campaigns",
        "A nation with zero abandoned strays and continuous veterinary support",
        "Equitable digital access for students irrespective of household income"
      ],
      icon: <Eye className="w-8 h-8 text-teal-600" />
    },
    objectives: {
      title: "Core Objectives",
      desc: "We work directly on actionable field projects with transparent data metrics. Our immediate tactical priorities focus on expanding municipal awareness, creating job readiness, and minimizing structural negligence.",
      highlights: [
        "Educate 100k students with books and digital tools by 2027",
        "Expand Project Jeev stray feeding points to 5 major metro hubs",
        "Mobilize 10k digital volunteers to lead campaigns across 12 states"
      ],
      icon: <Compass className="w-8 h-8 text-indigo-500" />
    }
  };

  return (
    <section id="about" className="py-20 sm:py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700 bg-teal-55 px-3 py-1.5 rounded-full inline-block">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            About InAmigos Foundation
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-light">
            InAmigos Foundation is a registered Section 8 NGO in India committed to practical ground reforms. Under our theme <strong className="text-teal-700">"Uniting Minds for Change"</strong>, we establish direct partnerships with community networks, schools, and stray rescue hubs.
          </p>
        </div>

        {/* Vision & Mission Double Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Block: Image Collage */}
          <div className="lg:col-span-5 relative mt-2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-white max-w-sm mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=600" 
                alt="InAmigos volunteers group discussion" 
                className="w-full object-cover aspect-[4/3]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-teal-950/40 to-transparent"></div>
            </div>
            
            <div className="absolute -bottom-8 right-4 bg-teal-800 text-white p-5 rounded-2xl shadow-xl max-w-[240px] border border-teal-700 hidden sm:block">
              <Handshake className="w-7 h-7 text-amber-400 mb-2" />
              <p className="text-[10px] uppercase font-bold text-teal-300 tracking-wider">Our Core Principle</p>
              <h4 className="font-bold text-xs mt-1">"We don't wait for policy. We implement positive changes together today."</h4>
            </div>
          </div>

          {/* Right Block: Content & Interactive Tabs */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Tabs Trigger Row */}
            <div className="flex bg-slate-250 p-1.5 rounded-xl border border-slate-200 gap-1">
              {(Object.keys(tabContent) as Array<keyof typeof tabContent>).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
                    activeTab === tab 
                      ? "bg-white text-teal-800 shadow-sm border border-slate-200/50" 
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-800"
                  }`}
                >
                  {tabContent[tab].title}
                </button>
              ))}
            </div>

            {/* Display active tab content */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-105 shadow-sm space-y-5 transition-all">
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                <div className="p-3 bg-slate-50 rounded-xl">
                  {tabContent[activeTab].icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800 font-display">
                    {tabContent[activeTab].title}
                  </h3>
                  <p className="text-[10px] text-teal-600 uppercase tracking-widest font-bold">InAmigos Pillar of Action</p>
                </div>
              </div>

              <p className="text-slate-650 text-sm leading-relaxed font-light">
                {tabContent[activeTab].desc}
              </p>

              <ul className="space-y-3 pt-2">
                {tabContent[activeTab].highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start gap-2.5 text-xs text-slate-700 font-medium">
                    <span className="w-5 h-5 bg-teal-50 text-teal-700 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

        {/* Core Values Section */}
        <div className="border-t border-slate-200 pt-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h3 className="text-lg font-bold text-slate-800 uppercase tracking-wider">Our Core Values</h3>
            <p className="text-xs text-slate-500 mt-1">Guarding the foundation of everything we build</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => (
              <div 
                key={val.title}
                className="bg-white p-6 rounded-xl border border-slate-105 shadow-xs hover:shadow-md hover:border-teal-500/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-teal-50 group-hover:bg-teal-700 text-teal-700 group-hover:text-white flex items-center justify-center font-bold text-sm mb-4 transition-colors">
                  0{idx + 1}
                </div>
                <h4 className="font-bold text-md text-slate-800 font-display mb-2 group-hover:text-teal-800 transition-colors">
                  {val.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
