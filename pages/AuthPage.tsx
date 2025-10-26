import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Role } from '../types';
import { GoogleIcon, BookIcon } from '../components/Icons';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<Role>('user');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      setError('Email is required.');
      return;
    }
    setError('');
    // Mock login/signup
    console.log(`Simulating ${isLogin ? 'Login' : 'Signup'} for ${role}:`, { name, email });
    login(email, role);
  };
  
  const handleGoogleSignIn = () => {
    console.log(`Simulating Google Sign-in for user...`);
    login('user@google.com', 'user');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100 dark:bg-slate-900 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <BookIcon />
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mt-2">
                {isLogin ? 'Welcome Back' : 'Create Your Account'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
                Access your Bible Exposition dashboard.
            </p>
        </div>

        <div className="bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-8">
            <div className="mb-6">
                <div className="flex border-b border-stone-200 dark:border-slate-700">
                    <button onClick={() => setRole('user')} className={`flex-1 py-2 font-semibold text-sm ${role === 'user' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}>
                        User Account
                    </button>
                    <button onClick={() => setRole('admin')} className={`flex-1 py-2 font-semibold text-sm ${role === 'admin' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-slate-500'}`}>
                        Manager Account
                    </button>
                </div>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                    <div>
                        <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1" htmlFor="name">Full Name</label>
                        <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 border border-stone-300 dark:border-slate-600 rounded-lg bg-stone-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                    </div>
                )}
                <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1" htmlFor="email">Email Address</label>
                    <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full p-3 border border-stone-300 dark:border-slate-600 rounded-lg bg-stone-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1" htmlFor="password">Password</label>
                    <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full p-3 border border-stone-300 dark:border-slate-600 rounded-lg bg-stone-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none" />
                </div>
                
                {error && <p className="text-sm text-red-500">{error}</p>}
                
                <button type="submit" className="w-full p-3 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-md">
                    {isLogin ? 'Login' : 'Sign Up'}
                </button>
            </form>
            
            {role === 'user' && (
                <>
                    <div className="my-6 flex items-center">
                        <div className="flex-grow border-t border-stone-300 dark:border-slate-600"></div>
                        <span className="mx-4 text-xs font-semibold text-slate-400">OR</span>
                        <div className="flex-grow border-t border-stone-300 dark:border-slate-600"></div>
                    </div>
                    
                    <button onClick={handleGoogleSignIn} className="w-full flex items-center justify-center gap-3 p-3 rounded-lg border border-stone-300 dark:border-slate-600 font-medium hover:bg-stone-50 dark:hover:bg-slate-700 transition-colors">
                        <GoogleIcon />
                        Sign {isLogin ? 'in' : 'up'} with Google
                    </button>
                </>
            )}

            <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-8">
                {isLogin ? "Don't have an account?" : "Already have an account?"}
                <button onClick={() => setIsLogin(!isLogin)} className="font-semibold text-blue-600 hover:underline ml-1">
                    {isLogin ? 'Sign Up' : 'Login'}
                </button>
            </p>
        </div>
      </div>
    </div>
  );
}