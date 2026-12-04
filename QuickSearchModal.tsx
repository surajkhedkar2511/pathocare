import React, { useState, useEffect, useRef } from 'react';
import { db } from '../../services/db';
import { Search, FileSpreadsheet, UserPlus, FileText, FlaskConical, Users, X, ChevronRight } from 'lucide-react';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (tab: string) => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or state
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const patients = db.getPatients();
  const reports = db.getReports();
  const tests = db.getTests();

  const pages = [
    { id: 'result-entry', title: 'Test Result Entry & Print', category: 'Pages', icon: FileSpreadsheet },
    { id: 'register', title: 'Patient Registration', category: 'Pages', icon: UserPlus },
    { id: 'reports', title: 'Pathology Reports Archive', category: 'Pages', icon: FileText },
    { id: 'tests', title: 'Test Catalog Master', category: 'Pages', icon: FlaskConical },
    { id: 'patients', title: 'Patients Directory', category: 'Pages', icon: Users },
  ];

  const filteredPages = pages.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));
  const filteredPatients = query.trim().length > 0 
    ? patients.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.id.toLowerCase().includes(query.toLowerCase()) || p.phone.includes(query))
    : [];
  const filteredReports = query.trim().length > 0
    ? reports.filter(r => r.patientName.toLowerCase().includes(query.toLowerCase()) || r.id.toLowerCase().includes(query.toLowerCase()))
    : [];
  const filteredTests = query.trim().length > 0
    ? tests.filter(t => t.name.toLowerCase().includes(query.toLowerCase()) || t.code.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-start justify-center pt-16 md:pt-24 px-4 no-print animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 w-full max-w-2xl overflow-hidden">
        {/* Search Header Input */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-800/40">
          <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patients, reports, tests, or navigate... (ESC to close)"
            className="flex-1 bg-transparent border-none outline-none text-slate-900 dark:text-slate-100 placeholder-slate-400 text-sm font-medium"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-700"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4 text-xs">
          {/* Quick Pages */}
          {filteredPages.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Quick Navigation
              </div>
              <div className="space-y-1">
                {filteredPages.map(page => {
                  const Icon = page.icon;
                  return (
                    <button
                      key={page.id}
                      onClick={() => {
                        onNavigate(page.id);
                        onClose();
                      }}
                      className="w-full text-left p-2.5 rounded-xl flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group font-bold text-slate-800 dark:text-slate-200"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="p-1.5 rounded-lg bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span>{page.title}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Patients Search Results */}
          {filteredPatients.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Patients Found ({filteredPatients.length})
              </div>
              <div className="space-y-1">
                {filteredPatients.slice(0, 5).map(p => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onNavigate('patients');
                      onClose();
                    }}
                    className="w-full text-left p-2.5 rounded-xl flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium text-slate-700 dark:text-slate-300"
                  >
                    <div>
                      <span className="font-extrabold text-slate-900 dark:text-slate-100">{p.name}</span>
                      <span className="text-slate-400 ml-2 font-mono">({p.id})</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-semibold">{p.phone}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Reports Search Results */}
          {filteredReports.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Reports Found ({filteredReports.length})
              </div>
              <div className="space-y-1">
                {filteredReports.slice(0, 5).map(r => (
                  <button
                    key={r.id}
                    onClick={() => {
                      onNavigate('reports');
                      onClose();
                    }}
                    className="w-full text-left p-2.5 rounded-xl flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium text-slate-700 dark:text-slate-300"
                  >
                    <div>
                      <span className="font-extrabold text-slate-900 dark:text-slate-100">{r.patientName}</span>
                      <span className="text-slate-400 ml-2 font-mono">({r.id})</span>
                    </div>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold uppercase">{r.status}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tests Catalog Results */}
          {filteredTests.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Tests in Catalog ({filteredTests.length})
              </div>
              <div className="space-y-1">
                {filteredTests.slice(0, 5).map(t => (
                  <button
                    key={t.id}
                    onClick={() => {
                      onNavigate('tests');
                      onClose();
                    }}
                    className="w-full text-left p-2.5 rounded-xl flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors font-medium text-slate-700 dark:text-slate-300"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-slate-100">{t.name}</span>
                      <span className="text-slate-400 ml-2 font-mono">[{t.code}]</span>
                    </div>
                    <span className="text-[10px] font-extrabold text-red-600 dark:text-red-400">₹{t.price}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {query.trim().length > 0 && filteredPatients.length === 0 && filteredReports.length === 0 && filteredTests.length === 0 && filteredPages.length === 0 && (
            <div className="p-8 text-center text-slate-400 font-semibold">
              No matching results found for "{query}"
            </div>
          )}
        </div>

        {/* Footer Hint */}
        <div className="p-2.5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-800 text-[10px] text-slate-400 flex items-center justify-between px-4 font-mono">
          <span>Press <kbd className="px-1.5 py-0.5 bg-slate-200 dark:bg-slate-700 rounded text-slate-700 dark:text-slate-300 font-bold">ESC</kbd> to exit</span>
          <span>Moreya LIMS Quick Search</span>
        </div>
      </div>
    </div>
  );
};
