import React, { useState } from 'react';
import { db } from '../services/db';
import { Database, Download, Upload, RefreshCw, CheckCircle2, AlertTriangle } from 'lucide-react';

export const BackupRestore: React.FC = () => {
  const [restoreJson, setRestoreJson] = useState('');
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleDownloadBackup = () => {
    const jsonStr = db.exportFullBackup();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Morya_Lab_LIMS_Full_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    db.addAuditLog('BACKUP_EXPORTED', 'Backup', 'Exported full JSON database backup file');
    setMsg({ type: 'success', text: 'Full system JSON backup file downloaded successfully!' });
  };

  const handleRestore = () => {
    if (!restoreJson) return;
    const success = db.restoreBackup(restoreJson);
    if (success) {
      db.addAuditLog('BACKUP_RESTORED', 'Backup', 'Restored JSON database backup');
      setMsg({ type: 'success', text: 'Database restored successfully! Reloading portal...' });
      setTimeout(() => window.location.reload(), 1500);
    } else {
      setMsg({ type: 'error', text: 'Invalid JSON backup format. Please check the uploaded file.' });
    }
  };

  const handleResetToSeed = () => {
    if (window.confirm('Are you sure you want to reset all data to default Morya Pathology Lab demo data?')) {
      db.resetToDefaultSeed();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Database className="w-6 h-6 text-red-600" />
          Database Backup, Restore & Reset
        </h2>
        <p className="text-xs text-slate-500">Export complete LIMS database to JSON format for offsite cloud backup, or restore previous state</p>
      </div>

      {msg && (
        <div className={`p-4 rounded-xl text-xs font-bold flex items-center gap-2 ${
          msg.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
        }`}>
          {msg.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <AlertTriangle className="w-5 h-5 text-rose-600" />}
          {msg.text}
        </div>
      )}

      {/* Export Backup Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-600" />
          1. Export Full System Backup
        </h3>
        <p className="text-xs text-slate-500 font-medium">
          Downloads a complete JSON snapshot including all Patients, Test Reports, Invoices, Reagent Inventory, Doctor Ledgers, and Lab Settings.
        </p>
        <button
          onClick={handleDownloadBackup}
          className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow flex items-center gap-2"
        >
          <Download className="w-4 h-4" /> Download JSON Backup File
        </button>
      </div>

      {/* Restore Card */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <Upload className="w-4 h-4 text-purple-600" />
          2. Restore Database from JSON
        </h3>
        <p className="text-xs text-slate-500 font-medium">
          Paste the backup JSON contents below to restore the lab database.
        </p>
        <textarea
          rows={4}
          placeholder="Paste JSON string here..."
          value={restoreJson}
          onChange={e => setRestoreJson(e.target.value)}
          className="w-full p-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 font-mono text-[11px]"
        />
        <button
          onClick={handleRestore}
          disabled={!restoreJson}
          className="px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-extrabold text-xs rounded-xl shadow flex items-center gap-2"
        >
          <Upload className="w-4 h-4" /> Restore Database
        </button>
      </div>

      {/* Reset Card */}
      <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 rounded-2xl p-6 shadow-sm space-y-3">
        <h3 className="text-sm font-black text-rose-900 dark:text-rose-200 flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-rose-600" />
          3. Reset to Default Demo Data
        </h3>
        <p className="text-xs text-rose-800 dark:text-rose-300 font-medium">
          Resets all tables and re-seeds with default demo data (Shital Satle CBC report, LFT, KFT, inventory items).
        </p>
        <button
          onClick={handleResetToSeed}
          className="px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs rounded-xl shadow"
        >
          Reset to Default Seed Data
        </button>
      </div>
    </div>
  );
};
