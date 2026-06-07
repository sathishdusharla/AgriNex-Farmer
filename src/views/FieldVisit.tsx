import React, { useState } from 'react';
import { MainView } from '../types';
import { ChevronLeft, MapPin, Calendar, Clock, User, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function FieldVisit({ navigate }: { navigate: (view: MainView) => void }) {
  const [step, setStep] = useState<'form' | 'success'>('form');

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-y-auto no-scrollbar">
      
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-slate-100 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center gap-4">
         <button onClick={() => navigate('home')} className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center shrink-0">
           <ChevronLeft className="w-5 h-5 text-slate-800" />
         </button>
         <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-100 shadow-sm flex items-center justify-center bg-white">
            <img src="/agrinex_B.png" alt="AgriNex Logo" className="w-full h-full object-contain p-1" />
         </div>
         <div>
           <h2 className="font-display font-bold text-lg text-slate-900 leading-tight">Field Visit Booking</h2>
           <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Expert Agronomist Consultation</p>
         </div>
      </div>

      <div className="p-4 space-y-6 max-w-2xl mx-auto w-full shrink-0 flex-1">
        {step === 'form' ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100 flex gap-3 text-indigo-800 items-start">
               <User className="w-6 h-6 text-indigo-600 shrink-0" />
               <div>
                 <h4 className="font-bold text-sm tracking-tight mb-1">Book an Expert</h4>
                 <p className="text-xs font-medium opacity-80">Our certified agronomist will visit your farm to analyze soil health, crop issues, and provide a detailed advisory report.</p>
               </div>
            </div>

            <div className="bg-white p-5 md:p-8 rounded-[2rem] border border-slate-100 shadow-[0_5px_15px_rgba(0,0,0,0.02)] space-y-5">
               <div>
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Farm Location</label>
                 <div className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 shadow-inner">
                   Rangareddy, TS (Default Profile Location)
                 </div>
               </div>
               
               <div>
                 <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Primary Concern</label>
                 <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500 appearance-none shadow-inner">
                   <option>Pest Infestation</option>
                   <option>Poor Growth / Yield</option>
                   <option>Soil Health Checkup</option>
                   <option>Fertilizer Planning</option>
                   <option>General Farm Inspection</option>
                 </select>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div>
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Date</label>
                   <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500 shadow-inner" />
                 </div>
                 <div>
                   <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 flex items-center gap-1.5"><Clock className="w-4 h-4" /> Time Slot</label>
                   <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-indigo-500 appearance-none shadow-inner">
                     <option>Morning (9 AM - 12 PM)</option>
                     <option>Afternoon (1 PM - 4 PM)</option>
                     <option>Evening (4 PM - 6 PM)</option>
                   </select>
                 </div>
               </div>

               <div className="pt-4">
                 <button 
                   onClick={() => setStep('success')}
                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl shadow-[0_10px_20px_rgba(79,70,229,0.3)] flex justify-center items-center gap-2 transition-all active:scale-95"
                 >
                   Confirm Booking <ArrowRight className="w-5 h-5" />
                 </button>
               </div>
            </div>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center pt-10">
             <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6 border-4 border-white shadow-xl shadow-emerald-500/20">
               <CheckCircle2 className="w-12 h-12 text-emerald-600" />
             </div>
             <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">Booking Confirmed!</h3>
             <p className="text-sm font-medium text-slate-500 mb-8 max-w-xs">
               Your field visit has been successfully booked. Our agronomist will call you shortly to confirm the exact arrival time.
             </p>
             <button onClick={() => navigate('home')} className="bg-slate-900 text-white px-8 py-3.5 rounded-xl font-bold shadow-md shadow-slate-900/20 hover:scale-105 active:scale-95 transition-all">
               Return Home
             </button>
          </motion.div>
        )}
      </div>
      
      {/* Safe area spacer */}
      <div className="h-32 md:h-40 shrink-0 w-full pointer-events-none"></div>
    </div>
  );
}
