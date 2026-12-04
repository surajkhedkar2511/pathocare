import React, { useState } from 'react';
import { db } from '../services/db';
import { Patient, Sample, Invoice } from '../types';
import { UserPlus, CheckCircle2, TestTube2, Receipt, AlertCircle } from 'lucide-react';
import { BarcodeRenderer } from '../components/common/BarcodeRenderer';

interface PatientRegistrationProps {
  onSuccess: (patientId: string) => void;
}

export const PatientRegistration: React.FC<PatientRegistrationProps> = ({ onSuccess }) => {
  const doctors = db.getDoctors();
  const tests = db.getTests();
  const packages = db.getPackages();
  const settings = db.getSettings();
  const currentUser = db.getCurrentUser();

  // Form states
  const [name, setName] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [gender, setGender] = useState<'Male' | 'Female' | 'Other'>('Female');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O +ve');
  const [referredDoctorId, setReferredDoctorId] = useState(doctors[0]?.id || '');
  const [medicalHistory, setMedicalHistory] = useState('');

  // Selected tests & packages
  const [selectedTestIds, setSelectedTestIds] = useState<string[]>(['test-cbc']);
  const [vialType, setVialType] = useState<Sample['vialType']>('EDTA Purple');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [paymentMode, setPaymentMode] = useState<Invoice['paymentMode']>('upi');
  const [paidAmount, setPaidAmount] = useState<number | ''>('');

  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Auto-generate Patient ID e.g. 20260004
  const existingPatients = db.getPatients();
  const nextNumber = existingPatients.length + 1;
  const autoPatientId = `${new Date().getFullYear()}${nextNumber.toString().padStart(4, '0')}`;

  // Price Calculation
  const selectedTests = tests.filter(t => selectedTestIds.includes(t.id));
  const subtotal = selectedTests.reduce((sum, t) => sum + t.price, 0);
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const gstAmount = Math.round(((subtotal - discountAmount) * settings.defaultGstRate) / 100);
  const totalAmount = subtotal - discountAmount + gstAmount;
  const actualPaid = paidAmount === '' ? totalAmount : Number(paidAmount);
  const dueAmount = Math.max(0, totalAmount - actualPaid);

  const toggleTestSelect = (testId: string) => {
    if (selectedTestIds.includes(testId)) {
      setSelectedTestIds(selectedTestIds.filter(id => id !== testId));
    } else {
      setSelectedTestIds([...selectedTestIds, testId]);
    }
  };

  const selectPackage = (pkgTestIds: string[]) => {
    setSelectedTestIds(Array.from(new Set([...selectedTestIds, ...pkgTestIds])));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !age || !phone || selectedTestIds.length === 0) {
      setMessage({ type: 'error', text: 'Please fill in Patient Name, Age, Phone, and select at least one test.' });
      return;
    }

    const refDoc = doctors.find(d => d.id === referredDoctorId);

    // 1. Create Patient
    const newPatient: Patient = {
      id: 'pat-' + Date.now(),
      patientId: autoPatientId,
      name,
      age: Number(age),
      gender,
      phone,
      email,
      address: address || 'Beed',
      bloodGroup,
      referredByDoctorId: refDoc?.id,
      referredByDoctorName: refDoc?.name || 'Self',
      medicalHistory,
      createdAt: new Date().toISOString(),
      createdBy: currentUser.name
    };
    db.savePatient(newPatient);

    // 2. Create Sample Collection Queue Entry
    const sampleBarcode = `SMP-${Date.now().toString().slice(-6)}`;
    const newSample: Sample = {
      id: 'smp-' + Date.now(),
      sampleId: sampleBarcode,
      patientId: newPatient.id,
      patientName: name,
      patientAge: Number(age),
      patientGender: gender,
      patientPhone: phone,
      testIds: selectedTestIds,
      testNames: selectedTests.map(t => t.name),
      vialType,
      status: 'requested',
      branchId: currentUser.branchId
    };
    db.saveSample(newSample);

    // 3. Create Invoice
    const invoiceNo = `${settings.invoicePrefix}${Date.now().toString().slice(-4)}`;
    const newInvoice: Invoice = {
      id: 'inv-' + Date.now(),
      invoiceNo,
      patientId: newPatient.id,
      patientName: name,
      patientPhone: phone,
      referredDoctorName: refDoc?.name || 'Self',
      items: selectedTests.map(t => ({ testId: t.id, testName: t.name, price: t.price })),
      subtotal,
      discountAmount,
      discountPercentage: discountPercent,
      gstRate: settings.defaultGstRate,
      gstAmount,
      totalAmount,
      paidAmount: actualPaid,
      dueAmount,
      paymentStatus: dueAmount === 0 ? 'paid' : actualPaid > 0 ? 'partial' : 'unpaid',
      paymentMode,
      transactionRef: paymentMode === 'upi' ? `UPI/${Math.floor(Math.random() * 9000000000 + 1000000000)}` : undefined,
      createdAt: new Date().toISOString(),
      createdBy: currentUser.name,
      branchId: currentUser.branchId
    };
    db.saveInvoice(newInvoice);

    // 4. Audit log
    db.addAuditLog('PATIENT_REGISTERED', 'Patient Registration', `Registered patient ${name} (${autoPatientId}) with tests ${selectedTests.map(t => t.code).join(', ')}`);

    setMessage({ type: 'success', text: `Patient registered successfully! Patient ID: ${autoPatientId}` });
    onSuccess(newPatient.id);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <UserPlus className="w-6 h-6 text-red-600" />
            Patient Registration & Bill Intake
          </h2>
          <p className="text-xs text-slate-500">Register new patient, assign pathology tests, collect billing & generate barcode sticker</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Auto Patient ID</span>
          <div className="text-lg font-mono font-black text-red-600 dark:text-red-400">{autoPatientId}</div>
        </div>
      </div>

      {message && (
        <div className={`p-4 rounded-xl text-xs font-bold flex items-center gap-2 ${
          message.type === 'success' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'
        }`}>
          {message.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <AlertCircle className="w-5 h-5 text-rose-600" />}
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Demographics & Doctor Selection */}
        <div className="lg:col-span-7 space-y-6">
          {/* Patient Details Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2">
              1. Patient Demographics
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Shital Satle"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-red-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Age *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    max={120}
                    placeholder="28"
                    value={age}
                    onChange={e => setAge(e.target.value ? Number(e.target.value) : '')}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-red-500 font-medium"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Gender *</label>
                  <select
                    value={gender}
                    onChange={e => setGender(e.target.value as any)}
                    className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-red-500 font-medium"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Mobile No *</label>
                <input
                  type="tel"
                  required
                  placeholder="9325494497"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-red-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Referred By Doctor</label>
                <select
                  value={referredDoctorId}
                  onChange={e => setReferredDoctorId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-red-500 font-medium"
                >
                  {doctors.map(d => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.specialization})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Address</label>
                <input
                  type="text"
                  placeholder="Tintarwani, Shirur, Beed"
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-red-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Blood Group</label>
                <select
                  value={bloodGroup}
                  onChange={e => setBloodGroup(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 focus:ring-2 focus:ring-red-500 font-medium"
                >
                  {['A +ve', 'A -ve', 'B +ve', 'B -ve', 'O +ve', 'O -ve', 'AB +ve', 'AB -ve'].map(bg => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Test & Package Selection */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <TestTube2 className="w-4 h-4 text-red-600" />
                2. Pathology Test Selection
              </h3>
              <span className="text-[10px] font-bold text-slate-400">
                {selectedTestIds.length} Test(s) Selected
              </span>
            </div>

            {/* Health Packages Fast Select Buttons */}
            {packages.length > 0 && (
              <div className="space-y-1">
                <span className="text-[10px] font-extrabold text-slate-500 uppercase">Quick Health Packages:</span>
                <div className="flex flex-wrap gap-2">
                  {packages.map(pkg => (
                    <button
                      type="button"
                      key={pkg.id}
                      onClick={() => selectPackage(pkg.testIds)}
                      className="px-2.5 py-1 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 rounded-lg text-xs font-bold hover:bg-red-100"
                    >
                      + Add {pkg.name} ({settings.currencySymbol}{pkg.packagePrice})
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Test Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {tests.map(t => {
                const isSelected = selectedTestIds.includes(t.id);
                return (
                  <label
                    key={t.id}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      isSelected
                        ? 'border-red-600 bg-red-50/50 dark:bg-red-950/30 font-bold text-slate-900 dark:text-slate-100'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleTestSelect(t.id)}
                        className="rounded border-slate-300 text-red-600 focus:ring-red-500 w-4 h-4"
                      />
                      <div>
                        <div className="font-bold">{t.name}</div>
                        <div className="text-[10px] text-slate-400">{t.category} • {t.parameters.length} params</div>
                      </div>
                    </div>
                    <span className="font-black text-slate-900 dark:text-slate-100">
                      {settings.currencySymbol}{t.price}
                    </span>
                  </label>
                );
              })}
            </div>

            {/* Vial Type Selector */}
            <div className="pt-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Collection Vial Tube</label>
              <select
                value={vialType}
                onChange={e => setVialType(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-xs font-bold"
              >
                <option value="EDTA Purple">EDTA Purple Tube (Hematology / CBC)</option>
                <option value="Serum Red SST">Serum Red SST Tube (Biochemistry / LFT / KFT)</option>
                <option value="Fluoride Grey">Fluoride Grey Tube (Blood Sugar / Glucose)</option>
                <option value="Sodium Heparin Green">Sodium Heparin Green Tube</option>
                <option value="Plain Yellow">Plain Yellow Tube</option>
                <option value="Sterile Container">Sterile Container (Urine / Stool)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right Column: Bill Summary & Barcode Live Preview */}
        <div className="lg:col-span-5 space-y-6">
          {/* Bill Summary */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-2">
              <Receipt className="w-4 h-4 text-emerald-600" />
              3. Payment & Invoicing Breakdown
            </h3>

            <div className="space-y-2 text-xs font-semibold">
              <div className="flex justify-between text-slate-600 dark:text-slate-400">
                <span>Subtotal ({selectedTestIds.length} tests):</span>
                <span>{settings.currencySymbol}{subtotal.toFixed(2)}</span>
              </div>

              {/* Discount Input */}
              <div className="flex items-center justify-between gap-2 py-1">
                <span className="text-slate-600 dark:text-slate-400">Discount (%):</span>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={discountPercent}
                  onChange={e => setDiscountPercent(Math.min(100, Math.max(0, Number(e.target.value))))}
                  className="w-20 px-2 py-1 border border-slate-300 dark:border-slate-700 rounded text-right font-bold text-xs"
                />
              </div>

              <div className="flex justify-between text-emerald-600">
                <span>Discount Amount:</span>
                <span>- {settings.currencySymbol}{discountAmount.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-slate-900 dark:text-slate-100 text-sm font-black border-t border-slate-200 dark:border-slate-800 pt-2">
                <span>Total Bill Amount:</span>
                <span className="text-red-600 dark:text-red-400">{settings.currencySymbol}{totalAmount.toFixed(2)}</span>
              </div>
            </div>

            {/* Payment Modes */}
            <div className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Payment Mode</label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {(['upi', 'cash', 'card', 'netbanking'] as const).map(mode => (
                    <button
                      type="button"
                      key={mode}
                      onClick={() => setPaymentMode(mode)}
                      className={`py-2 px-3 rounded-lg border font-bold uppercase text-[11px] transition-all ${
                        paymentMode === mode
                          ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Amount Paid ({settings.currencySymbol})</label>
                <input
                  type="number"
                  placeholder={totalAmount.toString()}
                  value={paidAmount}
                  onChange={e => setPaidAmount(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-sm font-black text-emerald-600"
                />
              </div>

              {dueAmount > 0 && (
                <div className="p-2 bg-rose-50 text-rose-800 text-xs font-bold rounded-lg flex justify-between">
                  <span>Balance Due:</span>
                  <span>{settings.currencySymbol}{dueAmount.toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>

          {/* Barcode Sticker Preview */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm text-center">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Vial Barcode Sticker Preview</h4>
            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 inline-block">
              <div className="text-[11px] font-black text-slate-900 dark:text-slate-100">{name || 'PATIENT NAME'} ({gender ? gender.charAt(0) : 'F'})</div>
              <BarcodeRenderer value={`SMP-${Date.now().toString().slice(-6)}`} height={35} width={1.5} fontSize={10} />
              <div className="text-[9px] font-bold text-slate-500 mt-1">{vialType} • {new Date().toLocaleDateString()}</div>
            </div>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white font-extrabold text-sm rounded-xl shadow-lg shadow-red-600/30 transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5" />
            Complete Registration & Generate Bill
          </button>
        </div>
      </form>
    </div>
  );
};
