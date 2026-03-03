import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X, Coins, Check, Sparkles } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { ShopItem } from '../types';

const ITEMS: ShopItem[] = [
  { id: 'plant_1', name: 'Planta Zen', price: 200, type: 'furniture', preview_url: '🌿' },
  { id: 'lamp_1', name: 'Luminária Neon', price: 500, type: 'furniture', preview_url: '💡' },
  { id: 'hat_1', name: 'Boné Estiloso', price: 350, type: 'accessory', preview_url: '🧢' },
  { id: 'glasses_1', name: 'Óculos Tech', price: 800, type: 'accessory', preview_url: '🕶️' },
];

export function Shop() {
  const [isOpen, setIsOpen] = useState(false);
  const { profile, vita, setProfile, setVita } = useAppStore();

  const handleBuy = (item: ShopItem) => {
    if (!profile || !vita || profile.coins < item.price) return;
    if (vita.appearance_data.items.includes(item.id)) return;

    // In a real app, this would be a Supabase call
    const newCoins = profile.coins - item.price;
    const newItems = [...vita.appearance_data.items, item.id];

    setProfile({ ...profile, coins: newCoins });
    setVita({ ...vita, appearance_data: { items: newItems } });
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
      >
        <ShoppingBag size={18} className="text-indigo-400" />
        <span className="text-sm text-white font-medium">Loja</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-2xl bg-slate-900 border border-white/10 rounded-[40px] p-10 shadow-2xl relative z-10"
            >
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-500/20 rounded-2xl text-indigo-400">
                    <ShoppingBag size={32} />
                  </div>
                  <div>
                    <h2 className="text-3xl font-bold text-white">Loja do Vita</h2>
                    <p className="text-slate-400 text-sm">Personalize seu companheiro e seu quarto</p>
                  </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-2 text-slate-500 hover:text-white transition-colors">
                  <X size={32} />
                </button>
              </div>

              <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl px-4 py-2 w-fit mb-8">
                <Coins size={20} className="text-amber-500" />
                <span className="text-xl font-bold text-white">{profile?.coins || 0}</span>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {ITEMS.map((item) => {
                  const isOwned = vita?.appearance_data.items.includes(item.id);
                  const canAfford = (profile?.coins || 0) >= item.price;

                  return (
                    <div 
                      key={item.id}
                      className="bg-white/5 border border-white/10 rounded-[32px] p-6 flex flex-col items-center text-center group hover:border-indigo-500/30 transition-all"
                    >
                      <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500">
                        {item.preview_url}
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                      <p className="text-xs text-slate-500 uppercase tracking-widest mb-6">{item.type === 'furniture' ? 'Móvel' : 'Acessório'}</p>
                      
                      <button
                        disabled={isOwned || !canAfford}
                        onClick={() => handleBuy(item)}
                        className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                          isOwned 
                            ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 cursor-default'
                            : canAfford
                              ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
                              : 'bg-white/5 text-slate-600 border border-white/5 cursor-not-allowed'
                        }`}
                      >
                        {isOwned ? (
                          <>
                            <Check size={20} /> Adquirido
                          </>
                        ) : (
                          <>
                            <Coins size={18} /> {item.price}
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
