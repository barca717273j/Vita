import { useEffect } from 'react';
import { supabase } from './lib/supabase';
import { useAppStore } from './store/useAppStore';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Scene } from './components/3d/Scene';
import { RoutinePanel } from './components/RoutinePanel';
import { AuthPage } from './components/AuthPage';
import { Onboarding } from './components/Onboarding';
import { SmartFAB } from './components/SmartFAB';
import { Loader2 } from 'lucide-react';

export default function App() {
  const { user, profile, setUser, fetchUserData, isLoading } = useAppStore();

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchUserData(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        fetchUserData(session.user.id);
      } else {
        setUser(null);
      }
    });

    return () => subscription.unsubscribe();
  }, [setUser, fetchUserData]);

  if (!user) {
    return <AuthPage />;
  }

  if (profile && !profile.onboarding_completed) {
    return <Onboarding />;
  }

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans">
      <Sidebar />
      
      <main className="flex-1 flex flex-col relative">
        <Topbar />
        
        <div className="flex-1 flex p-8 gap-8 overflow-hidden">
          <div className="flex-1 flex flex-col gap-8 min-w-0">
            <div className="flex-1 min-h-0">
              <Scene />
            </div>
            
            <div className="grid grid-cols-3 gap-6 h-48">
              <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-between group hover:border-indigo-500/30 transition-all cursor-default">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Consistência</span>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">92%</span>
                  <div className="w-12 h-12 rounded-full border-2 border-emerald-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20" />
                  </div>
                </div>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-between group hover:border-purple-500/30 transition-all cursor-default">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Tarefas Concluídas</span>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">128</span>
                  <span className="text-xs text-indigo-400 font-medium">+12 esta semana</span>
                </div>
              </div>
              <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex flex-col justify-between group hover:border-amber-500/30 transition-all cursor-default">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Rank Global</span>
                <div className="flex items-end justify-between">
                  <span className="text-3xl font-bold text-white">#42</span>
                  <span className="text-xs text-amber-500 font-medium">Top 5%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-96 flex-shrink-0">
            <RoutinePanel />
          </div>
        </div>

        <SmartFAB />

        {isLoading && (
          <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="flex flex-col items-center gap-4">
              <Loader2 className="animate-spin text-indigo-500" size={48} />
              <span className="text-slate-400 font-medium">Sincronizando dados...</span>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
