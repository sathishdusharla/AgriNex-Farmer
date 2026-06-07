import React from 'react';
import { MainView } from '../types';
import { ShoppingCart, Bot, MapPin, Droplets, Map, Stethoscope, Landmark, CloudRain, Wind, Thermometer, Bell, Package } from 'lucide-react';

export default function HomeView({ navigate }: { navigate: (view: MainView) => void }) {
  return (
    <div className="flex flex-col gap-6 p-4 pt-8 md:p-6 h-full overflow-y-auto no-scrollbar w-full">
      
      {/* Header */}
      <div className="flex justify-between items-center px-2 shrink-0 mb-2">
        <div className="flex items-center gap-4 border border-white/20">
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-100 shadow-sm">
            <img src="https://images.unsplash.com/photo-1592982537447-6f2cfdd31ac8?auto=format&fit=crop&q=80&w=150" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1">
              <MapPin className="w-3 h-3 text-emerald-600" /> Rangareddy, TS
            </p>
            <h2 className="text-lg font-bold font-display text-slate-900 leading-tight">Ramesh Kumar</h2>
          </div>
        </div>
        <button className="w-12 h-12 rounded-full bg-white border border-slate-100 shadow-[0_5px_15px_rgba(0,0,0,0.05)] flex items-center justify-center relative">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
        </button>
      </div>

      {/* Atmospheric Weather Card */}
      <div className="bg-slate-900 rounded-[2rem] p-6 text-white relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.15)] group shrink-0 w-full flex flex-col">
        <img src="https://images.unsplash.com/photo-1586771107445-d3af28b64b1f?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay group-hover:scale-105 transition-transform duration-[5s]" alt="Farm" />
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/80 to-slate-900/95 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-400/20 blur-[60px] rounded-full pointer-events-none"></div>
        
        <div className="relative z-10 flex justify-between items-start mb-6">
          <div className="flex flex-col">
            <h1 className="text-7xl font-display font-bold tracking-tighter drop-shadow-lg leading-none">28°</h1>
            <p className="font-bold text-emerald-100 mt-2 flex items-center gap-2">
              <CloudRain className="w-5 h-5 text-emerald-400" /> Light Rain Soon
            </p>
          </div>
          <div className="text-right flex flex-col shrink-0">
             <div className="text-xs font-bold uppercase tracking-widest text-emerald-200/80 mb-1">Today</div>
             <p className="text-sm font-bold">H:32° L:24°</p>
          </div>
        </div>
        
        <div className="relative z-10 grid grid-cols-3 gap-3 pt-5 border-t border-white/10 mt-auto">
          <div className="flex flex-col gap-1 items-center bg-white/5 rounded-xl py-3 border border-white/10 backdrop-blur-md">
            <Thermometer className="w-5 h-5 text-emerald-300" />
            <span className="text-[10px] text-white/60 font-bold uppercase tracking-wider">Humidity</span>
            <span className="text-sm font-bold">65%</span>
          </div>
          <div className="flex flex-col gap-1 items-center bg-white/5 rounded-xl py-3 border border-white/10 backdrop-blur-md">
            <Wind className="w-5 h-5 text-emerald-300" />
            <span className="text-[10px] text-white/60 font-bold uppercase tracking-wider">Wind</span>
            <span className="text-sm font-bold">12 km/h</span>
          </div>
          <div className="flex flex-col gap-1 items-center bg-white/5 rounded-xl py-3 border border-white/10 backdrop-blur-md">
            <Droplets className="w-5 h-5 text-emerald-300" />
            <span className="text-[10px] text-white/60 font-bold uppercase tracking-wider">Rain</span>
            <span className="text-sm font-bold">40%</span>
          </div>
        </div>
      </div>

      {/* Quick Action Grid */}
      <h3 className="font-bold font-display text-lg md:text-2xl text-slate-800 px-2 mt-4 tracking-tight shrink-0">Farm Services</h3>
      <div className="grid grid-cols-4 md:grid-cols-4 gap-3 md:gap-6 shrink-0 z-10 relative">
        <ActionBtn icon={<ShoppingCart className="w-6 md:w-8 h-6 md:h-8 text-emerald-600" />} label="Buy Needs" onClick={() => navigate('market')} bg="bg-emerald-50" />
        <ActionBtn icon={<MapPin className="w-6 md:w-8 h-6 md:h-8 text-indigo-500" />} label="Field Visit" onClick={() => navigate('field-visit')} bg="bg-indigo-50" />
        <ActionBtn icon={<Landmark className="w-6 md:w-8 h-6 md:h-8 text-amber-500" />} label="Sell Crops" onClick={() => navigate('crop-market')} bg="bg-amber-50" />
        <ActionBtn icon={<Package className="w-6 md:w-8 h-6 md:h-8 text-cyan-500" />} label="My Orders" onClick={() => navigate('tracking')} bg="bg-cyan-50" />
      </div>

      {/* Hero Ad / Assistant Banner */}
      <div 
        onClick={() => navigate('assistant')}
        className="mt-4 md:mt-8 bg-gradient-to-r from-emerald-600 to-emerald-800 rounded-[2rem] p-6 md:p-8 flex items-center gap-5 md:gap-8 relative overflow-hidden shadow-[0_15px_30px_rgba(16,185,129,0.3)] border border-emerald-500/30 cursor-pointer active:scale-95 transition-transform shrink-0"
      >
         <div className="absolute top-1/2 right-10 -translate-y-1/2 w-32 h-32 bg-white/20 blur-[40px] rounded-full mix-blend-overlay pointer-events-none"></div>
         <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0 border border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
           <Bot className="w-8 h-8 text-white drop-shadow-md" />
         </div>
         <div className="text-white relative z-10">
           <h3 className="font-bold font-display text-xl mb-1 drop-shadow-sm">Ask Nova AI</h3>
           <p className="text-sm font-medium text-emerald-50 leading-snug">Get real-time answers for pest control & crop yields.</p>
         </div>
      </div>

      {/* Current Actions / Tracking */}
      <h3 className="font-bold font-display text-lg md:text-2xl text-slate-800 px-2 mt-6 md:mt-8 tracking-tight shrink-0">Active Orders</h3>
      <div 
        onClick={() => navigate('tracking')}
        className="bg-white rounded-[2rem] p-5 shadow-[0_10px_30px_rgba(0,0,0,0.04)] border border-slate-100 flex gap-5 items-center cursor-pointer hover:shadow-md transition-shadow shrink-0 mb-6"
      >
        <div className="w-16 h-16 bg-slate-50 rounded-[1.25rem] border border-slate-200 overflow-hidden shrink-0">
          <img src="https://images.unsplash.com/photo-1595804369062-817abcbdf787?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-1">
            <h4 className="font-bold text-slate-800 truncate">Hybrid Cotton Seeds</h4>
            <span className="bg-amber-100 text-amber-700 text-[9px] font-bold uppercase px-2 py-1 rounded-md shrink-0">In Transit</span>
          </div>
          <p className="text-xs text-slate-500 font-medium font-bold mb-3">Order #ANX-9982</p>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-full w-[70%]"></div>
          </div>
          <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest mt-2 flex justify-between">
            <span>Godown Dispatch</span>
            <span>Est: 12 Mins</span>
          </p>
        </div>
      </div>

      {/* Safe Area Spacer */}
      <div className="h-32 md:h-40 shrink-0 border-none w-full"></div>

    </div>
  );
}

function ActionBtn({ icon, label, onClick, bg }: { icon: React.ReactNode, label: string, onClick: () => void, bg: string }) {
  return (
    <button onClick={onClick} className="flex flex-col items-center gap-2 group">
      <div className={`w-16 h-16 md:w-24 md:h-24 ${bg} rounded-[1.5rem] md:rounded-[2rem] flex items-center justify-center shadow-sm border border-slate-100/50 group-hover:scale-105 group-active:scale-95 transition-all outline outline-1 outline-slate-100 outline-offset-1`}>
        {icon}
      </div>
      <span className="text-[11px] md:text-sm font-bold text-slate-700 text-center leading-tight">{label}</span>
    </button>
  );
}
