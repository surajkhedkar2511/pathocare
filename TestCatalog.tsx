import React, { useState } from 'react';
import { db } from '../services/db';
import { PathologyTest } from '../types';
import { FileCheck2, Plus, Edit, Search } from 'lucide-react';
import { Modal } from '../components/common/Modal';

export const TestCatalog: React.FC = () => {
  const tests = db.getTests();
  const settings = db.getSettings();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [testCode, setTestCode] = useState('');
  const [testName, setTestName] = useState('');
  const [category, setCategory] = useState('HAEMATOLOGY');
  const [price, setPrice] = useState(350);
  const [tatHours, setTatHours] = useState(4);

  const categories = Array.from(new Set(tests.map(t => t.category)));

  const filteredTests = tests.filter(t => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || t.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSaveTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testCode || !testName) return;

    const newTest: PathologyTest = {
      id: 'test-' + Date.now(),
      code: testCode.toUpperCase(),
      name: testName,
      category,
      price,
      tatHours,
      parameters: []
    };

    db.saveTest(newTest);
    db.addAuditLog('TEST_CREATED', 'Test Master', `Created test ${testName} (${testCode})`);
    setIsModalOpen(false);
    window.location.reload();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <FileCheck2 className="w-6 h-6 text-red-600" />
            Pathology Test Master & Parameter Catalog
          </h2>
          <p className="text-xs text-slate-500">Manage pathology test parameters, reference ranges, methods, and test prices</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Pathology Test
        </button>
      </div>

      {/* Search & Categories */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search test by name or code (e.g. CBC, LFT)..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-slate-100"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={e => setSelectedCategory(e.target.value)}
          className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200"
        >
          <option value="ALL">All Categories</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Test List Accordion Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredTests.map(test => (
          <div key={test.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 font-mono font-black text-xs rounded-lg border border-red-200 dark:border-red-800">
                  {test.code}
                </span>
                <div>
                  <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">{test.name}</h3>
                  <div className="text-xs text-slate-400 font-semibold">{test.category} • Turnaround Time: {test.tatHours} Hours</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-black text-slate-900 dark:text-slate-100">{settings.currencySymbol}{test.price}</div>
                <div className="text-[10px] text-slate-400 font-bold">{test.parameters.length} Test Parameters</div>
              </div>
            </div>

            {/* Parameters Table */}
            <div className="border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-bold border-b border-slate-100 dark:border-slate-800">
                    <th className="p-2.5">Parameter Name</th>
                    <th className="p-2.5 text-center">Unit</th>
                    <th className="p-2.5 text-center">Biological Reference Range</th>
                    <th className="p-2.5 text-center">Method</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                  {test.parameters.map(p => (
                    <tr key={p.id} className={p.isHeader ? 'bg-slate-100 dark:bg-slate-800 font-extrabold text-slate-900 dark:text-slate-100' : ''}>
                      <td className="p-2.5">{p.name}</td>
                      <td className="p-2.5 text-center text-slate-500">{p.unit || '-'}</td>
                      <td className="p-2.5 text-center text-slate-700 dark:text-slate-300 font-mono">{p.referenceRangeText || '-'}</td>
                      <td className="p-2.5 text-center text-slate-500">{p.method || 'Standard'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* Add Test Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Pathology Test">
        <form onSubmit={handleSaveTest} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Test Code *</label>
              <input
                type="text"
                required
                placeholder="e.g. CBC"
                value={testCode}
                onChange={e => setTestCode(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-mono font-bold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Test Title Name *</label>
              <input
                type="text"
                required
                placeholder="Complete Blood Count"
                value={testName}
                onChange={e => setTestName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Department Category</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-semibold"
              >
                <option value="HAEMATOLOGY">HAEMATOLOGY</option>
                <option value="BIOCHEMISTRY">BIOCHEMISTRY</option>
                <option value="SEROLOGY">SEROLOGY</option>
                <option value="MICROBIOLOGY">MICROBIOLOGY</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Price (₹)</label>
              <input
                type="number"
                value={price}
                onChange={e => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-black"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">TAT (Hours)</label>
              <input
                type="number"
                value={tatHours}
                onChange={e => setTatHours(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-bold"
              />
            </div>
          </div>

          <button type="submit" className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl shadow-md">
            Save Test Master
          </button>
        </form>
      </Modal>
    </div>
  );
};
