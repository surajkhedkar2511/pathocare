import React, { useState } from 'react';
import { db } from '../services/db';
import { Sample, SampleStatus } from '../types';
import { TestTube2, Printer, CheckCircle2, Search } from 'lucide-react';
import { BarcodeRenderer } from '../components/common/BarcodeRenderer';
import { Badge } from '../components/common/Badge';
import { Modal } from '../components/common/Modal';

export const SampleCollection: React.FC = () => {
  const samples = db.getSamples();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedBarcodeSample, setSelectedBarcodeSample] = useState<Sample | null>(null);

  const filteredSamples = samples.filter(s => {
    const matchesSearch =
      s.sampleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.patientPhone.includes(searchTerm);
    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateSampleStatus = (sample: Sample, newStatus: SampleStatus) => {
    const updated: Sample = {
      ...sample,
      status: newStatus,
      collectedAt: newStatus === 'collected' ? new Date().toISOString() : sample.collectedAt,
      collectedBy: newStatus === 'collected' ? db.getCurrentUser().name : sample.collectedBy
    };
    db.saveSample(updated);
    db.addAuditLog('SAMPLE_STATUS_UPDATED', 'Sample Collection', `Updated sample ${sample.sampleId} status to ${newStatus}`);
    window.location.reload(); // Refresh view
  };

  const getVialColorBadge = (vialType: string) => {
    switch (vialType) {
      case 'EDTA Purple':
        return 'bg-purple-100 text-purple-900 border-purple-300';
      case 'Serum Red SST':
        return 'bg-red-100 text-red-900 border-red-300';
      case 'Fluoride Grey':
        return 'bg-slate-200 text-slate-900 border-slate-400';
      default:
        return 'bg-amber-100 text-amber-900 border-amber-300';
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <TestTube2 className="w-6 h-6 text-purple-600" />
            Sample Collection & Vial Barcoding Lifecycle
          </h2>
          <p className="text-xs text-slate-500">Track sample collection, vial color codes, generate barcode labels, and manage testing workflow</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Sample Barcode ID (SMP-984729), Patient Name..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-slate-100"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200"
        >
          <option value="ALL">All Statuses</option>
          <option value="requested">Requested</option>
          <option value="collected">Collected</option>
          <option value="testing">In Testing</option>
          <option value="verified">Doctor Verified</option>
        </select>
      </div>

      {/* Samples Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Sample Barcode ID</th>
                <th className="py-3.5 px-4">Patient Info</th>
                <th className="py-3.5 px-4">Vial Color Code</th>
                <th className="py-3.5 px-4">Tests Ordered</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-slate-800 dark:text-slate-200">
              {filteredSamples.map(s => (
                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3.5 px-4">
                    <div className="font-mono font-black text-brand-600 dark:text-brand-400">{s.sampleId}</div>
                    <button
                      onClick={() => setSelectedBarcodeSample(s)}
                      className="text-[10px] font-bold text-slate-400 hover:text-slate-700 flex items-center gap-1 mt-0.5"
                    >
                      <Printer className="w-3 h-3" /> Print Label
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 dark:text-slate-100">{s.patientName}</div>
                    <div className="text-[10px] text-slate-400">{s.patientGender}, {s.patientAge} Yrs • {s.patientPhone}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold border ${getVialColorBadge(s.vialType)}`}>
                      {s.vialType}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-semibold">
                    {s.testNames.join(', ')}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={s.status === 'verified' ? 'success' : s.status === 'testing' ? 'warning' : 'info'}>
                      {s.status.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    {s.status === 'requested' && (
                      <button
                        onClick={() => updateSampleStatus(s, 'collected')}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs flex items-center gap-1 ml-auto"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" /> Mark Collected
                      </button>
                    )}
                    {s.status === 'collected' && (
                      <button
                        onClick={() => updateSampleStatus(s, 'testing')}
                        className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg text-xs flex items-center gap-1 ml-auto"
                      >
                        Send to Testing
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Barcode Label Printable Modal */}
      {selectedBarcodeSample && (
        <Modal
          isOpen={!!selectedBarcodeSample}
          onClose={() => setSelectedBarcodeSample(null)}
          title="Print Sample Barcode Sticker (2x1 in)"
          maxWidth="md"
        >
          <div className="text-center space-y-4">
            <div className="bg-white p-6 border-2 border-dashed border-slate-300 rounded-xl inline-block shadow-inner">
              <div className="font-extrabold text-xs text-slate-900 uppercase">
                {selectedBarcodeSample.patientName} ({selectedBarcodeSample.patientGender.charAt(0)}/{selectedBarcodeSample.patientAge})
              </div>
              <BarcodeRenderer value={selectedBarcodeSample.sampleId} height={45} width={1.8} fontSize={11} />
              <div className="text-[10px] font-bold text-slate-600 flex justify-between mt-1">
                <span>{selectedBarcodeSample.vialType}</span>
                <span>{new Date().toLocaleDateString()}</span>
              </div>
            </div>

            <button
              onClick={() => window.print()}
              className="w-full py-3 bg-slate-900 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4" /> Print Barcode Label
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};
