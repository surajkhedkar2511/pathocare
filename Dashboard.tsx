import React from 'react';
import { db } from '../services/db';
import { UserRole } from '../types';
import {
  Users,
  TestTube2,
  FileCheck2,
  Receipt,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  PlusCircle,
  Stethoscope,
  Clock
} from 'lucide-react';
import { Badge } from '../components/common/Badge';

interface DashboardProps {
  userRole: UserRole;
  onNavigate: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const patients = db.getPatients();
  const samples = db.getSamples();
  const reports = db.getReports();
  const invoices = db.getInvoices();
  const inventory = db.getInventory();
  const settings = db.getSettings();

  const totalPatientsCount = patients.length;
  const pendingSamplesCount = samples.filter(s => s.status !== 'verified' && s.status !== 'dispatched').length;
  const verifiedReportsCount = reports.filter(r => r.status === 'verified').length;
  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.paidAmount, 0);

  const lowStockItems = inventory.filter(i => i.quantity <= i.minQuantity);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-red-950 text-white rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <span className="inline-block px-3 py-1 bg-red-500/20 text-red-300 font-bold text-xs rounded-full border border-red-500/30 mb-2">
              Diagnostic ERP v1.0 • NABL Compliant
            </span>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight">
              {settings.labNameMarathi || 'मोरया पॅथॉलॉजी लॅब'} Management Portal
            </h2>
            <p className="text-slate-300 text-xs md:text-sm mt-1 max-w-xl">
              Seamlessly monitor patient registrations, sample collection barcodes, automated abnormal value detection, high-fidelity pathology reports, and daily financial collections.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('register')}
              className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-lg shadow-red-600/30 transition-all flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              New Patient Registration
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Patients */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Patients</span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 dark:text-slate-100">{totalPatientsCount}</div>
            <div className="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+12% registered this week</span>
            </div>
          </div>
        </div>

        {/* Pending Samples */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Active Samples</span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <TestTube2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 dark:text-slate-100">{pendingSamplesCount}</div>
            <div className="text-xs text-amber-600 font-semibold flex items-center gap-1 mt-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{pendingSamplesCount} sample(s) in process</span>
            </div>
          </div>
        </div>

        {/* Verified Reports */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Verified Reports</span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <FileCheck2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 dark:text-slate-100">{verifiedReportsCount}</div>
            <div className="text-xs text-emerald-600 font-semibold flex items-center gap-1 mt-1">
              <FileCheck2 className="w-3.5 h-3.5" />
              <span>Ready for print & WhatsApp dispatch</span>
            </div>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Total Collection</span>
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 dark:text-slate-100">
              {settings.currencySymbol}{totalRevenue.toLocaleString()}
            </div>
            <div className="text-xs text-purple-600 font-semibold flex items-center gap-1 mt-1">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>UPI & Cash revenue</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Recent Samples Queue & Low Stock Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Samples Workflow Table */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">Recent Lab Samples Workflow</h3>
              <p className="text-xs text-slate-500">Sample barcode tracking and report status</p>
            </div>
            <button
              onClick={() => onNavigate('samples')}
              className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1"
            >
              View All <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase tracking-wider">
                  <th className="py-2.5 px-3">Sample ID</th>
                  <th className="py-2.5 px-3">Patient</th>
                  <th className="py-2.5 px-3">Vial Type</th>
                  <th className="py-2.5 px-3">Tests Requested</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                {samples.slice(0, 5).map(s => (
                  <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="py-3 px-3 font-mono font-bold text-brand-600 dark:text-brand-400">{s.sampleId}</td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{s.patientName}</div>
                      <div className="text-[10px] text-slate-400">{s.patientGender}, {s.patientAge} Yrs</div>
                    </td>
                    <td className="py-3 px-3">
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-purple-100 text-purple-900">
                        {s.vialType}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                      {s.testNames.join(', ')}
                    </td>
                    <td className="py-3 px-3">
                      <Badge variant={s.status === 'verified' ? 'success' : s.status === 'testing' ? 'warning' : 'info'}>
                        {s.status.toUpperCase()}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Inventory Alerts & Quick Tools */}
        <div className="space-y-6">
          {/* Low Stock Alerts */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-500" />
                Inventory Reorder Alerts
              </h3>
              <button onClick={() => onNavigate('inventory')} className="text-[11px] font-bold text-slate-500 hover:text-slate-800">
                Manage Stock
              </button>
            </div>

            {lowStockItems.length === 0 ? (
              <div className="text-xs text-slate-500 py-3 text-center bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                All reagent stocks are optimal.
              </div>
            ) : (
              <div className="space-y-2">
                {lowStockItems.map(item => (
                  <div key={item.id} className="p-3 bg-amber-50/60 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-xl text-xs flex justify-between items-center">
                    <div>
                      <div className="font-bold text-amber-900 dark:text-amber-200">{item.name}</div>
                      <div className="text-[10px] text-amber-700 dark:text-amber-400">Batch: {item.batchNo} • Min: {item.minQuantity}</div>
                    </div>
                    <span className="px-2 py-1 bg-amber-200 text-amber-900 dark:bg-amber-900 dark:text-amber-100 font-extrabold rounded text-[10px]">
                      {item.quantity} Left
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Doctor Referrals overview */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-red-600" />
                Key Referring Doctors
              </h3>
              <button onClick={() => onNavigate('doctors')} className="text-[11px] font-bold text-slate-500 hover:text-slate-800">
                Directory
              </button>
            </div>
            <div className="space-y-2">
              {db.getDoctors().slice(0, 3).map(doc => (
                <div key={doc.id} className="p-2.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-xs flex justify-between items-center">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-slate-100">{doc.name}</div>
                    <div className="text-[10px] text-slate-500">{doc.specialization} • {doc.clinicName}</div>
                  </div>
                  <span className="text-xs font-black text-red-600 dark:text-red-400">{doc.commissionRate}% Ref</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
