import React from 'react';
import { useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import OnboardingPage from './pages/OnboardingPage';
import ChatApp from './pages/ChatApp';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const { user, needsOnboarding } = useAuth();

  if (!user) {
    return <LandingPage />;
  }
  
  if (user.role === 'admin') {
      return <AdminDashboard />;
  }

  if (needsOnboarding) {
    return <OnboardingPage />;
  }

  return <ChatApp />;
}