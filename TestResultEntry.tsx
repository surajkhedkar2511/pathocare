import React, { useState } from 'react';
import { db } from '../services/db';
import { Sample, TestReport, ParameterResult } from '../types';
import { evaluateAbnormalValue } from '../services/pathologyService';
import { reportService } from '../services/reportService';
import { MoryaReportView } from '../components/reports/MoryaReportView';
import { ReportPreviewModal } from '../components/reports/ReportPreviewModal';
import {
  FileSpreadsheet,
  Printer,
  Share2,
  Download,
  CheckCircle2,
  Sparkles,
  UserCheck,
  Eye
} from 'lucide-react';

interface TestResultEntryProps {
  onSuccess?: (reportId: string) => void;
}

export const TestResultEntry: React.FC<TestResultEntryProps> = () => {
  const samples = db.getSamples();
  const tests = db.getTests();
  const settings = db.getSettings();
  const currentUser = db.getCurrentUser();

  const [selectedSampleId, setSelectedSampleId] = useState<string>(samples[0]?.id || '');
  const [paramValues, setParamValues] = useState<Record<string, string>>({
    'p-hb': '9.3',
    'p-rbc': '4.77',
    'p-hct': '34.3',
    'p-mcv': '72.1',
    'p-mch': '19.4',
    'p-mchc': '27.1',
    'p-rdwcv': '17.0',
    'p-rdwsd': '45.3',
    'p-wbc': '4900',
    'p-neu': '57',
    'p-lym': '36',
    'p-eos': '01',
    'p-mono': '06',
    'p-plt': '251000',
    'p-mpv': '10.8',
    'p-pdw': '14.9',
    'p-pct': '0.271'
  });

  const [clinicalRemarks, setClinicalRemarks] = useState(
    'Microcytic hypochromic red cell picture noted. Suggestive of Iron Deficiency Anemia. Clinical correlation recommended.'
  );
  const [successMessage, setSuccessMessage] = useState('');
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(0.54);

  const currentSample = samples.find(s => s.id === selectedSampleId) || samples[0];
  const patient = db.getPatients().find(p => p.id === currentSample?.patientId) || {
    id: 'pat-1',
    patientId: '20260001',
    name: 'Shital Satle',
    age: 28,
    gender: 'Female' as const,
    phone: '9325494497',
    address: 'Tintarwani, Shirur, Beed',
    referredByDoctorName: 'Dr.Govind Khedkar Sir',
    createdAt: new Date().toISOString(),
    createdBy: 'Rajesh Patil'
  };

  const orderedTests = currentSample ? tests.filter(t => currentSample.testIds.includes(t.id)) : [tests[0]];

  const handleValueChange = (paramId: string, val: string) => {
    setParamValues(prev => ({ ...prev, [paramId]: val }));
  };

  const fillShitalSatleDemoValues = () => {
    setParamValues({
      'p-hb': '9.3',
      'p-rbc': '4.77',
      'p-hct': '34.3',
      'p-mcv': '72.1',
      'p-mch': '19.4',
      'p-mchc': '27.1',
      'p-rdwcv': '17.0',
      'p-rdwsd': '45.3',
      'p-wbc': '4900',
      'p-neu': '57',
      'p-lym': '36',
      'p-eos': '01',
      'p-mono': '06',
      'p-plt': '251000',
      'p-mpv': '10.8',
      'p-pdw': '14.9',
      'p-pct': '0.271'
    });
    setClinicalRemarks('Microcytic hypochromic red cell picture noted. Suggestive of Iron Deficiency Anemia. Clinical correlation recommended.');
    setSuccessMessage('Pre-filled reference values for Shital Satle CBC Report!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Build live active report object for real-time preview & print
  const buildCurrentReportObject = (): TestReport => {
    const reportResults = orderedTests.map(test => {
      const parameters: ParameterResult[] = test.parameters.map(param => {
        if (param.isHeader) {
          return {
            parameterId: param.id,
            parameterName: param.name,
            value: '',
            unit: '',
            referenceRangeText: '',
            flag: 'NORMAL',
            isHeader: true
          };
        }

        const valStr = paramValues[param.id] || '';
        const evalRes = evaluateAbnormalValue(param, valStr, currentSample?.patientGender as any || 'Female');

        return {
          parameterId: param.id,
          parameterName: param.name,
          value: valStr,
          numericValue: parseFloat(valStr) || undefined,
          unit: param.unit,
          referenceRangeText: param.referenceRangeText,
          flag: evalRes.flag
        };
      });

      return {
        testId: test.id,
        testName: test.name,
        category: test.category,
        parameters
      };
    });

    return {
      id: 'rpt-' + (currentSample?.id || 'demo'),
      reportNo: `RPT-2026-${patient.patientId || '0001'}`,
      patientId: patient.patientId || '20260001',
      patientName: patient.name,
      patientAge: patient.age,
      patientGender: patient.gender,
      patientAddress: patient.address,
      patientPhone: patient.phone,
      referredDoctorName: patient.referredByDoctorName || 'Dr.Govind Khedkar Sir',
      sampleId: currentSample?.sampleId || 'SMP-2026-0001',
      sampleCollectedAt: currentSample?.collectedAt ? new Date(currentSample.collectedAt).toLocaleDateString() : '21/07/2026',
      reportDate: new Date().toLocaleDateString(),
      status: 'verified',
      testIds: currentSample?.testIds || ['test-cbc'],
      results: reportResults,
      clinicalRemarks,
      labTechnicianName: currentUser.name || 'Amit Kadam',
      pathologistName: 'Dr. S. M. Deshmukh',
      branchId: currentUser.branchId,
      qrValidationCode: `https://moryalab.com/verify/${patient.patientId || '20260001'}`
    };
  };

  const activeReport = buildCurrentReportObject();

  const handleSaveAndVerify = () => {
    db.saveReport(activeReport);
    if (currentSample) {
      db.saveSample({ ...currentSample, status: 'verified' });
    }
    db.addAuditLog('REPORT_VERIFIED', 'Test Result Entry', `Verified & saved pathology report for ${patient.name}`);
    setSuccessMessage(`Pathology Report ${activeReport.reportNo} saved and verified successfully!`);
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  const handleTriggerPrint = () => {
    handleSaveAndVerify();
    reportService.triggerPrint();
  };

  const handleShareWhatsApp = () => {
    handleSaveAndVerify();
    const url = reportService.getWhatsAppShareUrl(activeReport, patient.phone || '9325494497');
    window.open(url, '_blank');
  };

  const handleDownloadPDF = () => {
    handleSaveAndVerify();
    reportService.downloadReportPDF('morya-pathology-report', `Report_${activeReport.reportNo}_${patient.name.replace(/\s+/g, '_')}`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner with Actions */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 font-extrabold text-[10px] rounded-full uppercase border border-red-200 dark:border-red-800">
              Diagnostic Result Portal
            </span>
            <span className="text-xs text-slate-400 font-bold">• Patient: {patient.name} ({patient.patientId})</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 mt-1 flex items-center gap-2">
            <FileSpreadsheet className="w-6 h-6 text-red-600" />
            Test Result Entry & Instant Print / WhatsApp Workstation
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">Input pathology test values, detect abnormal ranges automatically, print high-res reports & dispatch via WhatsApp</p>
        </div>

        {/* Top Quick Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={fillShitalSatleDemoValues}
            className="px-3.5 py-2 bg-amber-400 hover:bg-amber-500 text-amber-950 font-black text-xs rounded-xl shadow-sm flex items-center gap-1.5 transition-all"
            title="Pre-fill reference test values for Shital Satle CBC"
          >
            <Sparkles className="w-4 h-4 text-amber-950" />
            ⚡ Pre-fill CBC Demo
          </button>

          <button
            onClick={handleTriggerPrint}
            className="px-4 py-2 bg-slate-900 hover:bg-black text-white font-extrabold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all"
          >
            <Printer className="w-4 h-4" />
            Print Report
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all"
          >
            <Share2 className="w-4 h-4" />
            WhatsApp Dispatch
          </button>
        </div>
      </div>

      {successMessage && (
        <div className="p-3.5 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs font-bold flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
          <button onClick={() => setSuccessMessage('')} className="text-slate-400 hover:text-slate-600">✕</button>
        </div>
      )}

      {/* Main Grid: Input Form on Left, Instant Preview / Info on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Sample Select & Result Entry Inputs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Patient / Sample Selection */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-black text-slate-800 dark:text-slate-200 uppercase tracking-wider">
                Select Patient / Sample for Result Entry:
              </label>
              <span className="text-[10px] font-bold text-red-600 bg-red-50 dark:bg-red-950/50 px-2 py-0.5 rounded">
                Ref: {patient.referredByDoctorName}
              </span>
            </div>
            <select
              value={selectedSampleId}
              onChange={e => {
                setSelectedSampleId(e.target.value);
                const s = samples.find(samp => samp.id === e.target.value);
                if (s && s.patientId === 'pat-1') {
                  fillShitalSatleDemoValues();
                }
              }}
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-red-500"
            >
              {samples.map(s => (
                <option key={s.id} value={s.id}>
                  {s.sampleId} — {s.patientName} ({s.patientGender}/{s.patientAge} Yrs) • {s.testNames.join(', ')}
                </option>
              ))}
            </select>
          </div>

          {/* Test Parameters Input Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-5">
            {orderedTests.map(test => (
              <div key={test.id} className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                  <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-red-600 text-white text-[10px] font-black rounded uppercase">
                      {test.code}
                    </span>
                    {test.name}
                  </h3>
                  <span className="text-[11px] text-slate-400 font-bold">{test.parameters.length} Parameters</span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 dark:bg-slate-800 text-slate-500 font-extrabold uppercase tracking-wider text-[10px]">
                        <th className="py-2.5 px-3 w-5/12">Parameter Name</th>
                        <th className="py-2.5 px-3 w-3/12 text-center">Result Value</th>
                        <th className="py-2.5 px-3 w-2/12 text-center">Unit</th>
                        <th className="py-2.5 px-3 w-2/12 text-center">Normal Range</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold">
                      {test.parameters.map(p => {
                        if (p.isHeader) {
                          return (
                            <tr key={p.id} className="bg-slate-100/70 dark:bg-slate-800/50">
                              <td colSpan={4} className="py-2 px-3 font-black text-slate-900 dark:text-slate-100 underline uppercase tracking-wider text-[11px]">
                                {p.name}
                              </td>
                            </tr>
                          );
                        }

                        const valStr = paramValues[p.id] || '';
                        const evalRes = evaluateAbnormalValue(p, valStr, patient.gender);

                        return (
                          <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                            <td className="py-2 px-3 font-bold text-slate-800 dark:text-slate-200">
                              {p.name}
                            </td>
                            <td className="py-2 px-2 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                <input
                                  type="text"
                                  placeholder="0.0"
                                  value={valStr}
                                  onChange={e => handleValueChange(p.id, e.target.value)}
                                  className={`w-24 px-2.5 py-1 border rounded-lg text-center font-black text-xs transition-all ${
                                    evalRes.isAbnormal
                                      ? 'border-amber-500 bg-amber-100 text-amber-950 font-black ring-2 ring-amber-400'
                                      : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                                  }`}
                                />
                                {evalRes.flag === 'LOW' && (
                                  <span className="px-1.5 py-0.5 bg-yellow-300 text-yellow-950 text-[10px] font-black rounded shadow-xs">
                                    LOW
                                  </span>
                                )}
                                {evalRes.flag === 'HIGH' && (
                                  <span className="px-1.5 py-0.5 bg-red-600 text-white text-[10px] font-black rounded shadow-xs">
                                    HIGH
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-2 px-2 text-center text-slate-500 font-medium">
                              {p.unit || '-'}
                            </td>
                            <td className="py-2 px-2 text-center font-mono font-bold text-slate-700 dark:text-slate-300 text-[11px]">
                              {p.referenceRangeText || '-'}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            {/* Pathologist Remarks */}
            <div className="pt-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Pathologist Clinical Interpretation Remarks:
              </label>
              <textarea
                rows={3}
                value={clinicalRemarks}
                onChange={e => setClinicalRemarks(e.target.value)}
                placeholder="e.g. Microcytic hypochromic red cell picture noted. Suggestive of Iron Deficiency Anemia."
                className="w-full p-3 border border-slate-300 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-red-500"
              />
            </div>

            {/* Bottom Form Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  handleSaveAndVerify();
                  setIsPreviewOpen(true);
                }}
                className="py-2.5 px-3 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 hover:bg-red-100 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 border border-red-200 dark:border-red-900 shadow-xs"
                title="Open full screen preview inside webpage"
              >
                <Eye className="w-4 h-4 text-red-600" /> Full Preview
              </button>

              <button
                type="button"
                onClick={handleDownloadPDF}
                className="py-2.5 px-3 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 hover:bg-red-100 font-bold text-xs rounded-xl flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>

              <button
                type="button"
                onClick={handleShareWhatsApp}
                className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow"
              >
                <Share2 className="w-4 h-4" /> WhatsApp
              </button>

              <button
                type="button"
                onClick={handleTriggerPrint}
                className="py-2.5 px-3 bg-slate-900 hover:bg-black text-white font-extrabold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-md"
              >
                <Printer className="w-4 h-4" /> Save & Print
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Rendered Report Preview (Morya Pathology Lab reference layout) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-200 dark:bg-slate-950 p-3 rounded-2xl border border-slate-300 dark:border-slate-800 shadow-md">
            <div className="flex flex-wrap items-center justify-between pb-2 px-1 border-b border-slate-300 dark:border-slate-800 mb-2 gap-2">
              <span className="text-xs font-black text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-red-600" />
                Live Report Output Preview
              </span>

              {/* Interactive Zoom Controls */}
              <div className="flex items-center gap-1 bg-slate-300 dark:bg-slate-800 p-0.5 rounded-lg text-xs">
                <button
                  type="button"
                  onClick={() => setZoomLevel(prev => Math.max(0.3, parseFloat((prev - 0.08).toFixed(2))))}
                  className="px-2 py-0.5 rounded bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-extrabold hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors shadow-2xs text-[11px]"
                  title="Zoom Out"
                >
                  🔍 -
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(0.54)}
                  className={`px-2 py-0.5 rounded font-bold transition-colors text-[10.5px] ${
                    zoomLevel === 0.54
                      ? 'bg-red-600 text-white shadow-2xs'
                      : 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100'
                  }`}
                  title="Auto Fit Single Page"
                >
                  Fit Page
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(prev => Math.min(1.2, parseFloat((prev + 0.08).toFixed(2))))}
                  className="px-2 py-0.5 rounded bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 font-extrabold hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors shadow-2xs text-[11px]"
                  title="Zoom In"
                >
                  🔍 +
                </button>
                <button
                  type="button"
                  onClick={() => setZoomLevel(1.0)}
                  className={`px-2 py-0.5 rounded font-bold transition-colors text-[10.5px] ${
                    zoomLevel === 1.0
                      ? 'bg-red-600 text-white shadow-2xs'
                      : 'bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-100 hover:bg-slate-100'
                  }`}
                  title="100% Actual Size"
                >
                  100%
                </button>
              </div>

              <button
                type="button"
                onClick={handleTriggerPrint}
                className="text-[11px] font-black text-red-600 hover:text-red-700 underline flex items-center gap-1"
              >
                <Printer className="w-3 h-3" /> Print
              </button>
            </div>

            <div className="w-full flex justify-center items-start overflow-auto p-2 bg-slate-300/60 dark:bg-slate-900 rounded-xl border border-slate-300 dark:border-slate-800 h-[680px]">
              <div
                className="origin-top flex-shrink-0 shadow-2xl transition-all duration-150"
                style={{ transform: `scale(${zoomLevel})` }}
              >
                <MoryaReportView report={activeReport} settings={settings} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full screen report preview modal with scaling & controls */}
      <ReportPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        report={activeReport}
        settings={settings}
      />
    </div>
  );
};
