import React, { createContext, useContext, useReducer } from 'react';
import type { ReactNode } from 'react';
import type { AppState, AppAction, UserType } from '@/types';

const initialState: AppState = {
  isAuthenticated: false,
  userId: null,
  userType: null,
  userAlias: null,
  authView: 'login',
  activeTab: 'welcome',
  chatMessages: [],
  triageResult: null,
  mapFilter: 'all',
  selectedLocation: null,
  healthCards: [
    {
      id: 'card-1',
      testName: 'Prueba VIH',
      testType: 'vih',
      result: 'negative',
      date: '2025-03-15',
      institution: 'Clínica del Norte',
      isEncrypted: true,
    },
    {
      id: 'card-2',
      testName: 'Prueba Sífilis',
      testType: 'sifilis',
      result: 'negative',
      date: '2025-03-15',
      institution: 'Clínica del Norte',
      isEncrypted: true,
    },
  ],
  settings: {
    alias: 'ZS-2847-91A3',
    biometricLock: true,
    notifications: true,
  },
};

function generateAlias(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rand = (n: number) =>
    Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `ZS-${rand(4)}-${rand(4)}`;
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_TAB':
      return { ...state, activeTab: action.tab };
    case 'ADD_MESSAGE':
      return { ...state, chatMessages: [...state.chatMessages, action.message] };
    case 'SET_CHAT_HISTORY':
      return { ...state, chatMessages: action.messages };
    case 'SET_TRIAGE_RESULT':
      return { ...state, triageResult: action.result };
    case 'SET_MAP_FILTER':
      return { ...state, mapFilter: action.filter };
    case 'SET_SELECTED_LOCATION':
      return { ...state, selectedLocation: action.location };
    case 'ADD_HEALTH_CARD':
      return { ...state, healthCards: [...state.healthCards, action.card] };
    case 'SET_HEALTH_CARDS':
      return { ...state, healthCards: action.cards };
    case 'UPDATE_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.settings } };
    case 'CLEAR_ALL_DATA':
      return { ...initialState };
    case 'LOGIN': {
      const alias =
        action.userType === 'anonymous'
          ? action.alias || generateAlias()
          : action.alias || generateAlias();
      return {
        ...state,
        isAuthenticated: true,
        userId: action.userId,
        userType: action.userType as UserType,
        userAlias: alias,
        settings: { ...state.settings, alias },
      };
    }
    case 'LOGOUT':
      return { ...initialState };
    case 'SET_AUTH_VIEW':
      return { ...state, authView: action.view };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
