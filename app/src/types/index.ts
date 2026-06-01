export type TabType = 'welcome' | 'triage' | 'map' | 'card';
export type UserType = 'registered' | 'anonymous';

export interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
  isRiskCard?: boolean;
  riskLevel?: 'low' | 'medium' | 'high';
  recommendedTests?: string[];
  riskDescription?: string;
}

export interface TriageResult {
  riskLevel: 'low' | 'medium' | 'high';
  description: string;
  recommendedTests: string[];
}

export interface TestCenter {
  id: string;
  name: string;
  type: 'hospital' | 'pharmacy' | 'ngo';
  address: string;
  phone: string;
  hours: string;
  lat: number;
  lng: number;
  services: string[];
  isFree: boolean;
}

export interface HealthCard {
  id: string;
  testName: string;
  testType: 'vih' | 'sifilis' | 'hepatitis' | 'clamidia' | 'general';
  result: 'negative' | 'positive' | 'pending';
  date: string;
  institution: string;
  isEncrypted: boolean;
}

export interface AppState {
  isAuthenticated: boolean;
  userId: string | null;
  userType: UserType | null;
  userAlias: string | null;
  authView: 'login' | 'register';
  activeTab: TabType;
  chatMessages: Message[];
  triageResult: TriageResult | null;
  mapFilter: 'all' | 'hospital' | 'pharmacy' | 'ngo' | 'free';
  selectedLocation: TestCenter | null;
  healthCards: HealthCard[];
  settings: {
    alias: string;
    biometricLock: boolean;
    notifications: boolean;
  };
}

export type AppAction =
  | { type: 'SET_TAB'; tab: TabType }
  | { type: 'ADD_MESSAGE'; message: Message }
  | { type: 'SET_CHAT_HISTORY'; messages: Message[] }
  | { type: 'SET_TRIAGE_RESULT'; result: TriageResult }
  | { type: 'SET_MAP_FILTER'; filter: AppState['mapFilter'] }
  | { type: 'SET_SELECTED_LOCATION'; location: TestCenter | null }
  | { type: 'ADD_HEALTH_CARD'; card: HealthCard }
  | { type: 'SET_HEALTH_CARDS'; cards: HealthCard[] }
  | { type: 'UPDATE_SETTINGS'; settings: Partial<AppState['settings']> }
  | { type: 'CLEAR_ALL_DATA' }
  | { type: 'LOGIN'; userType: UserType; alias?: string; userId: string }
  | { type: 'LOGOUT' }
  | { type: 'SET_AUTH_VIEW'; view: 'login' | 'register' };
