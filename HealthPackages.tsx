import React, { useState } from 'react';
import { db } from '../services/db';
import { HealthPackage } from '../types';
import { Package, Plus, CheckCircle2 } from 'lucide-react';
import { Modal } from '../components/common/Modal';

export const HealthPackages: React.FC = () => {
  const packages = db.getPackages();
  const tests = db.getTests();
  const settings = db.getSettings();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [packagePrice, setPackagePrice] = useState(1499);
  const [selectedTestIds, setSelectedTestIds] = useState<string[]>(['test-cbc', 'test-lft']);

  const handleSavePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || selectedTestIds.length === 0) return;

    const selectedTests = tests.filter(t => selectedTestIds.includes(t.id));
    const origPrice = selectedTests.reduce((sum, t) => sum + t.price, 0);

    const newPkg: HealthPackage = {
      id: 'pkg-' + Date.now(),
      code: 'PKG-' + Date.now().toString().slice(-4),
      name,
      description,
      testIds: selectedTestIds,
      testNames: selectedTests.map(t => t.name),
      originalPrice: origPrice,
      packagePrice,
      discountPercentage: Math.round(((origPrice - packagePrice) / origPrice) * 100)
    };

    db.savePackage(newPkg);
    db.addAuditLog('PACKAGE_CREATED', 'Health Packages', `Created health package ${name} (${settings.currencySymbol}${packagePrice})`);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Package className="w-6 h-6 text-red-600" />
            Health Checkup Packages & Panel Master
          </h2>
          <p className="text-xs text-slate-500">Group multiple pathology tests into bundled, discounted health checkup profiles</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Create Health Package
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {packages.map(pkg => (
          <div key={pkg.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 relative overflow-hidden">
            {pkg.isPopular && (
              <span className="absolute top-3 right-3 bg-red-600 text-white font-extrabold text-[10px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                POPULAR CHOICE
              </span>
            )}
            <div>
              <span className="font-mono text-xs font-bold text-red-600">{pkg.code}</span>
              <h3 className="text-lg font-black text-slate-900 dark:text-slate-100">{pkg.name}</h3>
              <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">{pkg.description}</p>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Included Tests:</span>
              <ul className="space-y-1">
                {pkg.testNames.map((tName, i) => (
                  <li key={i} className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {tName}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-xs text-slate-400 line-through mr-2">
                  {settings.currencySymbol}{pkg.originalPrice}
                </span>
                <span className="text-xl font-black text-red-600 dark:text-red-400">
                  {settings.currencySymbol}{pkg.packagePrice}
                </span>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-900 font-extrabold text-xs rounded-lg">
                Save {pkg.discountPercentage}% OFF
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Add Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Health Package">
        <form onSubmit={handleSavePackage} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold mb-1">Package Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Senior Citizen Health Profile"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full p-2 border rounded font-bold"
            />
          </div>
          <div>
            <label className="block font-bold mb-1">Description</label>
            <textarea
              rows={2}
              placeholder="Comprehensive screening package..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="w-full p-2 border rounded font-medium"
            />
          </div>

          <div>
            <label className="block font-bold mb-1">Select Tests to Include *</label>
            <div className="space-y-1 max-h-40 overflow-y-auto border p-2 rounded bg-slate-50">
              {tests.map(t => (
                <label key={t.id} className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <input
                    type="checkbox"
                    checked={selectedTestIds.includes(t.id)}
                    onChange={() => {
                      if (selectedTestIds.includes(t.id)) {
                        setSelectedTestIds(selectedTestIds.filter(id => id !== t.id));
                      } else {
                        setSelectedTestIds([...selectedTestIds, t.id]);
                      }
                    }}
                  />
                  {t.name} ({settings.currencySymbol}{t.price})
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-bold mb-1">Discounted Package Price (₹) *</label>
            <input
              type="number"
              required
              value={packagePrice}
              onChange={e => setPackagePrice(Number(e.target.value))}
              className="w-full p-2 border rounded font-black text-red-600"
            />
          </div>

          <button type="submit" className="w-full py-3 bg-red-600 text-white font-extrabold rounded-xl shadow">
            Save Package
          </button>
        </form>
      </Modal>
    </div>
  );
};
