import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { OnboardingDetails } from '../types';
import { BookIcon } from '../components/Icons';

export default function OnboardingPage() {
  const { completeOnboarding } = useAuth();
  const [details, setDetails] = useState<OnboardingDetails>({
    church: '',
    ageRange: '',
    location: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    completeOnboarding(details);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setDetails(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-100 dark:bg-slate-900 p-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
            <BookIcon />
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-200 mt-2">
                Just a few more details...
            </h1>
            <p className="text-slate-500 dark:text-slate-400">
                This helps us tailor your experience.
            </p>
        </div>

        <div className="bg-white dark:bg-slate-800 shadow-xl rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1" htmlFor="church">
                Church / Organization (Optional)
              </label>
              <input 
                id="church" 
                name="church"
                type="text" 
                value={details.church}
                onChange={handleInputChange}
                placeholder="e.g., First Baptist Church"
                className="w-full p-3 border border-stone-300 dark:border-slate-600 rounded-lg bg-stone-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
              />
            </div>
            
            <div>
                <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1" htmlFor="ageRange">
                    Age Range
                </label>
                <select 
                    id="ageRange" 
                    name="ageRange"
                    value={details.ageRange}
                    onChange={handleInputChange}
                    className="w-full p-3 border border-stone-300 dark:border-slate-600 rounded-lg bg-stone-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    required
                >
                    <option value="" disabled>Select your age...</option>
                    <option value="under-18">Under 18</option>
                    <option value="18-24">18-24</option>
                    <option value="25-34">25-34</option>
                    <option value="35-44">35-44</option>
                    <option value="45-54">45-54</option>
                    <option value="55+">55+</option>
                </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1" htmlFor="location">
                Location (City, Country)
              </label>
              <input 
                id="location" 
                name="location"
                type="text" 
                value={details.location}
                onChange={handleInputChange}
                placeholder="e.g., Nashville, USA"
                className="w-full p-3 border border-stone-300 dark:border-slate-600 rounded-lg bg-stone-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
                required
              />
            </div>

            <button 
              type="submit" 
              className="w-full p-3 mt-4 rounded-lg bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-md"
            >
              Get Started
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}