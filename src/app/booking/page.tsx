"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, Clock, ChevronRight, CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  
  // Client info form
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    notes: "",
  });

  const consultationTypes = [
    { id: "spatial", name: "Spatial Planning", duration: "60 mins", price: "Complimentary", desc: "A holistic review of room dimensions, layouts, and flow." },
    { id: "material", name: "Material & Texture curation", duration: "45 mins", price: "Complimentary", desc: "Coordinating wood grains, fabrics, and metal finishes." },
    { id: "full-home", name: "Full Residence Architecture", duration: "90 mins", price: "$250", desc: "Bespoke spatial design for multi-room luxury estates." },
  ];

  const times = ["09:00 AM", "11:00 AM", "01:30 PM", "04:00 PM", "06:00 PM"];

  // Days in month mock (next 10 days starting tomorrow)
  const getDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 1; i <= 10; i++) {
      const nextDay = new Date(today);
      nextDay.setDate(today.getDate() + i);
      days.push({
        dayNumber: nextDay.getDate(),
        dayName: nextDay.toLocaleDateString("en-US", { weekday: "short" }),
        fullDate: nextDay,
      });
    }
    return days;
  };

  const handleNext = () => {
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  return (
    <div className="min-h-screen bg-[#F8F6F3] dark:bg-[#121212] pt-32 pb-20 px-6 md:px-12 relative overflow-hidden">
      
      {/* Background radial gold glow */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#B68D5A]/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Navigation back link */}
        {step < 4 && (
          <Link 
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#666666] hover:text-[#B68D5A] transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            Back to Showroom
          </Link>
        )}

        <AnimatePresence mode="wait">
          {/* STEP 1: Select Consultation Type */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#B68D5A] font-bold">Step 01 / 03</span>
                <h1 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3]">Select Consultation</h1>
                <p className="text-sm text-[#666666] dark:text-neutral-400 font-light max-w-lg leading-relaxed">
                  Choose the scope of your interactive design session. Our consulting architects review your blueprints or floor plans.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {consultationTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-6 rounded-[24px] text-left border transition-all duration-300 ${
                      selectedType === type.id
                        ? "bg-[#181818] border-[#B68D5A] dark:bg-[#F8F6F3]"
                        : "bg-[#F8F6F3] border-black/5 hover:border-black/15 dark:bg-[#1c1c1c] dark:border-white/5"
                    }`}
                  >
                    <span className={`text-lg font-serif block ${selectedType === type.id ? "text-white dark:text-[#181818]" : "text-[#222222] dark:text-[#F8F6F3]"}`}>
                      {type.name}
                    </span>
                    <span className="text-xs text-neutral-400 block mt-2">{type.desc}</span>
                    <div className="flex justify-between items-center mt-8 pt-4 border-t border-black/5 dark:border-white/5 text-[10px] uppercase tracking-wider font-semibold text-neutral-500">
                      <span>{type.duration}</span>
                      <span className="text-[#B68D5A]">{type.price}</span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-end pt-4">
                <button
                  disabled={!selectedType}
                  onClick={handleNext}
                  className="bg-[#181818] dark:bg-[#F8F6F3] text-[#F8F6F3] dark:text-[#181818] hover:bg-[#B68D5A] dark:hover:bg-[#B68D5A] hover:text-[#F8F6F3] dark:hover:text-[#F8F6F3] disabled:opacity-30 disabled:pointer-events-none px-8 py-4 rounded-full flex items-center gap-2 group transition-all duration-300 font-bold uppercase tracking-widest text-xs"
                >
                  Continue
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Select Date & Time */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#B68D5A] font-bold">Step 02 / 03</span>
                <h1 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3]">Select Date & Time</h1>
              </div>

              {/* Custom luxury calendar slider */}
              <div className="space-y-4">
                <h4 className="text-xs uppercase tracking-[0.2em] text-[#666666]">Available Dates</h4>
                <div className="flex gap-4 overflow-x-auto pb-4">
                  {getDays().map((day, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedDate(day.dayNumber)}
                      className={`flex flex-col items-center justify-center p-4 rounded-2xl border min-w-[76px] transition-all duration-300 ${
                        selectedDate === day.dayNumber
                          ? "bg-[#B68D5A] border-[#B68D5A] text-white"
                          : "bg-[#F8F6F3] border-black/5 hover:border-black/15 dark:bg-[#1c1c1c] dark:border-white/5 text-[#222222] dark:text-[#F8F6F3]"
                      }`}
                    >
                      <span className="text-[10px] uppercase tracking-wider opacity-65 mb-1">{day.dayName}</span>
                      <span className="text-xl font-serif font-bold">{day.dayNumber}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-4 pt-4">
                <h4 className="text-xs uppercase tracking-[0.2em] text-[#666666]">Preferred Time</h4>
                <div className="flex flex-wrap gap-3">
                  {times.map((t, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedTime(t)}
                      className={`px-6 py-3.5 rounded-full border text-xs tracking-wider transition-all duration-300 ${
                        selectedTime === t
                          ? "bg-[#181818] border-black text-white dark:bg-[#F8F6F3] dark:text-[#181818]"
                          : "bg-transparent border-black/10 dark:border-white/10 hover:border-[#B68D5A] text-[#222222] dark:text-[#F8F6F3]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-8">
                <button
                  onClick={handleBack}
                  className="text-xs font-bold uppercase tracking-widest text-[#666666] hover:text-[#222222] dark:hover:text-[#F8F6F3]"
                >
                  Back
                </button>
                <button
                  disabled={!selectedDate || !selectedTime}
                  onClick={handleNext}
                  className="bg-[#181818] dark:bg-[#F8F6F3] text-[#F8F6F3] dark:text-[#181818] hover:bg-[#B68D5A] dark:hover:bg-[#B68D5A] hover:text-[#F8F6F3] dark:hover:text-[#F8F6F3] disabled:opacity-30 disabled:pointer-events-none px-8 py-4 rounded-full flex items-center gap-2 group transition-all duration-300 font-bold uppercase tracking-widest text-xs"
                >
                  Continue
                  <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Enter Details */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#B68D5A] font-bold">Step 03 / 03</span>
                <h1 className="text-4xl md:text-5xl font-serif text-[#222222] dark:text-[#F8F6F3]">Contact Details</h1>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleNext(); }} className="space-y-6 max-w-xl">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#666666] font-semibold">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="E.g., Charlotte Sterling"
                    className="w-full bg-transparent border-b border-black/15 dark:border-white/10 py-3 text-sm focus:outline-none focus:border-[#B68D5A] text-[#222222] dark:text-[#F8F6F3] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#666666] font-semibold">Your Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="E.g., charlotte@sterling.com"
                    className="w-full bg-transparent border-b border-black/15 dark:border-white/10 py-3 text-sm focus:outline-none focus:border-[#B68D5A] text-[#222222] dark:text-[#F8F6F3] transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.2em] text-[#666666] font-semibold">Spatial Goals (Optional)</label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="E.g., Penthouse salon, mid-century layouts with warm walnut tones..."
                    className="w-full bg-transparent border-b border-black/15 dark:border-white/10 py-3 text-sm focus:outline-none focus:border-[#B68D5A] text-[#222222] dark:text-[#F8F6F3] transition-colors resize-none"
                  />
                </div>

                <div className="flex justify-between pt-8">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="text-xs font-bold uppercase tracking-widest text-[#666666] hover:text-[#222222] dark:hover:text-[#F8F6F3]"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="bg-[#181818] dark:bg-[#F8F6F3] text-[#F8F6F3] dark:text-[#181818] hover:bg-[#B68D5A] dark:hover:bg-[#B68D5A] hover:text-[#F8F6F3] dark:hover:text-[#F8F6F3] px-8 py-4 rounded-full flex items-center gap-2 group transition-all duration-300 font-bold uppercase tracking-widest text-xs"
                  >
                    Confirm Schedule
                    <CheckCircle2 size={14} />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 4: Success confirmation */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center py-12 max-w-md mx-auto space-y-6"
            >
              <div className="w-16 h-16 bg-[#B68D5A]/10 text-[#B68D5A] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={36} />
              </div>
              <h1 className="text-4xl font-serif text-[#222222] dark:text-[#F8F6F3]">Consultation Confirmed</h1>
              <p className="text-sm text-[#666666] dark:text-neutral-400 font-light leading-relaxed">
                Thank you, <span className="font-semibold text-black dark:text-white">{formData.name}</span>. Your architectural spatial planning session is officially scheduled. A calendar invite and prep booklet have been dispatched to <span className="font-semibold text-black dark:text-white">{formData.email}</span>.
              </p>

              {/* Consultation Details Card */}
              <div className="bg-[#F2EEE8] dark:bg-[#1c1c1c] rounded-2xl p-6 text-left space-y-4 border border-black/5 dark:border-white/5 mt-8">
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#B68D5A] font-bold">Booking Details</h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm text-[#222222] dark:text-[#F8F6F3]">
                    <Clock size={16} className="text-[#B68D5A]" />
                    <span>{consultationTypes.find(t => t.id === selectedType)?.name} (60 mins)</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#222222] dark:text-[#F8F6F3]">
                    <CalendarIcon size={16} className="text-[#B68D5A]" />
                    <span>July {selectedDate}, 2026 at {selectedTime}</span>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <Link
                  href="/"
                  className="bg-[#181818] dark:bg-[#F8F6F3] text-[#F8F6F3] dark:text-[#181818] hover:bg-[#B68D5A] hover:text-white dark:hover:bg-[#B68D5A] dark:hover:text-[#F8F6F3] px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-all"
                >
                  Return to Showroom
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
