import { MainView } from '../types';
import { ChevronLeft, Package, Truck, CheckCircle2, MapPin, Clock } from 'lucide-react';

export default function Tracking({ navigate }: { navigate: (view: MainView) => void }) {
  const steps = [
    { title: 'Order Placed', time: '10:30 AM', done: true },
    { title: 'Packed at Godown', time: '10:45 AM', done: true },
    { title: 'Out for Delivery', time: '11:02 AM', active: true },
    { title: 'Delivered to Farm', time: 'Est. 11:20 AM', done: false }
  ];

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
           <h2 className="font-display font-bold text-lg text-slate-900 leading-tight">Order Live Tracking</h2>
           <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Order #ANX-9982</p>
         </div>
      </div>

      <div className="p-4 space-y-4 max-w-2xl mx-auto w-full shrink-0">
        <div className="bg-white rounded-[2rem] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-slate-100 flex gap-4 items-center">
          <div className="w-20 h-20 bg-slate-50 rounded-[1.25rem] border border-slate-200 overflow-hidden shrink-0">
            <img src="https://images.unsplash.com/photo-1595804369062-817abcbdf787?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 text-lg leading-tight mb-1">Hybrid Cotton Seeds</h3>
            <p className="text-xs font-bold text-slate-500 mb-2">Qty: 2 Packets</p>
            <p className="text-lg font-display font-bold text-slate-900">₹2,500</p>
          </div>
        </div>

        <div className="bg-white rounded-[2.5rem] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-slate-100 relative overflow-hidden mt-4">
           
           <div className="flex justify-between items-end mb-8 relative z-10">
             <div>
               <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-1">Estimated Arrival</h4>
               <p className="text-4xl font-display font-bold text-emerald-600">12 Mins</p>
             </div>
             <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 border border-emerald-100">
               <Truck className="w-6 h-6" />
             </div>
           </div>

           <div className="relative pl-6 space-y-8 z-10 before:absolute before:inset-y-2 before:left-[1.35rem] before:w-0.5 before:bg-slate-100">
             {steps.map((step, i) => (
               <div key={i} className="relative z-10 flex items-start gap-4">
                 <div className={`absolute -left-6 top-0 w-6 h-6 rounded-full flex items-center justify-center border-4 border-white ${step.done && !step.active ? 'bg-emerald-500' : step.active ? 'bg-emerald-500 animate-pulse' : 'bg-slate-200'} `}>
                   {step.done && !step.active && <CheckCircle2 className="w-3 h-3 text-white" />}
                 </div>
                 <div>
                   <h5 className={`font-bold text-sm ${step.active ? 'text-slate-900' : step.done ? 'text-slate-600' : 'text-slate-400'}`}>{step.title}</h5>
                   <p className="text-xs font-bold text-slate-400 mt-0.5 flex items-center gap-1"><Clock className="w-3 h-3" /> {step.time}</p>
                 </div>
               </div>
             ))}
           </div>
        </div>

        <div className="bg-slate-900 rounded-[2rem] p-5 text-white flex items-center justify-between shadow-xl mt-4">
           <div className="flex items-center gap-3">
             <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center border border-slate-700">
                <MapPin className="w-5 h-5 text-emerald-400" />
             </div>
             <div>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Delivery Partner</p>
               <h4 className="font-bold">Ramesh (AgriNex)</h4>
             </div>
           </div>
           <button className="bg-white text-slate-900 px-5 py-2.5 rounded-xl text-sm font-bold active:scale-95 transition-transform">
             Call
           </button>
        </div>
      </div>
        
      {/* Safe area spacer */}
      <div className="h-32 md:h-40 shrink-0 w-full pointer-events-none"></div>
    </div>
  );
}
