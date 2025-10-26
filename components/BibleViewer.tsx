
import React from 'react';
import { BiblePassage } from '../types';
import { QuoteIcon } from './Icons';

interface BibleViewerProps {
  passage: BiblePassage;
}

export const BibleViewer: React.FC<BibleViewerProps> = ({ passage }) => {
  return (
    <div className="p-4 rounded-lg bg-amber-50 dark:bg-slate-800 border border-amber-200 dark:border-slate-700 shadow-sm h-full flex flex-col">
      <h3 className="text-lg font-bold mb-3 flex items-center gap-2 text-amber-800 dark:text-amber-300">
        <QuoteIcon />
        <span>{passage.reference}</span>
      </h3>
      <div className="text-base leading-relaxed text-slate-700 dark:text-slate-300 prose prose-slate dark:prose-invert max-w-none">
        <p className="italic">
          "{passage.text}"
        </p>
      </div>
    </div>
  );
};
