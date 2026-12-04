import React, { useState } from 'react';
import { Branch } from '../../types';
import { db } from '../../services/db';
import { Building2, ChevronDown } from 'lucide-react';

interface BranchSelectorProps {
  currentBranch: Branch;
  onBranchChange: (branch: Branch) => void;
}

export const BranchSelector: React.FC<BranchSelectorProps> = ({ currentBranch, onBranchChange }) => {
  const branches = db.getBranches();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
      >
        <Building2 className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
        <span className="truncate max-w-[140px]">{currentBranch.name}</span>
        <ChevronDown className="w-3 h-3 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-64 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl z-50 py-1 text-xs">
          <div className="px-3 py-1.5 font-bold text-slate-400 border-b border-slate-100 dark:border-slate-800 uppercase tracking-wider text-[10px]">
            Select Lab Branch
          </div>
          {branches.map(b => (
            <button
              key={b.id}
              onClick={() => {
                onBranchChange(b);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-start gap-2 ${
                currentBranch.id === b.id ? 'bg-brand-50/50 dark:bg-brand-950/30 text-brand-600 dark:text-brand-400 font-bold' : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              <div className="mt-0.5">
                <Building2 className="w-3.5 h-3.5" />
              </div>
              <div>
                <div className="font-bold flex items-center gap-1.5">
                  {b.name}
                  {b.isMain && <span className="bg-brand-100 text-brand-800 text-[9px] px-1 rounded">MAIN</span>}
                </div>
                <div className="text-[10px] text-slate-400 truncate">{b.address}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
