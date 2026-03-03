export interface Profile {
  id: string;
  username: string;
  full_name: string;
  avatar_url?: string;
  coins: number;
  level: number;
  xp: number;
  streak: number;
  last_check_in?: string;
  onboarding_completed: boolean;
  preferences?: {
    wake_up_time: string;
    main_goal: string;
    org_level: string;
  };
}

export interface Vita {
  id: string;
  user_id: string;
  name: string;
  energy: number;
  happiness: number;
  level: number;
  xp: number;
  appearance_data: {
    items: string[];
  };
}

export interface Routine {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  category: 'health' | 'productivity' | 'mindset' | 'other';
  priority: 'low' | 'medium' | 'high';
  time?: string;
  frequency: 'daily' | 'weekly' | 'custom';
  days_of_week?: number[];
  is_completed: boolean;
  last_completed_at?: string;
  xp_reward: number;
  coin_reward: number;
  created_at: string;
}

export interface ShopItem {
  id: string;
  name: string;
  price: number;
  type: 'furniture' | 'accessory';
  preview_url: string;
}
