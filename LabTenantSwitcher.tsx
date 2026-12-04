import React, { useState, useEffect } from 'react';
import { db } from '../../services/db';
import { LabTenant, LabSettings } from '../../types';

export const LabTenantSwitcher: React.FC = () => {
  const [tenants, setTenants] = useState<LabTenant[]>([]);
  const [currentTenant, setCurrentTenant] = useState<LabTenant | null>(null);
  const [isOpenDropdown, setIsOpenDropdown] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);

  // Form State
  const [labNameMarathi, setLabNameMarathi] = useState('');
  const [labNameEnglish, setLabNameEnglish] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [ownerPhone, setOwnerPhone] = useState('');
  const [ownerEmail, setOwnerEmail] = useState('');
  const [regNo, setRegNo] = useState('');
  const [addressMarathi, setAddressMarathi] = useState('');
  const [addressEnglish, setAddressEnglish] = useState('');
  const [plan, setPlan] = useState<'Free Trial' | 'Pro Lab' | 'Enterprise Chain'>('Pro Lab');

  useEffect(() => {
    loadTenants();
  }, []);

  const loadTenants = () => {
    const list = db.getTenants();
    const active = db.getCurrentTenant();
    setTenants(list);
    setCurrentTenant(active || list[0]);
  };

  const handleSelectTenant = (tenant: LabTenant) => {
    db.setCurrentTenant(tenant);
    setCurrentTenant(tenant);
    setIsOpenDropdown(false);
    // Reload window to re-render all report previews with new tenant settings
    window.location.reload();
  };

  const handleRegisterLab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!labNameEnglish || !ownerName || !ownerPhone) {
      alert('Please fill in Lab Name, Owner Name, and Contact Number.');
      return;
    }

    const defaultSettings: LabSettings = {
      labNameMarathi: labNameMarathi || labNameEnglish,
      labNameEnglish: labNameEnglish,
      regNo: regNo || 'REG/2026/001',
      phone1: ownerPhone,
      phone2: '',
      addressMarathi: addressMarathi || addressEnglish || 'Maharashtra, India',
      addressEnglish: addressEnglish || 'Maharashtra, India',
      logoUrl: '',
      labTechnicianTitle: 'LAB TECHNICIAN',
      pathologistTitle: `${ownerName.toUpperCase()} (M.D. PATH)`,
      defaultGstRate: 0,
      invoicePrefix: 'INV-2026-',
      patientIdPrefix: 'PAT-2026-',
      currencySymbol: '₹',
      showMarathiHeader: true
    };

    const newTenant = db.addTenant({
      labNameMarathi: labNameMarathi || labNameEnglish,
      labNameEnglish,
      ownerName,
      ownerPhone,
      ownerEmail: ownerEmail || `${labNameEnglish.toLowerCase().replace(/[^a-z0-9]/g, '')}@gmail.com`,
      regNo: regNo || 'REG/2026/001',
      addressMarathi: addressMarathi || addressEnglish || 'Maharashtra',
      addressEnglish: addressEnglish || 'Maharashtra',
      plan,
      status: 'Active',
      settings: defaultSettings
    });

    setIsRegisterModalOpen(false);
    loadTenants();
    window.location.reload();
  };

  if (!currentTenant) return null;

  return (
    <div className="relative">
      {/* Active Lab Trigger Button */}
      <button
        onClick={() => setIsOpenDropdown(!isOpenDropdown)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-extrabold text-xs hover:from-emerald-700 hover:to-teal-800 transition-all shadow-md cursor-pointer border border-emerald-400/40"
        title="Switch Laboratory Account (SaaS)"
      >
        <span className="flex items-center gap-1 font-black text-[11px] uppercase tracking-wider text-emerald-100">
          <span>🏢</span> Lab:
        </span>
        <span className="truncate max-w-[140px] md:max-w-[200px] font-black">
          {currentTenant.labNameMarathi || currentTenant.labNameEnglish}
        </span>
        <span className="text-[9.5px] px-1.5 py-0.2 rounded bg-white/20 text-white font-mono font-bold">
          {currentTenant.tenantCode}
        </span>
        <svg className={`w-3.5 h-3.5 transition-transform ${isOpenDropdown ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpenDropdown && (
        <div className="absolute left-0 mt-2 w-80 rounded-xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-800 z-50 p-2 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
              Select Laboratory (SaaS)
            </span>
            <span className="text-[10px] font-semibold text-slate-500">
              {tenants.length} Active Labs
            </span>
          </div>

          <div className="max-h-64 overflow-y-auto py-1 space-y-1">
            {tenants.map((t) => {
              const isSelected = t.id === currentTenant.id;
              return (
                <button
                  key={t.id}
                  onClick={() => handleSelectTenant(t)}
                  className={`w-full text-left p-2.5 rounded-lg text-xs transition-colors flex items-center justify-between ${
                    isSelected
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-700'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex-1 min-w-0 pr-2">
                    <div className="font-bold text-slate-900 dark:text-slate-100 truncate">
                      {t.labNameMarathi || t.labNameEnglish}
                    </div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                      Reg: {t.regNo} • {t.ownerName}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-extrabold ${
                      t.plan === 'Enterprise Chain' ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/60 dark:text-purple-200' :
                      t.plan === 'Pro Lab' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/60 dark:text-blue-200' :
                      'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                    }`}>
                      {t.plan}
                    </span>
                    {isSelected && <span className="text-emerald-600 dark:text-emerald-400 font-black text-xs">✓</span>}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => {
                setIsOpenDropdown(false);
                setIsRegisterModalOpen(true);
              }}
              className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors"
            >
              <span>➕</span> Register New Laboratory / Franchise
            </button>
          </div>
        </div>
      )}

      {/* Register New Lab Modal */}
      {isRegisterModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  🏥 Register New Pathology Laboratory
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Setup new lab account with custom letterhead, Marathi title & reports
                </p>
              </div>
              <button
                onClick={() => setIsRegisterModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRegisterLab} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Lab Name (English) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. APEX DIAGNOSTIC PATHOLOGY LAB"
                  value={labNameEnglish}
                  onChange={(e) => setLabNameEnglish(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Lab Name (Marathi / Devanagari)
                </label>
                <input
                  type="text"
                  placeholder="e.g. अ‍ॅपेक्स पॅथॉलॉजी डायग्नोस्टिक्स"
                  value={labNameMarathi}
                  onChange={(e) => setLabNameMarathi(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Reg / License No.
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. MH-2026/994"
                    value={regNo}
                    onChange={(e) => setRegNo(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    SaaS Subscription Plan
                  </label>
                  <select
                    value={plan}
                    onChange={(e: any) => setPlan(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="Free Trial">Free Trial (14 Days)</option>
                    <option value="Pro Lab">Pro Lab Plan (₹1,499/mo)</option>
                    <option value="Enterprise Chain">Enterprise Chain (₹3,999/mo)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Lab Owner / Doctor Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Rajesh Shinde"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Owner Contact Phone *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 9822012345"
                    value={ownerPhone}
                    onChange={(e) => setOwnerPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Lab Address (Marathi / English)
                </label>
                <input
                  type="text"
                  placeholder="e.g. मेन रोड, बीड / Main Road, Beed"
                  value={addressMarathi}
                  onChange={(e) => {
                    setAddressMarathi(e.target.value);
                    setAddressEnglish(e.target.value);
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-medium"
                />
              </div>

              <div className="pt-3 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsRegisterModalOpen(false)}
                  className="w-1/2 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-md"
                >
                  Create & Switch Lab
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
