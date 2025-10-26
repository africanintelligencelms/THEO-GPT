import React, { useState } from 'react';
import { generateSimpleResponse } from '../../services/geminiService';
import { SpinnerIcon } from '../../components/Icons';

export default function ModelRefinementPage() {
  const [prompt, setPrompt] = useState('');
  const [baseResponse, setBaseResponse] = useState('');
  const [refinedResponse, setRefinedResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError('');
    setIsSubmitted(false);
    setBaseResponse('');
    setRefinedResponse('');
    try {
      const response = await generateSimpleResponse(prompt);
      setBaseResponse(response);
      setRefinedResponse(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = () => {
    console.log({
      originalPrompt: prompt,
      baseResponse: baseResponse,
      refinedResponse: refinedResponse,
    });
    setIsSubmitted(true);
    // In a real app, you would send this data to your backend
  };
  
  const handleReset = () => {
      setPrompt('');
      setBaseResponse('');
      setRefinedResponse('');
      setIsSubmitted(false);
      setError('');
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Model Refinement Foundry</h2>
      <p className="text-slate-600 dark:text-slate-400 mb-6">Follow the steps below to test, refine, and submit responses to build a high-quality dataset for fine-tuning.</p>

      {isSubmitted && (
        <div className="bg-green-100 dark:bg-green-900/50 border border-green-200 dark:border-green-700 text-green-800 dark:text-green-200 p-4 rounded-lg mb-6">
          <p className="font-semibold">Thank you for your submission!</p>
          <p>Your refined response has been recorded. This data is vital for improving the AI's doctrinal accuracy.</p>
          <button onClick={handleReset} className="mt-2 text-sm font-bold text-green-700 dark:text-green-300 hover:underline">Start New Refinement</button>
        </div>
      )}

      {/* Step 1: Prompt */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md mb-6">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-3">Step 1: Write a Prompt</h3>
        <textarea
          value={prompt}
          onChange={e => setPrompt(e.target.value)}
          placeholder="Enter a question or topic for the AI to address..."
          className="w-full p-3 border border-stone-300 dark:border-slate-600 rounded-lg bg-stone-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[100px]"
          disabled={isLoading || baseResponse !== ''}
        />
        {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim() || baseResponse !== ''}
          className="mt-4 px-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:bg-blue-400 dark:disabled:bg-blue-800 disabled:cursor-not-allowed transition-colors shadow flex items-center gap-2"
        >
          {isLoading && <SpinnerIcon />}
          {isLoading ? 'Generating...' : 'Generate Base Response'}
        </button>
      </div>

      {/* Step 2 & 3: Refine */}
      {baseResponse && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Base Response */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-3">Step 2: Review Base Response</h3>
                <div className="p-4 bg-stone-50 dark:bg-slate-700/50 rounded-lg border border-stone-200 dark:border-slate-600 whitespace-pre-wrap font-mono text-sm min-h-[200px] overflow-y-auto">
                    {baseResponse}
                </div>
            </div>
            {/* Refined Response */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-3">Step 3: Edit & Refine Response</h3>
                <textarea
                    value={refinedResponse}
                    onChange={e => setRefinedResponse(e.target.value)}
                    className="w-full p-3 border border-stone-300 dark:border-slate-600 rounded-lg bg-stone-50 dark:bg-slate-700 focus:ring-2 focus:ring-blue-500 focus:outline-none min-h-[200px]"
                />
                 <button
                    onClick={handleSubmit}
                    disabled={refinedResponse.trim() === baseResponse.trim()}
                    className="mt-4 px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-semibold hover:bg-emerald-700 disabled:bg-emerald-400 dark:disabled:bg-emerald-800 disabled:cursor-not-allowed transition-colors shadow"
                    >
                    Submit Refined Data
                </button>
            </div>
        </div>
      )}
    </div>
  );
}