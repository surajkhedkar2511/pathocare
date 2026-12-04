import React, { useState, useEffect } from 'react';
import { db } from '../services/db';
import { LabTenant } from '../types';
import { Building2, Plus, CheckCircle2, Award, Users, FileSpreadsheet, ExternalLink, ShieldCheck } from 'lucide-react';

export const LabTenantsManagement: React.FC = () => {
  const [tenants, setTenants] = useState<LabTenant[]>([]);
  const [currentTenant, setCurrentTenant] = useState<LabTenant | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const list = db.getTenants();
    const active = db.getCurrentTenant();
    setTenants(list);
    setCurrentTenant(active || list[0]);
  };

  const handleSwitchTenant = (t: LabTenant) => {
    db.setCurrentTenant(t);
    setCurrentTenant(t);
    window.location.reload();
  };

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      {/* SaaS Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Multi-Tenant SaaS Platform
            </span>
            <span className="text-xs text-slate-400">v2.4 Production Engine</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight flex items-center gap-2">
            <Building2 className="w-7 h-7 text-emerald-400" /> Multi-Lab SaaS Tenant Hub
          </h1>
          <p className="text-xs md:text-sm text-slate-300 max-w-2xl">
            Empower hundreds of pathology lab owners to manage their diagnostic centers, letterheads, Marathi reports, doctor referrals, and billing under isolated laboratory accounts.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-center border border-white/10">
            <div className="text-xl font-black text-emerald-400">{tenants.length}</div>
            <div className="text-[10px] font-semibold text-slate-300">Registered Labs</div>
          </div>
          <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-center border border-white/10">
            <div className="text-xl font-black text-amber-400">100%</div>
            <div className="text-[10px] font-semibold text-slate-300">Marathi Enabled</div>
          </div>
        </div>
      </div>

      {/* Lab SaaS Tenants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {tenants.map((t) => {
          const isActive = currentTenant?.id === t.id;
          return (
            <div
              key={t.id}
              className={`rounded-2xl bg-white dark:bg-slate-900 p-5 border transition-all duration-200 flex flex-col justify-between shadow-lg relative ${
                isActive
                  ? 'border-emerald-500 ring-2 ring-emerald-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              {isActive && (
                <div className="absolute -top-3 right-4 bg-emerald-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> ACTIVE LAB SESSION
                </div>
              )}

              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 flex items-center justify-center font-black text-lg border border-slate-200 dark:border-slate-700">
                    🏥
                  </div>
                  <span className={`text-xs px-2.5 py-0.5 rounded-full font-black ${
                    t.plan === 'Enterprise Chain' ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300' :
                    t.plan === 'Pro Lab' ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300' :
                    'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                  }`}>
                    {t.plan}
                  </span>
                </div>

                <h3 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                  {t.labNameMarathi || t.labNameEnglish}
                </h3>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  {t.labNameEnglish}
                </p>

                <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Reg No:</span>
                    <span className="font-mono font-bold text-slate-900 dark:text-slate-100">{t.regNo}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Owner Doctor:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{t.ownerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Contact:</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{t.ownerPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Location:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[160px]">{t.addressMarathi || t.addressEnglish}</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mt-4 flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-400">
                  Code: <strong className="text-slate-700 dark:text-slate-300 font-mono">{t.tenantCode}</strong>
                </span>

                <button
                  onClick={() => handleSwitchTenant(t)}
                  disabled={isActive}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors ${
                    isActive
                      ? 'bg-slate-100 dark:bg-slate-800 text-slate-400 cursor-default'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
                  }`}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {isActive ? 'Current Session' : 'Switch To Lab'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
