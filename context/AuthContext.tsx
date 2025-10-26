import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { User, AuthContextType, Role, OnboardingDetails } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [needsOnboarding, setNeedsOnboarding] = useState<boolean>(false);

  useEffect(() => {
    // Check localStorage for a saved user session
    const savedUser = localStorage.getItem('authUser');
    const onboardingStatus = localStorage.getItem('needsOnboarding');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setNeedsOnboarding(onboardingStatus === 'true');
    }
  }, []);

  const login = (email: string, role: Role) => {
    // In a real app, this would involve a call to a backend API
    const newUser: User = { id: Date.now().toString(), email, role };
    setUser(newUser);
    localStorage.setItem('authUser', JSON.stringify(newUser));

    if (role === 'user') {
        setNeedsOnboarding(true);
        localStorage.setItem('needsOnboarding', 'true');
    }
  };

  const logout = () => {
    setUser(null);
    setNeedsOnboarding(false);
    localStorage.removeItem('authUser');
    localStorage.removeItem('needsOnboarding');
    localStorage.removeItem('onboardingDetails');
  };

  const completeOnboarding = (details: OnboardingDetails) => {
    // In a real app, you would save these details to your backend
    localStorage.setItem('onboardingDetails', JSON.stringify(details));
    setNeedsOnboarding(false);
    localStorage.setItem('needsOnboarding', 'false');
  };

  const value = {
    user,
    needsOnboarding,
    login,
    logout,
    completeOnboarding,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};