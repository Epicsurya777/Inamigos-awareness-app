import React, { useState } from "react";
import { projectsData } from "../data";
import { 
  BookOpen, 
  Leaf, 
  Heart, 
  Users, 
  Sparkles, 
  ChevronRight, 
  X, 
  Award,
  ArrowUpRight 
} from "lucide-react";

interface ProjectsProps {
  onDonateClick: (purpose: string) => void;
}

export function Projects({ onDonateClick }: ProjectsProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  // Dynamic Lucide icon helper
  const getIcon = (name: string) => {
    switch (name) {
      case "BookOpen": return <BookOpen className="w-5 h-5 text-teal-600" />;
      case "Leaf": return <Leaf className="w-5 h-5 text-emerald-600" />;
      case "Heart": return <Heart className="w-5 h-5 text-rose-600" />;
      case "Users": return <Users className="w-5 h-5 text-indigo-600" />;
      case "Sparkles": return <Sparkles className="w-5 h-5 text-amber-600" />;
      default: return <Award className="w-5 h-5 text-teal-650" />;
    }
  };

  const categories = ["All", "Education", "Environment", "Animal Welfare", "Community", "Youth Empowerment"];

  const filteredProjects = selectedFilter === "All"
    ? projectsData
    : projectsData.filter(proj => proj.category === selectedFilter || (selectedFilter === "Youth Empowerment" && proj.category === "Youth Empowerment"));

  return (
    <section id="projects" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-6">
          <div className="max-w-xl text-left space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full inline-block">
              Our Ongoing Drives
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
              Empowering Minds, Rehabilitating Lives
            </h2>
            <div className="w-16 h-1 bg-amber-500 rounded-full"></div>
            <p className="text-slate-600 text-sm font-light leading-relaxed">
              InAmigos Foundation operates target programs prioritizing rapid community deployment, pediatric integration, and prompt veterinary first aid. Filter below to inspect our drives.
            </p>
          </div>
          
          {/* Active Campaign Indicator pill */}
          <div className="inline-flex items-center gap-2.5 px-4.5 py-2.5 bg-slate-50 rounded-2xl border border-slate-100 shrink-0 text-xs text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <span>All projects verified with audit logs</span>
          </div>
        </div>

        {/* Filter Triggers row */}
        <div className="flex flex-wrap items-center gap-1.5 mb-10 pb-4 border-b border-slate-100">
          {categories.map(cat => (
            <button
              key={cat}
              id={`filter-btn-${cat.toLowerCase().replace(/[^a-z]/g, "")}`}
              onClick={() => {
                setSelectedFilter(cat);
                setExpandedProjectId(null); // Reset detail expand state upon filter swap
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                selectedFilter === cat 
                  ? "bg-teal-850 text-white shadow-sm font-bold" 
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map(project => {
            const isExpanded = expandedProjectId === project.id;
            return (
              <div 
                key={project.id}
                id={`project-card-${project.id}`}
                className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-150 flex flex-col hover:shadow-lg transition-all"
              >
                {/* Visual Thumbnail */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden shrink-0 group">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Category Pill Overlays */}
                  <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white font-bold text-[10px] px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-md">
                    {getIcon(project.iconName)}
                    <span>{project.category}</span>
                  </div>

                  {/* Impact quick metrics badge */}
                  <div className="absolute bottom-3 right-3 bg-amber-400 text-slate-950 font-extrabold text-[10px] px-3 py-1.5 rounded-lg shadow-sm font-display tracking-wide">
                    {project.impactMetrics}
                  </div>
                </div>

                {/* Content Block */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-base tracking-tight text-slate-900 leading-snug">
                      {project.title}
                    </h3>
                    
                    <p className="text-slate-600 text-xs font-light leading-relaxed">
                      {project.shortDesc}
                    </p>

                    {/* Expandable Info block */}
                    {isExpanded && (
                      <div className="pt-2 mt-2 border-t border-slate-205/60 space-y-3 bg-white p-3.5 rounded-xl border border-slate-100 animate-fadeIn">
                        <p className="text-xs text-slate-500 leading-relaxed font-light">
                          {project.longDesc}
                        </p>
                        <div className="text-[10px] bg-teal-50 text-teal-800 p-2 rounded-lg font-medium">
                          🎯 Active Objective: Sponsoring community clusters, feeding points, and ecological sessions.
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action items */}
                  <div className="pt-4 border-t border-slate-200/50 flex items-center justify-between gap-1 mt-auto">
                    <button
                      id={`expand-btn-${project.id}`}
                      onClick={() => setExpandedProjectId(isExpanded ? null : project.id)}
                      className="text-slate-800 hover:text-teal-800 text-[11px] font-bold tracking-tight uppercase flex items-center gap-1 transition-colors"
                    >
                      {isExpanded ? "Hide Details" : "Learn More Details"}
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                    </button>

                    <button
                      id={`project-donate-btn-${project.id}`}
                      onClick={() => onDonateClick(project.title)}
                      className="bg-teal-700 hover:bg-teal-800 text-white font-extrabold text-[10px] uppercase tracking-wider px-3.5 py-2 rounded-lg transition-all flex items-center gap-1 hover:shadow-teal-700/10 active:scale-98"
                    >
                      <span>Empower</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
