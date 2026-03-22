"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Users, Calendar, Clock, ChevronRight, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BookTablePage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "19:00",
    guests: "2",
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    nextStep();
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="bg-background pt-32 md:pt-40 pb-16 md:pb-24 px-4 md:px-6 overflow-hidden">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
            {/* Header */}
            <div className="text-center space-y-3 md:space-y-4">
              <span className="text-primary font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm block">Reservations</span>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif text-white uppercase italic tracking-tighter">Book A <span className="text-primary">Table</span></h1>
              <p className="text-gray-400 max-w-lg mx-auto leading-relaxed text-sm md:text-base">Secure your culinary experience with us. Choose your preferred time and date below.</p>
            </div>

            {/* Stepper */}
            <div className="flex justify-center items-center gap-3 md:gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className={`h-1 rounded-full transition-all duration-500 ${step >= i ? "w-10 md:w-12 bg-primary" : "w-10 md:w-12 bg-white/10"}`} />
              ))}
            </div>

            {/* Form Container */}
            <div className="glass-card p-6 md:p-12 lg:p-16 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-40 md:w-64 h-40 md:h-64 bg-primary/10 rounded-full blur-[80px] md:blur-[100px] -z-10" />
               <div className="absolute bottom-0 left-0 w-40 md:w-64 h-40 md:h-64 bg-primary/10 rounded-full blur-[80px] md:blur-[100px] -z-10" />

               <AnimatePresence mode="wait">
                 {step === 1 && (
                   <motion.div 
                     key="step1"
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -20 }}
                     className="space-y-6 md:space-y-10"
                   >
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                        <div className="space-y-2 md:space-y-4">
                           <label htmlFor="date" className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500">
                             <Calendar size={14} className="text-primary" /> Select Date
                           </label>
                           <input 
                             id="date"
                             type="date" 
                             className="w-full glass border-white/10 rounded-lg md:rounded-xl px-4 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-primary appearance-none bg-transparent text-sm md:text-base"
                             aria-label="Select Date"
                           />
                        </div>
                        <div className="space-y-2 md:space-y-4">
                           <label htmlFor="time" className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500">
                             <Clock size={14} className="text-primary" /> Preferred Time
                           </label>
                           <select 
                             id="time"
                             className="w-full glass border-white/10 rounded-lg md:rounded-xl px-4 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-primary bg-transparent text-sm md:text-base"
                             aria-label="Preferred Time"
                           >
                             <option className="bg-[#0f0f0f]">18:00</option>
                             <option className="bg-[#0f0f0f]">19:00</option>
                             <option className="bg-[#0f0f0f]">20:00</option>
                             <option className="bg-[#0f0f0f]">21:00</option>
                           </select>
                        </div>
                        <div className="space-y-2 md:space-y-4 md:col-span-2">
                           <label htmlFor="guests" className="flex items-center gap-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500">
                             <Users size={14} className="text-primary" /> Number of Guests
                           </label>
                           <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 md:gap-4">
                             {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                               <button 
                                 key={n} 
                                 onClick={() => setFormData({...formData, guests: n.toString()})}
                                 className={`py-2.5 md:py-3 rounded-lg md:rounded-xl border transition-all text-sm md:text-base cursor-pointer ${formData.guests === n.toString() ? "bg-primary border-primary text-white shadow-lg" : "border-white/10 glass text-gray-400 hover:text-white"}`}
                               >
                                 {n}
                               </button>
                             ))}
                           </div>
                        </div>
                     </div>
                     <button onClick={nextStep} className="btn-primary w-full py-3 md:py-4 flex items-center justify-center gap-2">
                       Next Step <ChevronRight size={18} />
                     </button>
                   </motion.div>
                 )}

                 {step === 2 && (
                   <motion.div 
                     key="step2"
                     initial={{ opacity: 0, x: 20 }}
                     animate={{ opacity: 1, x: 0 }}
                     exit={{ opacity: 0, x: -20 }}
                     className="space-y-6 md:space-y-10"
                   >
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                        <div className="space-y-2 md:space-y-4">
                           <label htmlFor="name-input" className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                           <input 
                             id="name-input"
                             type="text" 
                             placeholder="John Doe" 
                             value={formData.name}
                             onChange={(e) => setFormData({...formData, name: e.target.value})}
                             className="w-full glass border-white/10 rounded-lg md:rounded-xl px-4 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-primary text-sm md:text-base"
                             aria-label="Full Name"
                           />
                        </div>
                        <div className="space-y-2 md:space-y-4">
                           <label htmlFor="phone-input" className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500">Phone Number</label>
                           <input 
                             id="phone-input"
                             type="tel" 
                             placeholder="+1 (123) 456-7890" 
                             value={formData.phone}
                             onChange={(e) => setFormData({...formData, phone: e.target.value})}
                             className="w-full glass border-white/10 rounded-lg md:rounded-xl px-4 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-primary text-sm md:text-base"
                             aria-label="Phone Number"
                           />
                        </div>
                        <div className="space-y-2 md:space-y-4 md:col-span-2">
                           <label htmlFor="email-input" className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                           <input 
                             id="email-input"
                             type="email" 
                             placeholder="john@example.com" 
                             value={formData.email}
                             onChange={(e) => setFormData({...formData, email: e.target.value})}
                             className="w-full glass border-white/10 rounded-lg md:rounded-xl px-4 md:px-6 py-3 md:py-4 text-white focus:outline-none focus:border-primary text-sm md:text-base"
                             aria-label="Email Address"
                           />
                        </div>
                     </div>
                     <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                       <button onClick={prevStep} className="btn-secondary flex-1 py-3 md:py-4">Back</button>
                       <button onClick={handleSubmit} className="btn-primary flex-[2] py-3 md:py-4">Confirm Reservation</button>
                     </div>
                   </motion.div>
                 )}

                 {step === 3 && (
                   <motion.div 
                     key="step3"
                     initial={{ opacity: 0, scale: 0.9 }}
                     animate={{ opacity: 1, scale: 1 }}
                     className="text-center py-6 md:py-10 space-y-6 md:space-y-8"
                   >
                     <div className="w-16 h-16 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center mx-auto shadow-[0_0_50px_rgba(255,45,45,0.4)]">
                        <CheckCircle2 size={36} className="text-white md:w-12 md:h-12" />
                     </div>
                     <div className="space-y-2">
                       <h3 className="text-3xl md:text-4xl font-serif text-white">Table Reserved!</h3>
                       <p className="text-gray-400 text-sm md:text-base">Confirmation email sent to <strong className="text-white">{formData.email || "your email"}</strong>.</p>
                     </div>
                     <p className="text-gray-500 italic text-sm md:text-base">We look forward to serving you!</p>
                     <button onClick={() => window.location.href = "/"} className="btn-secondary px-8 md:px-10 py-3 md:py-4">Back To Home</button>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BookTablePage;
