import React, { useState } from 'react';
import { db } from '../services/db';
import { Patient } from '../types';
import { Search, Download, Edit, Eye, UserPlus, Phone, Calendar, Stethoscope } from 'lucide-react';
import { Modal } from '../components/common/Modal';
import * as XLSX from 'xlsx';

interface PatientsListProps {
  onNavigate: (tab: string, patientId?: string) => void;
}

export const PatientsList: React.FC<PatientsListProps> = ({ onNavigate }) => {
  const patients = db.getPatients();
  const reports = db.getReports();
  const invoices = db.getInvoices();

  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState('ALL');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const filteredPatients = patients.filter(p => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.patientId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm);
    const matchesGender = genderFilter === 'ALL' || p.gender === genderFilter;
    return matchesSearch && matchesGender;
  });

  const exportToExcel = () => {
    const data = filteredPatients.map(p => ({
      'Patient ID': p.patientId,
      'Name': p.name,
      'Age': p.age,
      'Gender': p.gender,
      'Phone': p.phone,
      'Referred Doctor': p.referredByDoctorName,
      'Address': p.address,
      'Blood Group': p.bloodGroup,
      'Registration Date': new Date(p.createdAt).toLocaleDateString()
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Patients');
    XLSX.writeFile(workbook, `Morya_Lab_Patients_${Date.now()}.xlsx`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100">
            Patient Directory & Visit History
          </h2>
          <p className="text-xs text-slate-500">Manage patient demographic records, past pathology reports, and billing history</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={exportToExcel}
            className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export Excel
          </button>
          <button
            onClick={() => onNavigate('register')}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            Register Patient
          </button>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Patient Name, ID (20260001), or Phone number..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-red-500"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={genderFilter}
            onChange={e => setGenderFilter(e.target.value)}
            className="px-3 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200"
          >
            <option value="ALL">All Genders</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
          </select>
        </div>
      </div>

      {/* Patients Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Patient ID</th>
                <th className="py-3.5 px-4">Full Name</th>
                <th className="py-3.5 px-4">Age / Gender</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Referred Doctor</th>
                <th className="py-3.5 px-4">Blood Group</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-slate-800 dark:text-slate-200">
              {filteredPatients.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400">
                    No patients match your search filter.
                  </td>
                </tr>
              ) : (
                filteredPatients.map(p => (
                  <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-red-600 dark:text-red-400">
                      {p.patientId}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900 dark:text-slate-100">{p.name}</div>
                      <div className="text-[10px] text-slate-400">{p.address}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      {p.age} Yrs / <span className="font-bold">{p.gender}</span>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-slate-400" />
                        <span>{p.phone}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1 font-bold text-slate-700 dark:text-slate-300">
                        <Stethoscope className="w-3 h-3 text-red-600" />
                        <span>{p.referredByDoctorName || 'Self'}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300">
                        {p.bloodGroup || 'N/A'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setSelectedPatient(p)}
                          className="p-1.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                          title="View Patient History & Reports"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient History Modal */}
      {selectedPatient && (
        <Modal
          isOpen={!!selectedPatient}
          onClose={() => setSelectedPatient(null)}
          title={`Patient Visit Profile - ${selectedPatient.name} (${selectedPatient.patientId})`}
          maxWidth="4xl"
        >
          <div className="space-y-6 text-xs">
            {/* Patient Header Card */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 font-semibold">
              <div>
                <span className="text-slate-400 text-[10px] block uppercase">Patient ID</span>
                <span className="font-mono font-bold text-red-600 dark:text-red-400 text-sm">{selectedPatient.patientId}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block uppercase">Age / Gender</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{selectedPatient.age} Yrs ({selectedPatient.gender})</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block uppercase">Contact Phone</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{selectedPatient.phone}</span>
              </div>
              <div>
                <span className="text-slate-400 text-[10px] block uppercase">Referred By</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{selectedPatient.referredByDoctorName}</span>
              </div>
            </div>

            {/* Reports History */}
            <div>
              <h4 className="font-black text-sm text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-red-600" />
                Pathology Test Reports History
              </h4>
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold">
                      <th className="p-2.5">Report No</th>
                      <th className="p-2.5">Date</th>
                      <th className="p-2.5">Tests</th>
                      <th className="p-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                    {reports.filter(r => r.patientId === selectedPatient.id).map(r => (
                      <tr key={r.id}>
                        <td className="p-2.5 font-mono font-bold text-red-600">{r.reportNo}</td>
                        <td className="p-2.5">{r.reportDate}</td>
                        <td className="p-2.5">{r.results.map(g => g.testName).join(', ')}</td>
                        <td className="p-2.5 font-bold uppercase text-emerald-600">{r.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Invoices History */}
            <div>
              <h4 className="font-black text-sm text-slate-900 dark:text-slate-100 mb-2">Billing & Invoices History</h4>
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold">
                      <th className="p-2.5">Invoice No</th>
                      <th className="p-2.5">Date</th>
                      <th className="p-2.5">Total Amount</th>
                      <th className="p-2.5">Paid</th>
                      <th className="p-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                    {invoices.filter(i => i.patientId === selectedPatient.id).map(inv => (
                      <tr key={inv.id}>
                        <td className="p-2.5 font-mono font-bold text-slate-900 dark:text-slate-100">{inv.invoiceNo}</td>
                        <td className="p-2.5">{new Date(inv.createdAt).toLocaleDateString()}</td>
                        <td className="p-2.5 font-bold">₹{inv.totalAmount}</td>
                        <td className="p-2.5 text-emerald-600">₹{inv.paidAmount}</td>
                        <td className="p-2.5 font-bold uppercase text-emerald-600">{inv.paymentStatus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
