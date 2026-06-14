import React, { useState } from "react";
import { galleryData } from "../data";
import { X, ChevronLeft, ChevronRight, ZoomIn, Eye, Image as ImageIcon } from "lucide-react";

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ["All", "Education", "Environment", "Animal Welfare", "Youth Empowerment"];

  const filteredItems = selectedCategory === "All"
    ? galleryData
    : galleryData.filter(item => item.category === selectedCategory);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="gallery" className="py-20 sm:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-teal-700 bg-teal-55 px-3 py-1.5 rounded-full inline-block">
            Captured Moments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Our Campaigns in Action
          </h2>
          <div className="w-16 h-1 bg-amber-500 mx-auto rounded-full"></div>
          <p className="text-slate-600 text-sm font-light leading-relaxed">
            Take a visual tour of our direct actions on the ground. Inspect snapshots of dynamic study centers, public cleanup workshops, animal relief clusters, and young training booth bootcamps.
          </p>
        </div>

        {/* Gallery Filter triggers */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-10 pb-4 border-b border-slate-200 max-w-2xl mx-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === cat 
                  ? "bg-teal-850 text-white shadow-sm font-bold" 
                  : "bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-800 border border-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry / Grid photographs layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-201 hover:border-teal-500/30 hover:shadow-lg transition-all cursor-pointer relative aspect-video sm:aspect-square"
            >
              {/* Image Item */}
              <img 
                src={item.url} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Hover Dark Vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                <span className="text-[9px] uppercase font-bold text-amber-400 tracking-wider">
                  {item.category} Campaign
                </span>
                <p className="text-white text-xs font-semibold mt-1 leading-snug line-clamp-2">
                  {item.title}
                </p>
                
                {/* Expand Indicator icon */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Informative footer status */}
        <div className="mt-8 text-center">
          <p className="text-xs text-slate-500 flex items-center justify-center gap-1.5 leading-none">
            <ImageIcon className="w-4 h-4 text-slate-400" />
            <span>Updated weekly by media volunteers. All photographs represent real InAmigos hubs.</span>
          </p>
        </div>

      </div>

      {/* LIGHTBOX MODAL */}
      {lightboxIndex !== null && (
        <div 
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col justify-between p-4"
        >
          {/* Lightbox Header */}
          <div className="flex justify-between items-center w-full max-w-7xl mx-auto py-2">
            <div className="text-left text-white/90">
              <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider uppercase">
                {filteredItems[lightboxIndex].category} Division
              </span>
              <p className="text-xs font-semibold">{filteredItems[lightboxIndex].title}</p>
            </div>
            
            <button 
              onClick={() => setLightboxIndex(null)}
              className="p-2 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors font-semibold"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Lightbox Main Image panel */}
          <div className="flex-1 flex items-center justify-between max-w-5xl mx-auto w-full relative">
            
            {/* Prev Trigger */}
            <button 
              onClick={handlePrev}
              className="absolute left-2 sm:-left-12 z-10 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Displayed Image */}
            <div className="mx-auto max-h-[70vh] flex items-center justify-center overflow-hidden rounded-xl border border-white/10 shadow-2xl relative bg-slate-900">
              <img 
                src={filteredItems[lightboxIndex].url} 
                alt={filteredItems[lightboxIndex].title} 
                className="max-w-full max-h-[70vh] object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Next Trigger */}
            <button 
              onClick={handleNext}
              className="absolute right-2 sm:-right-12 z-10 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

          </div>

          {/* Lightbox Footer stats */}
          <div className="text-center text-white/50 text-xs py-4">
            Image {lightboxIndex + 1} of {filteredItems.length} — Press anywhere to close
          </div>

        </div>
      )}

    </section>
  );
}
