import { create } from 'zustand';

export type ThemeMode = 'light' | 'dark' | 'system';
const KEY = 'drc.theme';
const media = window.matchMedia('(prefers-color-scheme: dark)');

function apply(mode: ThemeMode) {
  const dark = mode === 'dark' || (mode === 'system' && media.matches);
  document.documentElement.classList.toggle('dark', dark);
}

export const useTheme = create<{ mode: ThemeMode; setMode: (m: ThemeMode) => void }>(set => ({
  mode: (localStorage.getItem(KEY) as ThemeMode) || 'system',
  setMode: mode => { localStorage.setItem(KEY, mode); apply(mode); set({ mode }); },
}));

apply(useTheme.getState().mode);
media.addEventListener('change', () => useTheme.getState().mode === 'system' && apply('system'));
