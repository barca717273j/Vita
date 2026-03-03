import { LayoutDashboard, Calendar, ShoppingBag, Settings, LogOut, User } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function Sidebar() {
  const { profile } = useAppStore();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', active: true },
    { icon: Calendar, label: 'Rotinas', active: false },
    { icon: ShoppingBag, label: 'Loja', active: false },
    { icon: Settings, label: 'Ajustes', active: false },
  ];

  return (
    <aside className="w-64 h-full bg-slate-950 border-r border-white/5 flex flex-col p-6">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <span className="text-white font-black text-xl">V</span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">VitaIA</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
              item.active 
                ? "bg-indigo-600/10 text-indigo-400 border border-indigo-500/20" 
                : "text-slate-400 hover:text-white hover:bg-white/5"
            )}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/5">
        <div className="flex items-center gap-3 px-2 mb-6">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 p-0.5">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden">
              <User size={20} className="text-slate-400" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-white truncate w-32">
              {profile?.username || 'Usuário'}
            </span>
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
              Nível {profile?.level || 1}
            </span>
          </div>
        </div>

        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-400/5 transition-all duration-200">
          <LogOut size={20} />
          <span className="font-medium">Sair</span>
        </button>
      </div>
    </aside>
  );
}
