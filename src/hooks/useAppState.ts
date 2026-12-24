import { createContext, useContext } from 'react';
import { AppState } from '../types';

export interface AppContextValue {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  update: (patch: Partial<AppState> | ((prev: AppState) => Partial<AppState>)) => void;
  recordStudy: (module: keyof AppState['scores'], correct: number, total: number, exerciseId?: string, answers?: Record<string, string>) => void;
  toggleTheme: () => void;
  resetAll: () => void;
}

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
