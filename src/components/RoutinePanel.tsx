import { useState } from 'react';
import { Plus, CheckCircle2, Circle, Trash2, Calendar, Clock, Tag } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function RoutinePanel() {
  const { routines, completeRoutine } = useAppStore();
  const [isAdding, setIsAdding] = useState(false);

  const handleComplete = async (id: string) => {
    await completeRoutine(id);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#4f46e5', '#8b5cf6', '#10b981']
    });
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/50 backdrop-blur-sm border-l border-white/5 p-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-semibold text-white">Minha Rotina</h2>
        <button 
          onClick={() => setIsAdding(true)}
          className="p-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {routines.map((routine) => (
            <motion.div
              key={routine.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={cn(
                "group relative p-4 rounded-xl border transition-all duration-300",
                routine.is_completed 
                  ? "bg-emerald-500/10 border-emerald-500/20" 
                  : "bg-white/5 border-white/10 hover:border-indigo-500/50"
              )}
            >
              <div className="flex items-start gap-4">
                <button 
                  onClick={() => handleComplete(routine.id)}
                  disabled={routine.is_completed}
                  className={cn(
                    "mt-1 transition-colors",
                    routine.is_completed ? "text-emerald-500" : "text-slate-500 hover:text-indigo-400"
                  )}
                >
                  {routine.is_completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </button>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className={cn(
                      "font-medium transition-all",
                      routine.is_completed ? "text-emerald-500/70 line-through" : "text-white"
                    )}>
                      {routine.title}
                    </h3>
                    {routine.priority === 'high' && (
                      <span className="px-1.5 py-0.5 bg-red-500/10 text-red-500 text-[8px] font-black uppercase rounded border border-red-500/20">Alta</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                      <Tag size={12} className="text-indigo-400/50" /> {routine.category}
                    </span>
                    {routine.time && (
                      <span className="text-[10px] text-slate-500 flex items-center gap-1">
                        <Clock size={12} className="text-purple-400/50" /> {routine.time}
                      </span>
                    )}
                    <span className="text-[10px] text-amber-500 font-bold">
                      +{routine.xp_reward} XP
                    </span>
                  </div>
                </div>

                <button className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 transition-all">
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {routines.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-slate-500 text-center">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
              <Calendar size={32} />
            </div>
            <p className="text-sm">Nenhuma tarefa para hoje.<br/>Comece criando uma nova!</p>
          </div>
        )}
      </div>
    </div>
  );
}
