import { create } from 'zustand';

interface User {
  id: string;
  name: string;
  email?: string;
  role: string;
}

interface AppState {
  user: User | null;
  walletAddress: string | null;
  language: string;
  setUser: (user: User | null) => void;
  setWalletAddress: (address: string | null) => void;
  setLanguage: (lang: string) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  walletAddress: null,
  language: 'en-IN',
  setUser: (user) => set({ user }),
  setWalletAddress: (walletAddress) => set({ walletAddress }),
  setLanguage: (language) => set({ language }),
}));
