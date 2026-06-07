import { useState, useRef, useEffect } from 'react';
import { MainView } from '../types';
import { ChevronLeft, Send, Mic, Sparkles, Image as ImageIcon, Bot, User } from 'lucide-react';

export default function AIAssistant({ navigate }: { navigate: (view: MainView) => void }) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Namaste Ramesh! I am Nova, your AI farm assistant. How can I help you with your cotton or paddy crops today?' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    
    // Mock AI response
    setTimeout(() => {
      let reply = "Based on the current weather and your soil profile, I recommend applying NPK fertilizer next week before the light rains.";
      if (userMsg.toLowerCase().includes('price') || userMsg.toLowerCase().includes('cotton')) {
        reply = "Today's cotton MSP is ₹7,020 per quintal. Local market rates in Rangareddy are currently around ₹7,150. Would you like me to connect you with nearby merchants?";
      } else if (userMsg.toLowerCase().includes('disease')) {
         reply = "I understand you are worried about disease. Have you noticed any whiteflies or leaf curling? You can use the 'Scan' tool to upload a picture of the leaf for me to analyze.";
      }
      setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden">
      
      {/* Header */}
      <div className="sticky top-0 z-20 bg-slate-900 border-b border-white/10 px-4 py-4 md:py-6 shadow-xl flex items-center gap-4 rounded-b-[2rem]">
         <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 to-slate-900 rounded-b-[2rem] pointer-events-none opacity-80"></div>
         <button onClick={() => navigate('home')} className="w-10 h-10 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center shrink-0 relative z-10 text-white hover:bg-white/20 transition-colors">
           <ChevronLeft className="w-5 h-5" />
         </button>
         <div className="relative z-10 flex items-center gap-3">
           <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center shadow-lg border border-white/20 overflow-hidden">
             <img src="/agrinex_W.png" alt="AgriNex Logo" className="w-full h-full object-contain p-1" />
           </div>
           <div>
             <h2 className="font-display font-bold text-lg text-white leading-tight">Nova Assistant</h2>
             <p className="text-[10px] font-bold text-emerald-300 uppercase tracking-widest flex items-center gap-1">
               <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span> Online
             </p>
           </div>
         </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-4 pb-6 font-medium">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
            
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-slate-200' : 'bg-emerald-100 text-emerald-600'}`}>
              {msg.role === 'user' ? <User className="w-5 h-5 text-slate-500" /> : <Sparkles className="w-4 h-4" />}
            </div>
            
            <div className={`max-w-[75%] p-4 rounded-[1.5rem] shadow-[0_5px_15px_rgba(0,0,0,0.02)] ${
              msg.role === 'user' 
              ? 'bg-slate-900 text-white rounded-tr-sm' 
              : 'bg-white text-slate-800 rounded-tl-sm border border-slate-100'
            }`}>
              <p className="text-sm leading-relaxed">{msg.content}</p>
            </div>
          </div>
        ))}
        {messages.length > 0 && messages[messages.length - 1].role === 'user' && (
           <div className="flex gap-3">
             <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
               <Sparkles className="w-4 h-4 animate-spin" />
             </div>
             <div className="bg-white p-4 rounded-[1.5rem] rounded-tl-sm border border-slate-100 shadow-sm flex gap-1 items-center h-12">
               <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
               <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
               <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* AI Tool Shortcuts */}
      <div className="px-4 pb-3 flex gap-2 overflow-x-auto no-scrollbar shrink-0">
         <button onClick={() => navigate('disease')} className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-700 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap shrink-0 active:scale-95 transition-transform">
           <Sparkles className="w-4 h-4" /> AI Disease Scan
         </button>
         <button onClick={() => navigate('soil')} className="flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-700 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap shrink-0 active:scale-95 transition-transform">
           <Sparkles className="w-4 h-4" /> Analyse Soil
         </button>
         <button onClick={() => navigate('crop-market')} className="flex items-center gap-2 bg-amber-50 border border-amber-100 text-amber-700 px-4 py-2.5 rounded-xl font-bold text-xs whitespace-nowrap shrink-0 active:scale-95 transition-transform">
           <Sparkles className="w-4 h-4" /> Market Advisor
         </button>
      </div>

      {/* Input Area */}
      <div className="w-full px-4 pt-0 bg-slate-50 shrink-0" style={{ paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))' }}>
        <div className="bg-white p-2 rounded-[2rem] shadow-[0_10px_40px_rgba(0,0,0,0.06)] border border-slate-200 flex items-center gap-2 max-w-2xl mx-auto">
           <button className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-full transition-colors shrink-0">
             <ImageIcon className="w-5 h-5" />
           </button>
           <input 
             type="text" 
             value={input}
             onChange={(e) => setInput(e.target.value)}
             onKeyDown={(e) => e.key === 'Enter' && handleSend()}
             placeholder="Ask about crops, weather, or prices..."
             className="flex-1 bg-transparent border-none outline-none text-sm text-slate-800 font-medium px-2 placeholder:text-slate-400"
           />
           {input.trim() ? (
             <button onClick={handleSend} className="w-12 h-12 bg-emerald-600 text-white rounded-[1.5rem] flex items-center justify-center shrink-0 shadow-md active:scale-95 transition-transform">
               <Send className="w-5 h-5" />
             </button>
           ) : (
             <button className="w-12 h-12 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center shrink-0 shadow-md active:scale-95 transition-transform">
               <Mic className="w-5 h-5" />
             </button>
           )}
        </div>
      </div>
      
    </div>
  );
}
