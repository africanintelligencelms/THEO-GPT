import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { DatabaseIcon, BrainCircuitIcon } from '../../components/Icons';

export default function AdminHomePage() {
  const { user } = useAuth();

  return (
    <div>
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Welcome to the Data Foundry
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-3xl">
          This is your central hub for managing, refining, and aligning the AI with your organization's theological standards. Use the tools in the sidebar to upload doctrinal sources and improve model responses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold flex items-center gap-3 text-slate-800 dark:text-slate-200 mb-3">
            <DatabaseIcon className="w-6 h-6 text-blue-500" />
            <span>Manage Data Sources</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Upload foundational documents, commentaries, and theological papers. These sources will serve as the knowledge base for fine-tuning the AI, ensuring its responses are grounded in your chosen materials.
          </p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold flex items-center gap-3 text-slate-800 dark:text-slate-200 mb-3">
            <BrainCircuitIcon className="w-6 h-6 text-emerald-500" />
            <span>Refine Model Responses</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Directly interact with the base model in the "Data Foundry." Test its knowledge, correct its answers, and submit refined responses to create a high-quality dataset for training a custom, doctrinally-aligned version of the AI.
          </p>
        </div>
      </div>
    </div>
  );
}