import { useState } from 'react';
import { MainView } from '../types';
import { ChevronLeft, Landmark, TrendingUp, TrendingDown, ArrowRight, ShieldCheck, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CropMarket({ navigate }: { navigate: (view: MainView) => void }) {
  const [tab, setTab] = useState<'prices' | 'sell'>('prices');

  const prices = [
    { crop: 'Cotton (Hybrid)', price: 7150, trend: '+20', Msp: 7020, loc: 'Rangareddy APMC' },
    { crop: 'Paddy (Grade A)', price: 2300, trend: '+5', Msp: 2203, loc: 'Warangal Mandi' },
    { crop: 'Maize', price: 2150, trend: '-10', Msp: 2090, loc: 'Khammam Market' },
    { crop: 'Red Gram (Tur)', price: 7500, trend: '+100', Msp: 7000, loc: 'Nalgonda Market' }
  ];

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-slate-100 p-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center gap-4">
         <button onClick={() => navigate('home')} className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center shrink-0">
           <ChevronLeft className="w-5 h-5 text-slate-800" />
         </button>
         <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-100 shadow-sm flex items-center justify-center bg-white">
            <img src="/agrinex_B.png" alt="AgriNex Logo" className="w-full h-full object-contain p-1" />
         </div>
         <div>
           <h2 className="font-display font-bold text-lg text-slate-900 leading-tight">Crop Trading</h2>
           <p className="text-[10px] font-bold text-amber-600 uppercase tracking-widest">Connect with Merchants & Sell</p>
         </div>
      </div>

      {/* Tabs */}
      <div className="px-4 py-4 bg-white border-b border-slate-100">
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setTab('prices')} 
            className={`flex-1 py-2 font-bold text-sm rounded-lg transition-colors ${tab === 'prices' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            Merchant Needs
          </button>
          <button 
            onClick={() => setTab('sell')} 
            className={`flex-1 py-2 font-bold text-sm rounded-lg transition-colors ${tab === 'sell' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
          >
            My Crops (Sell)
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 flex flex-col w-full h-full content-area">
        <AnimatePresence mode="wait">
          {tab === 'prices' && (
            <motion.div key="prices" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {prices.map((item, i) => (
                  <div key={i} className="bg-white p-4 rounded-[1.5rem] border border-slate-100 shadow-[0_5px_15px_rgba(0,0,0,0.02)]">
                    <div className="flex justify-between items-start mb-2">
                       <div>
                         <h3 className="font-bold text-slate-800">{item.crop}</h3>
                         <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3 text-slate-400" /> {item.loc}</p>
                       </div>
                       <div className={`flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-md ${item.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                         {item.trend.startsWith('+') ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                         {item.trend}
                       </div>
                    </div>
                    
                    <div className="flex items-end justify-between mt-4">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-slate-400 mb-0.5">Offered Price / Quintal</p>
                        <p className="text-2xl font-display font-bold text-slate-900">₹{item.price}</p>
                      </div>
                      <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold active:scale-95 transition-all">
                        Accept & Sell
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === 'sell' && (
             <motion.div key="sell" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="space-y-4">
                <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex gap-3 text-amber-800 items-start">
                   <ShieldCheck className="w-6 h-6 text-amber-600 shrink-0" />
                   <div>
                     <h4 className="font-bold text-sm tracking-tight mb-1">Guaranteed Payment</h4>
                     <p className="text-xs font-medium opacity-80">Sell directly to verified institutional buyers. Payment is credited to your bank account within 24 hours of weighing.</p>
                   </div>
                </div>

                <div className="bg-white p-5 md:p-8 rounded-[2rem] md:rounded-[2.5rem] border border-slate-100 shadow-[0_5px_15px_rgba(0,0,0,0.02)] space-y-4 md:space-y-6 max-w-2xl mx-auto w-full">
                   <div>
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Crop Type</label>
                     <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-amber-500 appearance-none shadow-inner">
                       <option>Cotton</option>
                       <option>Paddy</option>
                       <option>Red Gram</option>
                     </select>
                   </div>
                   
                   <div>
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Estimated Quantity (Quintals)</label>
                     <input type="number" placeholder="e.g. 50" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-amber-500 transition-all shadow-inner" />
                   </div>

                   <div>
                     <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1 mb-1.5 block">Preferred Date for Quality Check</label>
                     <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-amber-500 transition-all shadow-inner" />
                   </div>

                   <button className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-4 rounded-2xl shadow-[0_10px_20px_rgba(245,158,11,0.3)] flex justify-center items-center gap-2 transition-all active:scale-95 mt-4">
                     Request Buyer Quotation <ArrowRight className="w-5 h-5" />
                   </button>
                </div>
             </motion.div>
          )}
        </AnimatePresence>
        
        {/* Safe area spacer */}
        <div className="h-32 md:h-40 shrink-0 w-full pointer-events-none"></div>
      </div>
    </div>
  );
}
