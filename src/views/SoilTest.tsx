import { MainView } from '../types';
import { ChevronLeft, Droplets, MapPin, FlaskConical, ExternalLink, Leaf } from 'lucide-react';

export default function SoilTest({ navigate }: { navigate: (view: MainView) => void }) {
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
           <h2 className="font-display font-bold text-lg text-slate-900 leading-tight">Soil Test Reports</h2>
           <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">Analysis & Recommendations</p>
         </div>
      </div>

      <div className="p-4 space-y-4 max-w-2xl mx-auto w-full shrink-0">
         <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[2rem] p-6 text-white shadow-[0_15px_30px_rgba(37,99,235,0.2)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 blur-[50px] rounded-full pointer-events-none"></div>
            <div className="relative z-10 flex gap-4 items-center">
              <div className="w-16 h-16 bg-white/20 rounded-[1.5rem] flex items-center justify-center shrink-0 backdrop-blur-md border border-white/20">
                <FlaskConical className="w-8 h-8 text-white drop-shadow-md" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl mb-1">Latest Test - May 2026</h3>
                <p className="text-blue-100 text-sm font-medium">Farm Plot A (Cotton)</p>
                <div className="flex items-center gap-1 mt-2 text-[10px] uppercase tracking-widest font-bold text-blue-200">
                  <MapPin className="w-3 h-3" /> Lab: ICRISAT Hyderabad
                </div>
              </div>
            </div>
         </div>

         <h3 className="font-display font-bold text-lg text-slate-800 px-2 mt-4 tracking-tight">Macronutrients</h3>
         <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <MetricCard label="Nitrogen (N)" val="Low" num="140 kg/ha" color="text-rose-500" bg="bg-rose-50" border="border-rose-100" />
            <MetricCard label="Phosphorus (P)" val="Medium" num="15 kg/ha" color="text-amber-500" bg="bg-amber-50" border="border-amber-100" />
            <MetricCard label="Potassium (K)" val="High" num="350 kg/ha" color="text-emerald-500" bg="bg-emerald-50" border="border-emerald-100" />
            <MetricCard label="Soil pH" val="Optimal" num="6.8" color="text-emerald-500" bg="bg-emerald-50" border="border-emerald-100" />
         </div>
         
         <div className="bg-white rounded-[2rem] p-6 shadow-[0_5px_15px_rgba(0,0,0,0.02)] border border-slate-100 mt-4">
           <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
             <Leaf className="w-4 h-4 text-emerald-500" /> Recommendations for Next Crop
           </h4>
           <div className="bg-slate-50 rounded-xl p-4 text-sm font-medium text-slate-700 leading-relaxed border border-slate-100">
             Your soil is deficient in Nitrogen. To achieve optimal yield for Cotton, it is heavily recommended to apply 50kg/acre of Urea in 3 splits. Also add Zinc Sulphate (10kg/acre) during basal application.
           </div>
           <button onClick={() => navigate('market')} className="mt-4 w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 active:scale-95 transition-all">
             Buy Recommended Fertilizers
           </button>
         </div>

         <button className="w-full bg-blue-50 text-blue-700 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-blue-100 transition-colors">
           Request New Soil Test at Farm <ExternalLink className="w-4 h-4" />
         </button>
      </div>

      {/* Safe area spacer */}
      <div className="h-32 md:h-40 shrink-0 w-full pointer-events-none"></div>

    </div>
  );
}

function MetricCard({ label, val, num, color, bg, border }: { label: string, val: string, num: string, color: string, bg: string, border: string }) {
  return (
    <div className={`p-4 rounded-2xl ${bg} ${border} border`}>
      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block mb-1">{label}</span>
      <span className={`text-sm font-bold uppercase tracking-wider block mb-0.5 ${color}`}>{val}</span>
      <span className="text-xl font-display font-bold text-slate-900">{num}</span>
    </div>
  );
}
