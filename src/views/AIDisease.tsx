import { useState } from 'react';
import { MainView, DiseaseDetection } from '../types';
import { ChevronLeft, Camera, UploadCloud, RefreshCw, AlertTriangle, CheckCircle, ArrowRight, ShieldAlert, Sparkles, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AIDisease({ navigate }: { navigate: (view: MainView) => void }) {
  const [step, setStep] = useState<'upload' | 'analyzing' | 'result'>('upload');
  const [image, setImage] = useState<string | null>(null);

  const mockResult: DiseaseDetection = {
    diseaseName: "Cotton Leaf Curl Virus (CLCuV)",
    confidence: 96,
    severity: "High",
    cause: "Whitefly (Bemisia tabaci) acting as a vector.",
    recommendation: "Uproot and destroy infected plants immediately. Apply recommended systemic insecticides to control the whitefly vector.",
    medicines: ["Imidacloprid 17.8% SL", "Spiromesifen 22.9% SC"],
    preventionTips: ["Use resistant local varieties", "Maintain crop hygiene", "Use yellow sticky traps"]
  };

  const handleUpload = () => {
    setImage('https://images.unsplash.com/photo-1616850020731-0164db6e5f1f?auto=format&fit=crop&q=80&w=600');
    setStep('analyzing');
    setTimeout(() => {
      setStep('result');
    }, 2500);
  };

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
           <h2 className="font-display font-bold text-lg text-slate-900 leading-tight">AI Crop Scan</h2>
           <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Powered By Nova</p>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-0">
        <AnimatePresence mode="wait">
          
          {step === 'upload' && (
            <motion.div key="upload" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-6 flex flex-col items-center justify-center min-h-[60vh] md:min-h-[70vh]">
               <div className="w-full max-w-sm md:max-w-md aspect-[4/5] md:aspect-square bg-white rounded-[2.5rem] border-2 border-dashed border-emerald-200 p-2 md:p-4 relative shadow-sm">
                 <div className="bg-emerald-50 w-full h-full rounded-[2rem] md:rounded-[2.5rem] flex flex-col items-center justify-center relative overflow-hidden group p-6">
                   
                   <div className="w-20 h-20 md:w-24 md:h-24 bg-emerald-100 rounded-full flex items-center justify-center mb-6 md:mb-8 text-emerald-600 group-hover:scale-110 transition-transform shadow-inner">
                     <Camera className="w-8 h-8 md:w-10 md:h-10" />
                   </div>
                   <h3 className="font-display font-bold text-xl md:text-2xl text-slate-800 mb-2">Upload Leaf Image</h3>
                   <p className="text-slate-500 font-medium text-center text-sm md:text-base max-w-[200px] md:max-w-[250px] mb-8">Take a clear photo of the infected crop leaf.</p>
                   
                   <button onClick={handleUpload} className="bg-slate-900 text-white font-bold px-8 py-4 rounded-2xl shadow-xl flex items-center gap-2 active:scale-95 transition-all">
                     <UploadCloud className="w-5 h-5" /> Browse Gallery
                   </button>
                   
                 </div>
               </div>
               
               <p className="text-xs font-bold text-slate-400 mt-8 flex items-center gap-2 uppercase tracking-wide">
                 <ShieldAlert className="w-4 h-4" /> 98% Diagnostic Accuracy
               </p>
            </motion.div>
          )}

          {step === 'analyzing' && (
             <motion.div key="analyzing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-6 flex flex-col items-center justify-center min-h-[60vh]">
               
               <div className="relative w-48 h-48 mb-8">
                 <div className="absolute inset-0 border-4 border-slate-100 rounded-[2rem]"></div>
                 <div className="absolute inset-0 border-4 border-emerald-500 rounded-[2rem] border-t-transparent animate-spin"></div>
                 {image && <img src={image} className="w-full h-full object-cover rounded-[2rem] p-2 opacity-50" />}
                 
                 <div className="absolute inset-0 flex items-center justify-center">
                   <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-2xl z-10">
                     <SearchScan className="w-8 h-8 text-emerald-500" />
                   </div>
                 </div>
               </div>

               <h3 className="font-display font-bold text-2xl text-slate-900 mb-2">Analyzing Leaf...</h3>
               <p className="text-slate-500 font-medium">Scanning against 10,000+ disease patterns</p>
             </motion.div>
          )}

          {step === 'result' && (
             <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pb-6">
                
                {/* Result Hero */}
                <div className="relative w-full h-72 md:h-96 md:rounded-[3rem] overflow-hidden md:mt-4 md:mx-4 md:w-[calc(100%-2rem)]">
                  <img src={image!} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
                  
                  <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10">
                    <div className="flex items-center gap-2 mb-2">
                       <span className="bg-rose-500 text-white text-[10px] md:text-xs uppercase font-bold tracking-widest px-2.5 md:px-3 py-1 md:py-1.5 rounded-md flex items-center gap-1">
                         <AlertTriangle className="w-3 h-3" /> High Severity
                       </span>
                       <span className="bg-black/50 backdrop-blur-md border border-white/20 text-white text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1">
                         <Sparkles className="w-3 h-3 text-emerald-400" /> {mockResult.confidence}% Match
                       </span>
                    </div>
                    <h2 className="text-3xl font-display font-bold text-white leading-tight">{mockResult.diseaseName}</h2>
                  </div>
                </div>

                <div className="px-5 -mt-4 relative z-10 space-y-4">
                  
                  {/* Action Card */}
                  <div className="bg-white rounded-[2rem] p-6 shadow-[0_10px_30px_rgba(0,0,0,0.06)] border border-rose-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-rose-50 blur-[40px] rounded-full"></div>
                    <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-2">Immediate Action</h4>
                    <p className="text-slate-800 font-medium leading-relaxed mb-4 relative z-10">{mockResult.recommendation}</p>
                    
                    <button className="bg-black text-white w-full py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform">
                      <Sparkles className="w-4 h-4 text-emerald-400" /> Find Nearest Expert
                    </button>
                  </div>

                  {/* Medicines */}
                  <div className="bg-white rounded-[2rem] p-6 shadow-[0_8px_20px_rgba(0,0,0,0.03)] border border-slate-100">
                     <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-4">Recommended Treatment</h4>
                     <div className="space-y-3">
                       {mockResult.medicines.map((med, i) => (
                         <div key={i} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                           <div className="flex items-center gap-3">
                             <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center font-bold">
                               <MapPin className="w-5 h-5" />
                             </div>
                             <span className="font-bold text-slate-800 text-sm">{med}</span>
                           </div>
                           <button onClick={() => navigate('market')} className="text-xs font-bold bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-slate-600 hover:text-white hover:bg-slate-900 transition-colors">
                             Buy
                           </button>
                         </div>
                       ))}
                     </div>
                  </div>

                   {/* Prevention */}
                   <div className="bg-white rounded-[2rem] p-6 shadow-[0_8px_20px_rgba(0,0,0,0.03)] border border-slate-100">
                     <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-4">Prevention Tips</h4>
                     <ul className="space-y-3">
                       {mockResult.preventionTips.map((tip, i) => (
                         <li key={i} className="flex items-start gap-3">
                           <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                           <span className="font-medium text-slate-600 text-sm">{tip}</span>
                         </li>
                       ))}
                     </ul>
                  </div>
                  
                  <button onClick={() => setStep('upload')} className="w-full bg-slate-100 text-slate-600 font-bold py-4 rounded-2xl flex justify-center items-center gap-2 mb-6">
                    <RefreshCw className="w-5 h-5" /> Scan Another Leaf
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

function SearchScan({ className }: { className?: string }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 7V5a2 2 0 0 1 2-2h2"></path>
      <path d="M17 3h2a2 2 0 0 1 2 2v2"></path>
      <path d="M21 17v2a2 2 0 0 1-2 2h-2"></path>
      <path d="M7 21H5a2 2 0 0 1-2-2v-2"></path>
      <line x1="2" y1="12" x2="22" y2="12" className="animate-bounce-slow text-emerald-500"></line>
    </svg>
  );
}
