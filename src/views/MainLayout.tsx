import React, { useState } from 'react';
import { MainView } from '../types';
import { Home, ShoppingBag, Bot, User, Stethoscope, Droplets, Map, Landmark, Package, BookOpen, ArrowRightLeft } from 'lucide-react';
import HomeView from './Home';
import Marketplace from './Marketplace';
import Profile from './Profile';
import AIAssistant from './AIAssistant';
import AIDisease from './AIDisease';
import CropMarket from './CropMarket';
import SoilTest from './SoilTest';
import Tracking from './Tracking';
import FieldVisit from './FieldVisit';

export default function MainLayout({ onLogout }: { onLogout: () => void }) {
  const [currentView, setCurrentView] = useState<MainView>('home');
  
  return (
    <div className="flex-1 flex flex-col bg-slate-50 w-full relative overflow-hidden">
      
      {/* Dynamic Content Area */}
      <div className="flex-1 w-full h-full relative z-0 flex flex-col overflow-hidden">
        <div className="w-full max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto flex-1 flex flex-col h-full overflow-hidden relative">
          {currentView === 'home' && <HomeView navigate={setCurrentView} />}
          {currentView === 'market' && <Marketplace navigate={setCurrentView} />}
          {currentView === 'assistant' && <AIAssistant navigate={setCurrentView} />}
          {currentView === 'disease' && <AIDisease navigate={setCurrentView} />}
          {currentView === 'crop-market' && <CropMarket navigate={setCurrentView} />}
          {currentView === 'soil' && <SoilTest navigate={setCurrentView} />}
          {currentView === 'tracking' && <Tracking navigate={setCurrentView} />}
          {currentView === 'profile' && <Profile onLogout={onLogout} />}
          {currentView === 'field-visit' && <FieldVisit navigate={setCurrentView} />}
          
          {/* Stub for views not yet implemented in detail in this demo file */}
          {['learning'].includes(currentView) && (
             <PlaceholderView view={currentView} navigate={setCurrentView} />
          )}
        </div>
      </div>

      {/* Modern Bottom Navigation */}
      {currentView !== 'assistant' && (
      <div className="absolute bottom-0 left-0 w-full z-50 pointer-events-none" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="w-full h-full absolute inset-0 bg-white/90 backdrop-blur-2xl border-t border-slate-100 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] pointer-events-auto"></div>
        <div className="w-full max-w-lg md:max-w-2xl lg:max-w-4xl mx-auto px-6 py-4 md:py-5 flex justify-between items-center rounded-t-[2rem] relative z-10 pointer-events-auto">
          <NavBtn active={currentView === 'home'} onClick={() => setCurrentView('home')} icon={<Home className="w-6 h-6 md:w-7 md:h-7" />} label="Home" />
          <NavBtn active={currentView === 'market'} onClick={() => setCurrentView('market')} icon={<ShoppingBag className="w-6 h-6 md:w-7 md:h-7" />} label="Market" />
          
          <div className="relative -top-8 md:-top-10 shrink-0">
             <button 
               onClick={() => setCurrentView('assistant')}
               className="bg-emerald-600 shadow-[0_10px_20px_rgba(16,185,129,0.4),inset_0_2px_rgba(255,255,255,0.3)] text-white w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center active:scale-95 transition-all outline outline-8 outline-white stroke-white stroke-2"
             >
               <Bot className="w-8 h-8 md:w-10 md:h-10 drop-shadow-md" />
             </button>
          </div>
          
          <NavBtn active={currentView === 'crop-market'} onClick={() => setCurrentView('crop-market')} icon={<ArrowRightLeft className="w-6 h-6 md:w-7 md:h-7" />} label="Trade" />
          <NavBtn active={currentView === 'profile'} onClick={() => setCurrentView('profile')} icon={<User className="w-6 h-6 md:w-7 md:h-7" />} label="Profile" />
        </div>
      </div>
      )}
    </div>
  );
}

function NavBtn({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 px-3 py-1 transition-all group ${active ? 'text-emerald-700' : 'text-slate-400 hover:text-slate-600'}`}
    >
      <div className={`${active ? 'scale-110 drop-shadow-sm' : 'group-hover:scale-105'} transition-transform`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold tracking-wide">{label}</span>
      {active && <div className="absolute -bottom-2 md:-bottom-3 w-1 h-1 bg-emerald-600 rounded-full"></div>}
    </button>
  );
}

function PlaceholderView({ view, navigate }: { view: string, navigate: any }) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8 text-center text-slate-500 max-w-md mx-auto">
      <h2 className="text-2xl font-bold font-display text-slate-900 mb-2 capitalize">{view.replace('-', ' ')}</h2>
      <p className="mb-6 font-medium">This module is part of the agricultural super app ecosystem.</p>
      <button onClick={() => navigate('home')} className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800">Return Home</button>
    </div>
  );
}
