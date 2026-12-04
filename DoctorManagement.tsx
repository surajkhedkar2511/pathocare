import React, { useState } from 'react';
import { db } from '../services/db';
import { ReferringDoctor } from '../types';
import { Stethoscope, Plus, Phone, Building2, Percent, CheckCircle2 } from 'lucide-react';
import { Modal } from '../components/common/Modal';

export const DoctorManagement: React.FC = () => {
  const doctors = db.getDoctors();
  const invoices = db.getInvoices();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [degree, setDegree] = useState('');
  const [specialization, setSpecialization] = useState('General Medicine');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [address, setAddress] = useState('');
  const [commissionRate, setCommissionRate] = useState(10);
  const [signatureUrl, setSignatureUrl] = useState('');

  const [successMessage, setSuccessMessage] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone || !clinicName) return;

    const newDoc: ReferringDoctor = {
      id: 'doc-' + Date.now(),
      name,
      degree,
      specialization,
      phone,
      email,
      clinicName,
      address,
      commissionRate,
      signatureUrl
    };

    db.saveDoctor(newDoc);
    db.addAuditLog('DOCTOR_ADDED', 'Doctor Management', `Added referring doctor ${name} with ${commissionRate}% referral commission`);

    setSuccessMessage(`Doctor ${name} saved successfully!`);
    setIsModalOpen(false);
    // Reset form
    setName('');
    setDegree('');
    setPhone('');
    setEmail('');
    setClinicName('');
  };

  const getDoctorStats = (docName: string) => {
    const docInvoices = invoices.filter(i => i.referredDoctorName.toLowerCase().includes(docName.toLowerCase()));
    const count = docInvoices.length;
    const totalBusiness = docInvoices.reduce((sum, i) => sum + i.totalAmount, 0);
    return { count, totalBusiness };
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Stethoscope className="w-6 h-6 text-red-600" />
            Referring Doctors & Commission Ledger
          </h2>
          <p className="text-xs text-slate-500">Manage referring doctors, specialization details, digital signatures, and referral business incentives</p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Referring Doctor
        </button>
      </div>

      {successMessage && (
        <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          {successMessage}
        </div>
      )}

      {/* Doctors Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {doctors.map(doc => {
          const stats = getDoctorStats(doc.name);
          const estimatedCommission = Math.round((stats.totalBusiness * doc.commissionRate) / 100);

          return (
            <div key={doc.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4 hover:border-red-300 transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-extrabold text-slate-900 dark:text-slate-100 text-base">{doc.name}</h3>
                  <div className="text-xs text-slate-500 font-semibold">{doc.degree || 'M.D.'} • {doc.specialization}</div>
                </div>
                <span className="px-2.5 py-1 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 text-xs font-black rounded-lg border border-red-200 dark:border-red-800 flex items-center gap-1">
                  <Percent className="w-3 h-3" />
                  {doc.commissionRate}% Ref
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400 font-semibold border-y border-slate-100 dark:border-slate-800 py-3">
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>{doc.clinicName}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{doc.phone}</span>
                </div>
              </div>

              {/* Referral Business Stats */}
              <div className="grid grid-cols-2 gap-2 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl text-center">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Cases Referred</span>
                  <span className="font-black text-slate-900 dark:text-slate-100 text-sm">{stats.count}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase block">Est. Incentive</span>
                  <span className="font-black text-emerald-600 text-sm">₹{estimatedCommission.toLocaleString()}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Doctor Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Referring Doctor">
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Doctor Name *</label>
              <input
                type="text"
                required
                placeholder="Dr. Govind Khedkar Sir"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-bold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Qualifications / Degree</label>
              <input
                type="text"
                placeholder="M.D. Physician / BAMS"
                value={degree}
                onChange={e => setDegree(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Specialization</label>
              <input
                type="text"
                placeholder="General Medicine / Gynaecologist"
                value={specialization}
                onChange={e => setSpecialization(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-semibold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number *</label>
              <input
                type="tel"
                required
                placeholder="9422003344"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Hospital / Clinic Name *</label>
              <input
                type="text"
                required
                placeholder="Khedkar Hospital & Clinic"
                value={clinicName}
                onChange={e => setClinicName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-semibold"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Referral Commission (%)</label>
              <input
                type="number"
                min={0}
                max={50}
                value={commissionRate}
                onChange={e => setCommissionRate(Number(e.target.value))}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 font-extrabold text-red-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold rounded-xl shadow-md mt-2"
          >
            Save Referring Doctor
          </button>
        </form>
      </Modal>
    </div>
  );
};
