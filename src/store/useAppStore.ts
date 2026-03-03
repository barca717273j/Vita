import { create } from 'zustand';
import { Profile, Vita, Routine } from '../types';
import { supabase } from '../lib/supabase';

interface AppState {
  user: any | null;
  profile: Profile | null;
  vita: Vita | null;
  routines: Routine[];
  isLoading: boolean;
  
  setUser: (user: any) => void;
  setProfile: (profile: Profile | null) => void;
  setVita: (vita: Vita | null) => void;
  setRoutines: (routines: Routine[]) => void;
  
  fetchUserData: (userId: string) => Promise<void>;
  completeRoutine: (routineId: string) => Promise<void>;
  addRoutine: (routine: Partial<Routine>) => Promise<void>;
  completeOnboarding: (prefs: any) => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  profile: null,
  vita: null,
  routines: [],
  isLoading: false,

  setUser: (user) => set({ user }),
  setProfile: (profile) => set({ profile }),
  setVita: (vita) => set({ vita }),
  setRoutines: (routines) => set({ routines }),

  fetchUserData: async (userId) => {
    set({ isLoading: true });
    try {
      const [profileRes, vitaRes, routinesRes] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', userId).single(),
        supabase.from('vita').select('*').eq('user_id', userId).single(),
        supabase.from('routines').select('*').eq('user_id', userId).order('created_at', { ascending: false })
      ]);

      if (profileRes.data) set({ profile: profileRes.data });
      if (vitaRes.data) set({ vita: vitaRes.data });
      if (routinesRes.data) set({ routines: routinesRes.data || [] });
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      set({ isLoading: false });
    }
  },

  addRoutine: async (routineData) => {
    const { user } = get();
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('routines')
        .insert([{ ...routineData, user_id: user.id }])
        .select()
        .single();

      if (error) throw error;
      set(state => ({ routines: [data, ...state.routines] }));
    } catch (error) {
      console.error('Error adding routine:', error);
    }
  },

  completeOnboarding: async (prefs) => {
    const { user } = get();
    if (!user) return;

    try {
      const { error: profileError } = await supabase
        .from('profiles')
        .update({ 
          onboarding_completed: true, 
          preferences: prefs 
        })
        .eq('id', user.id);

      if (profileError) throw profileError;

      // Generate base routines based on onboarding
      const baseRoutines = [
        { title: 'Acordar no horário', category: 'productivity', xp_reward: 50, coin_reward: 10, time: prefs.wake_up_time },
        { title: 'Planejar o dia', category: 'productivity', xp_reward: 30, coin_reward: 5 },
        { title: 'Beber água', category: 'health', xp_reward: 20, coin_reward: 2 },
      ];

      await supabase.from('routines').insert(
        baseRoutines.map(r => ({ ...r, user_id: user.id }))
      );

      // Refresh data
      const { data: newProfile } = await supabase.from('profiles').select('*').eq('id', user.id).single();
      const { data: newRoutines } = await supabase.from('routines').select('*').eq('user_id', user.id);
      
      set({ profile: newProfile, routines: newRoutines || [] });
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  },

  completeRoutine: async (routineId) => {
    const { profile, vita, routines } = get();
    if (!profile || !vita) return;

    const routine = routines.find(r => r.id === routineId);
    if (!routine || routine.is_completed) return;

    try {
      // Update routine status
      const { error: routineError } = await supabase
        .from('routines')
        .update({ is_completed: true, last_completed_at: new Date().toISOString() })
        .eq('id', routineId);

      if (routineError) throw routineError;

      // Update XP and Coins
      const newXP = profile.xp + routine.xp_reward;
      const newCoins = profile.coins + routine.coin_reward;
      const newLevel = Math.floor(newXP / 1000) + 1;

      const { error: profileError } = await supabase
        .from('profiles')
        .update({ xp: newXP, coins: newCoins, level: newLevel })
        .eq('id', profile.id);

      if (profileError) throw profileError;

      // Update Vita stats
      const newVitaXP = vita.xp + routine.xp_reward;
      const newVitaLevel = Math.floor(newVitaXP / 1000) + 1;
      const newHappiness = Math.min(100, vita.happiness + 5);

      const { error: vitaError } = await supabase
        .from('vita')
        .update({ xp: newVitaXP, level: newVitaLevel, happiness: newHappiness })
        .eq('user_id', profile.id);

      if (vitaError) throw vitaError;

      if (newLevel > profile.level) {
        // Level up effect
        confetti({
          particleCount: 200,
          spread: 100,
          origin: { y: 0.3 },
          colors: ['#fbbf24', '#f59e0b', '#ffffff']
        });
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('Level Up!', { body: `Parabéns! Você atingiu o nível ${newLevel}!` });
        }
      }

      // Refresh local state
      set(state => ({
        routines: state.routines.map(r => r.id === routineId ? { ...r, is_completed: true } : r),
        profile: state.profile ? { ...state.profile, xp: newXP, coins: newCoins, level: newLevel } : null,
        vita: state.vita ? { ...state.vita, xp: newVitaXP, level: newVitaLevel, happiness: newHappiness } : null
      }));

    } catch (error) {
      console.error('Error completing routine:', error);
    }
  }
}));
