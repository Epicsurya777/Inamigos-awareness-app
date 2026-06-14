import React, { useState } from "react";
import { 
  X, 
  Heart, 
  Gift, 
  Award, 
  Mail, 
  Phone, 
  Check, 
  Sparkles, 
  Building,
  CheckCircle2,
  Calendar
} from "lucide-react";
import { VolunteerFormData, DonationFormData } from "../types";
import { BrandLogo } from "./BrandLogo";

interface VolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function VolunteerModal({ isOpen, onClose }: VolunteerModalProps) {
  const [formData, setFormData] = useState<VolunteerFormData>({
    fullName: "",
    email: "",
    phone: "",
    profession: "",
    interests: [],
    motivation: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedBadgeId, setGeneratedBadgeId] = useState("");

  if (!isOpen) return null;

  const interestOptions = [
    "Education Support / Tutoring",
    "GoGreen Plantation / Cleanups",
    "Project Jeev Animal Care",
    "Digital Marketing & Social Media",
    "Health Camp Coordination"
  ];

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => {
      const interests = prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill in all core fields (Name, Email, Phone).");
      return;
    }
    
    // Simulate badge creation and save to localStorage
    const badgeNumber = "IAM-VOL-" + Math.floor(Math.random() * 90000 + 10000);
    setGeneratedBadgeId(badgeNumber);

    const existingRef = localStorage.getItem("inamigos_volunteers") || "[]";
    const parseList = JSON.parse(existingRef);
    parseList.push({ ...formData, badgeId: badgeNumber, date: new Date().toLocaleDateString() });
    localStorage.setItem("inamigos_volunteers", JSON.stringify(parseList));

    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
      <div 
        id="volunteer-modal-card"
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 bg-teal-800 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Award className="w-6 h-6 text-amber-400" />
            <h2 className="text-xl font-bold font-display">Join Us as a Volunteer</h2>
          </div>
          <button 
            id="close-volunteer-modal-btn"
            onClick={() => {
              onClose();
              setIsSubmitted(false);
            }} 
            className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-slate-600 leading-relaxed">
                Thank you for your interest! InAmigos Foundation is entirely driven by enthusiastic minds. Complete this brief enrollment to start receiving invitations to regional campaigns.
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Full Name *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Priyan Singh"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                  value={formData.fullName}
                  onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    required
                    placeholder="priyan@example.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Phone Number *</label>
                  <input 
                    type="tel" 
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Occupation / Profession</label>
                <select 
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                  value={formData.profession}
                  onChange={e => setFormData({ ...formData, profession: e.target.value })}
                >
                  <option value="">Select Occupation</option>
                  <option value="Student">Student (High School/College)</option>
                  <option value="Working Professional">Working Professional</option>
                  <option value="Social Advocate">Full-time Social Advocate</option>
                  <option value="Retired">Retired Professional</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Campaign Interests (Select all that apply)</label>
                <div className="space-y-2 max-h-[140px] overflow-y-auto p-2 bg-slate-50 rounded-lg border border-slate-100">
                  {interestOptions.map(option => {
                    const isChecked = formData.interests.includes(option);
                    return (
                      <label key={option} className="flex items-start gap-2.5 cursor-pointer p-1.5 rounded hover:bg-slate-100 transition-colors">
                        <input 
                          type="checkbox"
                          className="mt-1 rounded text-teal-600 focus:ring-teal-500"
                          checked={isChecked}
                          onChange={() => handleInterestToggle(option)}
                        />
                        <span className="text-xs text-slate-700 font-medium">{option}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Brief Motivation (Optional)</label>
                <textarea 
                  rows={2}
                  placeholder="Why do you want to collaborate with InAmigos Foundation?"
                  className="w-full px-4 :py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50 resize-none"
                  value={formData.motivation}
                  onChange={e => setFormData({ ...formData, motivation: e.target.value })}
                />
              </div>

              <button 
                id="submit-volunteer-registration-btn"
                type="submit"
                className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-lg text-sm transition-all shadow-md hover:shadow-teal-700/20 active:scale-98"
              >
                Submit Registration
              </button>
            </form>
          ) : (
            <div className="py-6 text-center space-y-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mb-2 animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-display">Registration Successful!</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Welcome to the InAmigos family, <strong className="text-teal-700">{formData.fullName}</strong>.
                </p>
              </div>

              {/* Digital Badge Card */}
              <div className="mx-auto max-w-[280px] p-4 bg-gradient-to-br from-teal-800 to-emerald-950 text-white rounded-2xl shadow-lg border-2 border-amber-400 relative overflow-hidden text-left">
                <div className="absolute -right-6 -bottom-6 w-20 h-20 bg-teal-500/20 rounded-full blur-xl"></div>
                <div className="absolute -left-4 -top-4 w-12 h-12 bg-amber-400/10 rounded-full blur-md"></div>
                
                <div className="flex justify-between items-start border-b border-white/10 pb-2 mb-3">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-amber-450 font-semibold font-display">InAmigos Foundation</h4>
                    <p className="text-[8px] text-white/60">Uniting Minds for Change</p>
                  </div>
                  <BrandLogo variant="icon" size="sm" className="w-5 h-5" />
                </div>

                <div className="space-y-2">
                  <div className="text-[9px] text-teal-350 tracking-wide uppercase font-semibold">AUTHORIZED MEMBER</div>
                  <h5 className="font-bold text-md tracking-tight truncate text-white">{formData.fullName}</h5>
                  
                  <div className="grid grid-cols-2 gap-1 border-t border-white/5 pt-2">
                    <div>
                      <span className="block text-[8px] text-white/50">ID NUMBER</span>
                      <span className="font-mono text-[9px] font-bold text-amber-300">{generatedBadgeId}</span>
                    </div>
                    <div>
                      <span className="block text-[8px] text-white/50">JOIN DATE</span>
                      <span className="text-[9px] font-bold text-teal-200">{new Date().toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-1.5 border-t border-white/10 flex justify-between items-center">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span className="text-[8px] text-emerald-350 font-semibold">ACTIVE ADVOCATE</span>
                  </div>
                  <span className="text-[8px] text-white/40">#InAmigos</span>
                </div>
              </div>

              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                We have generated your customized member code above. An email detailing your orientation call has been transmitted to <strong className="text-slate-800">{formData.email}</strong>.
              </p>

              <button 
                id="close-success-volunteer-btn"
                onClick={() => {
                  onClose();
                  setIsSubmitted(false);
                }}
                className="px-6 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg transition-colors border border-slate-200"
              >
                Return to Webpage
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


/* ================== DONATE MODAL ================== */

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const [formData, setFormData] = useState<DonationFormData>({
    amount: 1000,
    customAmount: "",
    fullName: "",
    email: "",
    purpose: "General Welfare Fund",
    notes: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeStep, setActiveStep] = useState<"details" | "payment" | "receipt">("details");
  const [transactionId, setTransactionId] = useState("");

  if (!isOpen) return null;

  const presetAmounts = [500, 1000, 2500, 5000, 10000];

  const getEffectiveAmount = () => {
    if (formData.customAmount) {
      const parsed = parseInt(formData.customAmount);
      return isNaN(parsed) ? 0 : parsed;
    }
    return formData.amount;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) {
      alert("Please provide your name and email to proceed.");
      return;
    }
    setActiveStep("payment");
  };

  const handleSimulatePayment = () => {
    const txId = "TX-INAMIGOS-" + Math.floor(Math.random() * 9000000 + 1000000);
    setTransactionId(txId);
    
    // Track stats locally
    const existingRef = localStorage.getItem("inamigos_donations") || "[]";
    const parseList = JSON.parse(existingRef);
    const donationItem = {
      fullName: formData.fullName,
      email: formData.email,
      amount: getEffectiveAmount(),
      purpose: formData.purpose,
      transactionId: txId,
      date: new Date().toLocaleDateString()
    };
    parseList.push(donationItem);
    localStorage.setItem("inamigos_donations", JSON.stringify(parseList));
    
    // Add amount to total donations dynamically to engage user state!
    const totalDonated = Number(localStorage.getItem("total_donated") || "0");
    localStorage.setItem("total_donated", String(totalDonated + getEffectiveAmount()));

    setActiveStep("receipt");
  };

  const handlePresetSelect = (amt: number) => {
    setFormData({ ...formData, amount: amt, customAmount: "" });
  };

  const handlesCustomAmountChange = (val: string) => {
    const sanitized = val.replace(/[^0-9]/g, "");
    setFormData({ ...formData, customAmount: sanitized, amount: 0 });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm transition-opacity">
      <div 
        id="donation-modal-card"
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 max-h-[95vh] flex flex-col"
      >
        {/* Header */}
        <div className="p-6 bg-teal-800 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-amber-400 fill-amber-400" />
            <h2 className="text-xl font-bold font-display">Empower Communities</h2>
          </div>
          <button 
            id="close-donation-modal-btn"
            onClick={() => {
              onClose();
              setActiveStep("details");
            }} 
            className="text-white/80 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {/* Progress Indicators */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 text-xs font-semibold text-slate-400">
            <div className={`flex items-center gap-1.5 ${activeStep === "details" ? "text-teal-700" : "text-emerald-600"}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${activeStep === "details" ? "bg-teal-100 text-teal-700" : "bg-emerald-150 text-white"}`}>1</span>
              <span>Input Details</span>
            </div>
            <div className="flex-1 h-0.5 bg-slate-200 mx-3"></div>
            <div className={`flex items-center gap-1.5 ${activeStep === "payment" ? "text-teal-700" : activeStep === "receipt" ? "text-emerald-600" : ""}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${activeStep === "payment" ? "bg-teal-100 text-teal-700" : activeStep === "receipt" ? "bg-emerald-150 text-white" : "bg-slate-100 text-slate-400"}`}>2</span>
              <span>Secure Payment</span>
            </div>
            <div className="flex-1 h-0.5 bg-slate-200 mx-3"></div>
            <div className={`flex items-center gap-1.5 ${activeStep === "receipt" ? "text-teal-700" : ""}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${activeStep === "receipt" ? "bg-teal-100 text-teal-700" : "bg-slate-100 text-slate-400"}`}>3</span>
              <span>Impact Receipt</span>
            </div>
          </div>

          {activeStep === "details" && (
            <form onSubmit={handleNextStep} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Select Contribution Amount (INR)</label>
                <div className="grid grid-cols-5 gap-2 mb-3">
                  {presetAmounts.map(amt => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handlePresetSelect(amt)}
                      className={`py-2 rounded-lg text-xs font-bold transition-all border ${
                        formData.amount === amt 
                          ? "bg-teal-700 border-teal-700 text-white shadow-sm" 
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      ₹{amt}
                    </button>
                  ))}
                </div>
                
                <div className="relative">
                  <span className="absolute left-3.5 top-3 text-slate-400 text-sm font-semibold">₹</span>
                  <input
                    type="text"
                    placeholder="Or type custom amount..."
                    className="w-full pl-8 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                    value={formData.customAmount}
                    onChange={e => handlesCustomAmountChange(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1 font-display">Sponsorship Track</label>
                <select 
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                  value={formData.purpose}
                  onChange={e => setFormData({ ...formData, purpose: e.target.value })}
                >
                  <option value="Education Support">Sponsor Textbooks & Tech Packs</option>
                  <option value="Project Jeev - Strays">Daily Nourishment for 25 Stray Animals</option>
                  <option value="Environmental Saplings">Plant Native Trees (GoGreen)</option>
                  <option value="Community Wellness Kit">Menstrual Hygiene & First Aid kits</option>
                  <option value="General Support">General Welfare (Wherever most needed)</option>
                </select>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Donor Credentials</h4>
                
                <div>
                  <label className="block text-xs text-slate-600 mb-1">Your Full Name *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Maya Iyer"
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-600 mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    required
                    placeholder="maya.iyer@example.com"
                    className="w-full px-4 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-slate-50"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="p-3.5 bg-amber-50 rounded-lg border border-amber-200 text-xs text-amber-800 leading-relaxed">
                📢 InAmigos Foundation is committed to deep integrity. Your contributions directly fund material purchase, veterinary setups, and classroom distributions.
              </div>

              <button 
                id="next-donation-step-btn"
                type="submit"
                className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-semibold rounded-lg text-sm transition-all shadow-md flex items-center justify-center gap-1.5"
              >
                Proceed to Safe Transfer (₹{getEffectiveAmount()})
              </button>
            </form>
          )}

          {activeStep === "payment" && (
            <div className="space-y-6">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Sponsorship Track:</span>
                  <span className="font-semibold text-slate-800">{formData.purpose}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-600">Donor Name:</span>
                  <span className="font-semibold text-slate-800">{formData.fullName}</span>
                </div>
                <div className="flex justify-between items-center text-base pt-2 border-t border-slate-200">
                  <span className="font-bold text-slate-800">Total Contribution:</span>
                  <span className="font-extrabold text-teal-700">₹{getEffectiveAmount()}</span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-display">Simulate Bank / UPI Gateway</h3>
                
                {/* Visual simulator */}
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={handleSimulatePayment}
                    className="p-3.5 bg-white border border-slate-200 rounded-xl hover:border-teal-500 hover:bg-teal-50/10 text-center transition-all cursor-pointer space-y-1"
                  >
                    <span className="block font-bold text-slate-800 text-xs">Simulate India UPI</span>
                    <span className="text-[10px] text-slate-500">BHIM, PhonePe, GPAY</span>
                  </button>
                  <button 
                    onClick={handleSimulatePayment}
                    className="p-3.5 bg-white border border-slate-200 rounded-xl hover:border-teal-500 hover:bg-teal-50/10 text-center transition-all cursor-pointer space-y-1"
                  >
                    <span className="block font-bold text-slate-800 text-xs">Simulate Net Banking</span>
                    <span className="text-[10px] text-slate-500">All Indian Banks Supported</span>
                  </button>
                </div>

                <div className="text-center">
                  <span className="text-xs text-slate-400">--- OR MANUALLY SCAN UPI QR ---</span>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-4">
                  <div className="bg-white p-2 border border-slate-300 rounded-lg shrink-0">
                    {/* Visual QR code mockup using CSS */}
                    <div className="w-20 h-20 bg-slate-100 flex flex-wrap p-1 gap-1">
                      <div className="w-8 h-8 bg-black"></div>
                      <div className="w-8 h-8 bg-slate-50"></div>
                      <div className="w-8 h-8 bg-slate-50"></div>
                      <div className="w-8 h-8 bg-black"></div>
                      <div className="w-3 h-3 bg-black"></div>
                      <div className="w-7 h-7 bg-black"></div>
                      <div className="w-4 h-4 bg-slate-50"></div>
                      <div className="w-4 h-4 bg-black"></div>
                    </div>
                  </div>
                  <div className="space-y-1 text-xs text-slate-600">
                    <p className="font-bold text-slate-800">Scan & Confirm on Mobile</p>
                    <p>UPI ID: <span className="font-mono text-xs text-teal-700 bg-teal-50 px-1 py-0.5 rounded font-semibold">inamigos@upi</span></p>
                    <p>Immediately credits to InAmigos Foundation relief chest.</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setActiveStep("details")}
                  className="flex-1 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold rounded-lg transition-colors"
                >
                  Go Back
                </button>
                <button
                  onClick={handleSimulatePayment}
                  className="flex-2 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold rounded-lg transition-all shadow-md animate-pulse"
                >
                  Click Here to Simulate Success
                </button>
              </div>
            </div>
          )}

          {activeStep === "receipt" && (
            <div className="py-2 text-center space-y-6">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 mb-1 animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-display">Deep Gratitude!</h3>
                <p className="text-sm text-slate-600 mt-1 max-w-sm mx-auto">
                  Your generous contribution of <strong className="text-teal-700">₹{getEffectiveAmount()}</strong> has been captured successfully.
                </p>
              </div>

              {/* Dynamic Compact Receipt Document */}
              <div className="mx-auto max-w-sm p-5 bg-stone-50 text-stone-800 rounded-xl border border-dashed border-stone-300 text-left text-xs font-mono space-y-3 relative overflow-hidden">
                <div className="text-center font-display uppercase tracking-widest font-extrabold text-stone-500 border-b border-stone-200 pb-2.5">
                  InAmigos Foundation
                  <span className="block text-[8px] font-sans text-stone-400 lowercase tracking-normal mt-0.5">uniting minds for change</span>
                </div>

                <div className="space-y-1.5 pt-1.5 text-[11px]">
                  <div className="flex justify-between">
                    <span>RECEIPT NO:</span>
                    <span className="font-semibold">{transactionId.substring(0, 12)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>DATE & TIME:</span>
                    <span className="font-semibold">{new Date().toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>DONOR:</span>
                    <span className="font-semibold uppercase">{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>CAUSE:</span>
                    <span className="font-semibold uppercase">{formData.purpose}</span>
                  </div>
                  <div className="flex justify-between border-t border-stone-200 pt-2 text-xs text-teal-800 font-bold">
                    <span>AMOUNT CREDITED:</span>
                    <span>INR {getEffectiveAmount()}.00</span>
                  </div>
                </div>

                <div className="text-[9px] text-stone-500 text-center leading-normal pt-3 border-t border-stone-200">
                  ⭐ Section 80G Tax Exemption application details will be sent with the final certificate to <span className="underline">{formData.email}</span>. Thank you for making a difference.
                </div>
              </div>

              <div className="flex gap-2 justify-center pt-2">
                <button 
                  onClick={() => {
                    onClose();
                    setActiveStep("details");
                  }}
                  className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
                >
                  Return to Webpage
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
