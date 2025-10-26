export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  rating?: number;
  isError?: boolean;
}

export interface DoctrineTopic {
  id: string;
  name: string;
  description: string;
  keyVerse: string;
}

export interface BiblePassage {
  reference: string;
  text: string;
}

// --- New Types for Auth ---
export type Role = 'user' | 'admin';

export interface User {
  id: string;
  email: string;
  name?: string;
  role: Role;
}

export interface AuthContextType {
  user: User | null;
  needsOnboarding: boolean;
  login: (email: string, role: Role) => void;
  logout: () => void;
  completeOnboarding: (details: OnboardingDetails) => void;
}

export interface OnboardingDetails {
    church: string;
    ageRange: string;
    location: string;
}

// --- New Type for Admin Data Sources ---
export interface DataSource {
  id: string;
  name: string;
  size: string;
  status: 'processing' | 'ready' | 'error';
}