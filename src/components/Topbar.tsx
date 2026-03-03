import { Coins, Trophy, Zap } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { Shop } from './Shop';

export function Topbar() {
  const { profile } = useAppStore();

  const xpProgress = profile ? (profile.xp % 1000) / 10 : 0;

  return (
    <header className="h-20 border-b border-white/5 bg-slate-950/50 backdrop-blur-md flex items-center justify-between px-8">
      <div className="flex items-center gap-8">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-slate-500">
            <span>Experiência</span>
            <span>{profile?.xp || 0} / {(profile?.level || 1) * 1000}</span>
          </div>
          <div className="w-48 h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-1000 ease-out"
              style={{ width: `${xpProgress}%` }}
            />
          </div>
        </div>

        <div className="h-8 w-px bg-white/5" />

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500">
              <Coins size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 font-bold uppercase">Moedas</span>
              <span className="text-sm text-white font-mono">{profile?.coins || 0}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500">
              <Zap size={18} />
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-500 font-bold uppercase">Streak</span>
              <span className="text-sm text-white font-mono">{profile?.streak || 0} dias</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Shop />
        <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all">
          <Trophy size={18} className="text-amber-400" />
          <span className="text-sm text-white font-medium">Ranking</span>
        </button>
      </div>
    </header>
  );
}
