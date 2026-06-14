import React, { useState } from "react";
import { testimonialData } from "../data";
import { 
  Heart, 
  Award, 
  Send, 
  Mail, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  MessageSquare,
  Sparkles
} from "lucide-react";

interface ContactProps {
  onDonateClick: () => void;
  onVolunteerClick: () => void;
}

export function ContactAndCTA({ onDonateClick, onVolunteerClick }: ContactProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSent, setIsSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      alert("Please fill in the required fields (Name, Email, Message).");
      return;
    }

    // Simulate sending support ticket
    const submittedTickets = JSON.parse(localStorage.getItem("inamigos_tickets") || "[]");
    submittedTickets.push({ ...contactForm, date: new Date().toLocaleString() });
    localStorage.setItem("inamigos_tickets", JSON.stringify(submittedTickets));

    setIsSent(true);
  };

  return (
    <div id="contact-wrapper" className="space-y-0">
      
      {/* TESTIMONIAL SLIDER SEGMENT */}
      <section className="py-16 bg-white border-y border-slate-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-3 py-1.5 rounded-full uppercase tracking-wider">
            Voices of Changemakers
          </span>
          <h3 className="text-2xl font-extrabold text-slate-900 font-display mt-3 mb-10">
            What Our Volunteers & Corporate Allies Say
          </h3>

          <div className="bg-slate-50 p-6 sm:p-10 rounded-3xl border border-slate-105 shadow-xs relative max-w-3xl mx-auto">
            <span className="absolute left-6 top-6 text-slate-200 text-6xl font-serif select-none">“</span>
            
            <div className="relative z-10 space-y-6">
              <p className="text-slate-700 text-sm sm:text-base italic leading-relaxed font-light">
                {testimonialData[activeTestimonial].quote}
              </p>

              <div className="flex items-center justify-center gap-3">
                <img 
                  src={testimonialData[activeTestimonial].avatar} 
                  alt={testimonialData[activeTestimonial].author} 
                  className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left leading-tight">
                  <h4 className="text-xs font-bold text-slate-900 font-display">{testimonialData[activeTestimonial].author}</h4>
                  <p className="text-[10px] text-slate-500 font-semibold">{testimonialData[activeTestimonial].role}</p>
                </div>
              </div>
            </div>

            {/* Slider Switcher buttons */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonialData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    activeTestimonial === idx ? "bg-teal-700 w-6" : "bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION SECTION */}
      <section className="relative py-20 bg-gradient-to-b from-teal-850 to-teal-950 text-white overflow-hidden text-center">
        {/* Vector aesthetics */}
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-amber-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-3xl"></div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-500/15 border border-amber-400/25 text-amber-400 text-xs uppercase tracking-widest font-extrabold rounded-full">
            <Sparkles className="w-4 h-4 fill-amber-400/20" />
            <span>Join the Movement Now</span>
          </div>

          {/* Motivational Slogan */}
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display leading-[1.25] tracking-tight text-white max-w-3xl mx-auto">
            "Together, we can create a better <br />
            and more <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-450 via-amber-300 to-amber-400">compassionate society</span>."
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto font-light">
            Every lesson, stray feeding, and environmental sapling depends on active participation. Become a volunteer, donate to specific project metrics, or initiate conversations. Let's act today!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center pt-4">
            <button
              id="cta-become-volunteer-btn"
              onClick={onVolunteerClick}
              className="w-full sm:w-auto px-8 py-4 bg-teal-605 shadow-md hover:bg-teal-550 border border-teal-500 text-white font-bold rounded-xl text-xs sm:text-sm tracking-wide transition-all"
            >
              Become a Volunteer
            </button>

            <button
              id="cta-support-cause-btn"
              onClick={onDonateClick}
              className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold rounded-xl text-xs sm:text-sm tracking-uppercase tracking-widest transition-all shadow-lg hover:shadow-amber-500/10 active:scale-98 flex items-center justify-center gap-1.5"
            >
              <Heart className="w-4 h-4 fill-slate-950" />
              Support Our Cause
            </button>

            <a
              id="cta-contact-anchor-btn"
              href="#contact"
              className="w-full sm:w-auto px-6 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl text-xs sm:text-sm tracking-wide"
            >
              Contact Us Now
            </a>
          </div>

        </div>
      </section>

      {/* CONTACT US SECTION */}
      <section id="contact" className="py-20 sm:py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Block: Contact Details */}
            <div className="lg:col-span-4 bg-teal-900 text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-lg space-y-8">
              <div className="absolute right-0 bottom-0 w-32 h-32 bg-teal-800/40 rounded-full blur-2xl"></div>

              <div className="space-y-4">
                <span className="text-[10px] font-bold text-amber-405 uppercase tracking-widest bg-amber-500/10 px-3 py-1.5 rounded-full inline-block">
                  Direct Outreach
                </span>
                <h3 className="text-2xl font-extrabold font-display leading-tight">Get in Touch with InAmigos</h3>
                <p className="text-slate-300 text-xs leading-relaxed font-light">
                  Have questions about tax exemption, corporate social responsibility (CSR) partnership, or physical project spots? Reach out to our core team immediately.
                </p>
              </div>

              {/* Direct Info list */}
              <div className="space-y-5 pt-4">
                <div className="flex items-start gap-3.5 text-xs text-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-white/50 tracking-wider font-semibold uppercase">Email Support</span>
                    <a href="mailto:info@inamigosfoundation.org" className="font-semibold hover:text-amber-400 transition-colors">
                      info@inamigosfoundation.org
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-xs text-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-white/50 tracking-wider font-semibold uppercase">Phone Helpline</span>
                    <a href="tel:+919876543210" className="font-semibold hover:text-amber-400 transition-colors">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 text-xs text-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-amber-400" />
                  </div>
                  <div>
                    <span className="block text-[9px] text-white/50 tracking-wider font-semibold uppercase">Registered HQ Location</span>
                    <span className="font-semibold text-slate-150">
                      B204, Prime Corporate Hub, Kasturba Gandhi Road, New Delhi, 110001, India
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-[10px] text-emerald-350 font-bold tracking-widest uppercase">Support Response 24/7 Enabled</span>
              </div>
            </div>

            {/* Right Block: Content Support Interactive Form */}
            <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-105 p-8 sm:p-10 shadow-sm flex flex-col justify-center">
              {!isSent ? (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="space-y-2 text-left">
                    <h3 className="text-xl font-bold text-slate-800 font-display">Send a Secured Message</h3>
                    <p className="text-slate-500 text-xs leading-relaxed font-light">
                      Complete this rapid interface. A regional staff ambassador in your state division will reach back within 12 business hours.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-700 uppercase tracking-widest mb-1.5">Your Name *</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                        placeholder="e.g. Maya Patel"
                        value={contactForm.name}
                        onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-semibold text-slate-705 uppercase tracking-widest mb-1.5">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                        placeholder="maya@example.com"
                        value={contactForm.email}
                        onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-707 uppercase tracking-widest mb-1.5">Subject / Topic</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                      placeholder="e.g. CSR partnership, Volunteering details, Stray first aid"
                      value={contactForm.subject}
                      onChange={e => setContactForm({ ...contactForm, subject: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold text-slate-707 uppercase tracking-widest mb-1.5">Your Message *</label>
                    <textarea 
                      rows={4}
                      required
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50 resize-none"
                      placeholder="Type details of your request here..."
                      value={contactForm.message}
                      onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                    />
                  </div>

                  <button 
                    id="submit-contact-form-btn"
                    type="submit"
                    className="py-3 px-6 bg-teal-800 hover:bg-teal-900 text-white font-bold rounded-xl text-xs transition-all shadow-md hover:shadow-teal-800/10 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Secure Inquiry
                  </button>
                </form>
              ) : (
                <div className="py-12 text-center space-y-5 animate-fadeIn">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-650">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 font-display">Inquiry Transmitted!</h3>
                    <p className="text-xs text-slate-650 mt-1 max-w-sm mx-auto">
                      Thank you for contacting InAmigos Foundation, <strong>{contactForm.name}</strong>. A staff advocate has registered your ticket and will email <span className="underline">{contactForm.email}</span> shortly.
                    </p>
                  </div>
                  <button 
                    id="reset-contact-form-btn"
                    onClick={() => {
                      setContactForm({ name: "", email: "", subject: "", message: "" });
                      setIsSent(false);
                    }}
                    className="px-5 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
