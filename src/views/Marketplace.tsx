import { useState } from 'react';
import { MainView } from '../types';
import { mockProducts } from '../data/mockData';
import { Search, Filter, ChevronLeft, Zap, Star, Plus, ShoppingBag, ShoppingCart, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Marketplace({ navigate }: { navigate: (view: MainView) => void }) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'seed', label: 'Seeds' },
    { id: 'fertilizer', label: 'Fertilizers' },
    { id: 'pesticide', label: 'Pesticides' },
    { id: 'organic', label: 'Organic' },
    { id: 'equipment', label: 'Tools' },
  ];

  const filtered = mockProducts.filter(p => 
    (activeCategory === 'all' || p.category === activeCategory) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (product: any) => {
    setCart(prev => [...prev, product]);
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="flex flex-col h-full bg-slate-50 overflow-hidden">
      
      {/* Search Header */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-slate-100 pt-8 pb-4 px-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => navigate('home')} className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center shrink-0">
            <ChevronLeft className="w-5 h-5 text-slate-800" />
          </button>
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-slate-100 shadow-sm flex items-center justify-center bg-white">
            <img src="/agrinex_B.png" alt="AgriNex Logo" className="w-full h-full object-contain p-1" />
          </div>
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-11 pr-4 py-3 font-bold text-slate-800 outline-none focus:ring-2 focus:ring-emerald-500 transition-all shadow-inner"
            />
          </div>
          <button className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center shrink-0 shadow-inner">
            <Filter className="w-5 h-5 text-slate-600" />
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mask-fade pr-4 pb-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl font-bold whitespace-nowrap transition-all border ${
                activeCategory === cat.id 
                ? 'bg-slate-900 border-slate-900 text-white shadow-md' 
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar pt-4 flex flex-col w-full h-full">
        <div className="px-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 content-start">
        <AnimatePresence>
          {filtered.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              key={product.id}
              className="bg-white rounded-3xl p-3 border border-slate-100 shadow-[0_8px_20px_rgba(0,0,0,0.03)] flex flex-col relative overflow-hidden"
            >
              {/* Image & Badges */}
              <div className="aspect-square bg-slate-50 rounded-2xl overflow-hidden relative mb-3">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 bg-gradient-to-r from-emerald-500 to-green-600 px-2 py-1 rounded-lg shadow-sm flex items-center gap-1 backdrop-blur-md border border-white/20">
                   <Zap className="w-3 h-3 text-white fill-white" />
                   <span className="text-[9px] font-bold text-white uppercase tracking-wider">{product.deliveryETA}</span>
                </div>
                {product.discount > 0 && (
                  <div className="absolute top-2 right-2 bg-rose-500 px-2 py-1 rounded-lg text-[9px] font-bold text-white uppercase tracking-wider shadow-sm border border-white/20">
                    {product.discount}% OFF
                  </div>
                )}
              </div>
              
              {/* Details */}
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 truncate">{product.company}</p>
              <h3 className="font-bold text-sm text-slate-800 leading-snug mb-2 line-clamp-2">{product.name}</h3>
              
              <div className="mt-auto flex items-end justify-between pt-2">
                <div>
                  <div className="flex items-center gap-1 mb-0.5">
                    <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                    <span className="text-[10px] font-bold text-slate-500">{product.rating}</span>
                  </div>
                  <p className="font-display font-bold text-lg text-slate-900 tracking-tight flex items-center">
                    ₹{product.price}
                  </p>
                </div>
                <button 
                  onClick={() => addToCart(product)}
                  className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-[1.25rem] border border-emerald-100 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors active:scale-95 shadow-sm"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filtered.length === 0 && (
          <div className="col-span-2 md:col-span-3 lg:col-span-4 py-20 text-center flex flex-col items-center">
             <ShoppingBag className="w-16 h-16 text-slate-200 mb-4" />
             <h3 className="text-xl font-display font-bold text-slate-800 mb-2">No products found</h3>
             <p className="text-sm font-medium text-slate-500">Try adjusting your search or filters.</p>
          </div>
        )}
        </div>

        {/* Safe area spacer */}
        <div className="h-32 md:h-40 shrink-0 w-full pointer-events-none"></div>
      </div>

      {/* Floating Cart Button */}
      {cart.length > 0 && !showCart && (
        <div className="absolute bottom-[100px] right-6 z-40">
          <button 
            onClick={() => setShowCart(true)}
            className="w-14 h-14 bg-emerald-600 outline outline-4 outline-white shadow-[0_10px_20px_rgba(16,185,129,0.3)] rounded-full flex items-center justify-center text-white active:scale-95 transition-all"
          >
            <ShoppingCart className="w-6 h-6" />
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
              {cart.length}
            </div>
          </button>
        </div>
      )}

      {/* Cart Modal */}
      <AnimatePresence>
        {showCart && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowCart(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute bottom-0 left-0 w-full bg-white rounded-t-[2.5rem] z-50 shadow-2xl flex flex-col"
              style={{ maxHeight: '80vh' }}
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center shrink-0">
                <h3 className="text-xl font-display font-bold text-slate-800">Your Cart</h3>
                <button onClick={() => setShowCart(false)} className="w-8 h-8 flex items-center justify-center bg-slate-100 rounded-full text-slate-500">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 overflow-y-auto w-full flex-1 space-y-4">
                {cart.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
                     <img src={item.image} className="w-16 h-16 rounded-xl object-cover" />
                     <div className="flex-1">
                       <h4 className="font-bold text-sm text-slate-800 line-clamp-1">{item.name}</h4>
                       <p className="text-emerald-600 font-bold">₹{item.price}</p>
                     </div>
                  </div>
                ))}
              </div>
              <div className="p-6 bg-slate-50 border-t border-slate-100 pb-32 md:pb-32 shrink-0">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold text-slate-500 uppercase text-xs tracking-wider">Total</span>
                  <span className="text-2xl font-display font-bold text-slate-900">₹{cartTotal}</span>
                </div>
                <button 
                  onClick={() => {
                    alert('Order placed successfully! Redirecting to tracking...');
                    setCart([]);
                    setShowCart(false);
                    navigate('tracking');
                  }}
                  className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-[0_10px_20px_rgba(16,185,129,0.3)] shadow-emerald-500/30 flex justify-center items-center active:scale-95 transition-all"
                >
                  Checkout Now
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
