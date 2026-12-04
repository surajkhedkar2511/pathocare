import React, { useState } from 'react';
import { db } from '../services/db';
import { LabSettings } from '../types';
import { Settings as SettingsIcon, Save, CheckCircle2, Building2 } from 'lucide-react';

export const Settings: React.FC = () => {
  const currentSettings = db.getSettings();
  const [formData, setFormData] = useState<LabSettings>(currentSettings);
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (field: keyof LabSettings, val: any) => {
    setFormData(prev => ({ ...prev, [field]: val }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    db.saveSettings(formData);
    db.addAuditLog('SETTINGS_UPDATED', 'Lab Settings', 'Updated lab branding, contact info, and signature configurations');
    setSuccessMsg('Lab Settings saved successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <SettingsIcon className="w-6 h-6 text-red-600" />
          Laboratory Information & Report Template Settings
        </h2>
        <p className="text-xs text-slate-500">Configure Marathi & English headers, NABL registration number, signatures, phone numbers, and invoice defaults</p>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6 text-xs">
        {/* Lab Branding Header Info */}
        <div className="space-y-4">
          <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-red-600" />
            1. Lab Branding & Title Headers
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Marathi Lab Header Title</label>
              <input
                type="text"
                value={formData.labNameMarathi}
                onChange={e => handleChange('labNameMarathi', e.target.value)}
                className="w-full p-2.5 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-extrabold text-red-600 text-sm"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">English Lab Header Title</label>
              <input
                type="text"
                value={formData.labNameEnglish}
                onChange={e => handleChange('labNameEnglish', e.target.value)}
                className="w-full p-2.5 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-black text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Registration No</label>
              <input
                type="text"
                value={formData.regNo}
                onChange={e => handleChange('regNo', e.target.value)}
                className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-bold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Primary Contact Phone</label>
              <input
                type="text"
                value={formData.phone1}
                onChange={e => handleChange('phone1', e.target.value)}
                className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-bold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Secondary Contact Phone</label>
              <input
                type="text"
                value={formData.phone2}
                onChange={e => handleChange('phone2', e.target.value)}
                className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Marathi Address Line</label>
              <input
                type="text"
                value={formData.addressMarathi}
                onChange={e => handleChange('addressMarathi', e.target.value)}
                className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-semibold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">English Address Line</label>
              <input
                type="text"
                value={formData.addressEnglish}
                onChange={e => handleChange('addressEnglish', e.target.value)}
                className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-semibold"
              />
            </div>
          </div>
        </div>

        {/* Signatures & Titles */}
        <div className="space-y-4 border-t border-slate-100 dark:border-slate-800 pt-4">
          <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">
            2. Report Signatures & Designation Titles
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Lab Technician Title</label>
              <input
                type="text"
                value={formData.labTechnicianTitle}
                onChange={e => handleChange('labTechnicianTitle', e.target.value)}
                className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-bold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Pathologist / Doctor Title</label>
              <input
                type="text"
                value={formData.pathologistTitle}
                onChange={e => handleChange('pathologistTitle', e.target.value)}
                className="w-full p-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-black text-sm rounded-xl shadow-lg flex items-center justify-center gap-2"
        >
          <Save className="w-4 h-4" /> Save Lab Settings
        </button>
      </form>
    </div>
  );
};
