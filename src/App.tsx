import React, { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Impact } from "./components/Impact";
import { Gallery } from "./components/Gallery";
import { ContactAndCTA } from "./components/ContactAndCTA";
import { Footer } from "./components/Footer";
import { VolunteerModal, DonateModal } from "./components/InteractiveDialogs";

export default function App() {
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [preselectedPurpose, setPreselectedPurpose] = useState<string>("General Welfare Fund");

  const triggerDonateWithPurpose = (projectTitle?: string) => {
    if (projectTitle) {
      if (projectTitle.includes("Education")) {
        setPreselectedPurpose("Education Support");
      } else if (projectTitle.includes("Jeev") || projectTitle.includes("Animal")) {
        setPreselectedPurpose("Project Jeev - Strays");
      } else if (projectTitle.includes("Environmental")) {
        setPreselectedPurpose("Environmental Saplings");
      } else if (projectTitle.includes("Community")) {
        setPreselectedPurpose("Community Wellness Kit");
      } else {
        setPreselectedPurpose("General Support");
      }
    } else {
      setPreselectedPurpose("General Support");
    }
    setIsDonateOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 font-sans selection:bg-teal-700 selection:text-white antialiased flex flex-col justify-between">
      
      {/* Sticky Header block */}
      <Header 
        onDonateClick={() => triggerDonateWithPurpose()} 
        onVolunteerClick={() => setIsVolunteerOpen(true)} 
      />

      {/* Main Single Page Web Sections */}
      <main className="flex-grow">
        
        {/* 1. HERO SECTION */}
        <Hero 
          onDonateClick={() => triggerDonateWithPurpose()} 
          onVolunteerClick={() => setIsVolunteerOpen(true)} 
        />

        {/* 2. ABOUT US SECTION */}
        <About />

        {/* 3. ONGOING PROJECTS SECTION */}
        <Projects onDonateClick={(purpose) => triggerDonateWithPurpose(purpose)} />

        {/* 4. SOCIAL IMPACT SECTION */}
        <Impact />

        {/* 5. GALLERY SECTION */}
        <Gallery />

        {/* 6. CALL-TO-ACTION & CONTACT SECTION */}
        <ContactAndCTA 
          onDonateClick={() => triggerDonateWithPurpose()} 
          onVolunteerClick={() => setIsVolunteerOpen(true)} 
        />

      </main>

      {/* 7. FOOTER SECTION */}
      <Footer />

      {/* INTERACTIVE COMPONENT MODALS */}
      <VolunteerModal 
        isOpen={isVolunteerOpen} 
        onClose={() => setIsVolunteerOpen(false)} 
      />

      {isDonateOpen && (
        <DonateModal 
          isOpen={isDonateOpen} 
          onClose={() => setIsDonateOpen(false)} 
        />
      )}

    </div>
  );
}

