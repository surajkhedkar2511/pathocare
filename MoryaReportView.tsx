import React from 'react';
import { TestReport, LabSettings } from '../../types';
import { HistogramChart } from '../common/HistogramChart';

interface MoryaReportViewProps {
  report: TestReport;
  settings: LabSettings;
  id?: string;
  showHistogram?: boolean;
}

export const MoryaReportView: React.FC<MoryaReportViewProps> = ({
  report,
  settings,
  id = 'morya-pathology-report',
  showHistogram = true
}) => {
  return (
    <div
      id={id}
      className="report-container !bg-white !text-slate-800 font-sans p-4 md:p-6 max-w-4xl mx-auto shadow-2xl border border-slate-300 rounded-none relative transition-all flex flex-col justify-between"
      style={{
        width: '210mm',
        minHeight: '297mm',
        boxSizing: 'border-box',
        color: '#1e293b',
        backgroundColor: '#ffffff'
      }}
    >
      <div>
        {/* 1. TOP HEADER SECTION - HIGH ACCURACY MARATHI LETTERHEAD BANNER */}
        <div className="border-b-2 border-slate-800 pb-1.5 mb-2">
          <div className="flex items-center justify-between">
            {/* Left Column: Circle Logo & Reg No with Vertical Divider */}
            <div className="w-3/12 flex items-center gap-2 border-r-2 border-slate-800 pr-2">
              <div className="flex flex-col items-center">
                <div className="w-20 h-20 rounded-full border-2 border-amber-600 bg-white flex items-center justify-center overflow-hidden mb-0.5 shadow-sm relative">
                  {settings.logoUrl ? (
                    <img src={settings.logoUrl} alt="Lab Logo" className="w-full h-full object-cover" />
                  ) : (
                    /* Realistic Photorealistic Diagnostic Lab Emblem */
                    <img
                      src="/assets/morya_pathology_logo.png"
                      alt="Morya Pathology Official Emblem"
                      className="w-full h-full object-cover rounded-full"
                    />
                  )}
                </div>
                <div className="text-[9.5px] font-extrabold text-slate-800 whitespace-nowrap tracking-tighter">
                  Reg No.{settings.regNo || 'C19002/255/1B-19'}
                </div>
              </div>
            </div>

            {/* Center & Right Column: Marathi Title, Underline, Phone & Location Ribbon */}
            <div className="w-9/12 pl-3 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                {/* Center Main Marathi Brand Title */}
                <div className="flex-1 text-center">
                  <h1 className="text-3xl md:text-[38px] font-black text-red-700 font-marathi tracking-tight leading-none mb-0.5">
                    {settings.labNameMarathi || 'मोरया पॅथॉलॉजी लॅब'}
                  </h1>
                </div>

                {/* Right Realistic Medical Microscope Graphic */}
                <div className="w-16 h-16 flex items-center justify-center ml-2">
                  <img
                    src="/assets/realistic_microscope_icon.png"
                    alt="Diagnostic Microscope"
                    className="w-full h-full object-contain drop-shadow-xs"
                  />
                </div>
              </div>

              {/* Horizontal Line below Title */}
              <div className="border-b-2 border-slate-800 my-0.5 w-full" />

              {/* Phone & Location Ribbon Container */}
              <div className="flex flex-col items-end space-y-0.5">
                {/* Phone Numbers */}
                <div className="text-[11px] font-extrabold text-slate-800 flex items-center gap-1">
                  <span className="w-3.5 h-3.5 rounded-full bg-slate-800 text-white flex items-center justify-center text-[8px] font-bold">📞</span>
                  <span>{settings.phone1 || '9325494497'} / {settings.phone2 || '9307655970'}</span>
                </div>

                {/* Location Badge Ribbon matching exact reference PDF screenshot */}
                <div className="bg-red-800 text-white font-bold font-marathi text-[11px] px-3 py-0.5 rounded-l-full rounded-r-md shadow-xs flex items-center gap-1 ml-auto border border-red-900">
                  <span>📍</span>
                  <span>{settings.addressMarathi || 'तिंतरवणी, ता. शिरुर (का.), जि. बीड'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. PATIENT INFO BLOCK - ULTRA-CLEAR ALIGNED GRID */}
        <div className="border border-slate-800 text-[10.5px] font-medium mb-2 bg-slate-50/80 p-2 rounded-xs shadow-2xs">
          <div className="grid grid-cols-12 gap-x-4 gap-y-1">
            <div className="col-span-7 flex items-baseline">
              <span className="w-24 font-bold text-slate-700 flex-shrink-0">Name</span>
              <span className="font-bold text-slate-800 mr-2 flex-shrink-0">:</span>
              <span className="font-extrabold text-slate-900 uppercase tracking-wide flex-1">{report?.patientName || ''}</span>
            </div>
            <div className="col-span-5 flex items-baseline">
              <span className="w-24 font-bold text-slate-700 flex-shrink-0">Patient ID</span>
              <span className="font-bold text-slate-800 mr-2 flex-shrink-0">:</span>
              <span className="font-extrabold text-slate-900 font-mono flex-1">{report?.patientId || ''}</span>
            </div>

            <div className="col-span-7 flex items-baseline">
              <span className="w-24 font-bold text-slate-700 flex-shrink-0">Sex / Age</span>
              <span className="font-bold text-slate-800 mr-2 flex-shrink-0">:</span>
              <span className="font-bold text-slate-900 flex-1">{report?.patientGender || 'Male'} / {report?.patientAge || 30} Yrs</span>
            </div>
            <div className="col-span-5 flex items-baseline">
              <span className="w-24 font-bold text-slate-700 flex-shrink-0">Reg Date</span>
              <span className="font-bold text-slate-800 mr-2 flex-shrink-0">:</span>
              <span className="font-bold text-slate-900 flex-1">{report?.sampleCollectedAt || report?.reportDate || ''}</span>
            </div>

            <div className="col-span-7 flex items-baseline">
              <span className="w-24 font-bold text-slate-700 flex-shrink-0">Ref.By</span>
              <span className="font-bold text-slate-800 mr-2 flex-shrink-0">:</span>
              <span className="font-bold text-slate-900 flex-1">{report?.referredDoctorName || 'Self'}</span>
            </div>
            <div className="col-span-5 flex items-baseline">
              <span className="w-24 font-bold text-slate-700 flex-shrink-0">Report Date</span>
              <span className="font-bold text-slate-800 mr-2 flex-shrink-0">:</span>
              <span className="font-bold text-slate-900 flex-1">{report?.reportDate || ''}</span>
            </div>

            <div className="col-span-7 flex items-baseline">
              <span className="w-24 font-bold text-slate-700 flex-shrink-0">Address</span>
              <span className="font-bold text-slate-800 mr-2 flex-shrink-0">:</span>
              <span className="font-semibold text-slate-800 flex-1">{(report?.patientAddress || 'Beed').replace(/Tinterwani/g, 'Tintarwani')}</span>
            </div>
            <div className="col-span-5 flex items-baseline">
              <span className="w-24 font-bold text-slate-700 flex-shrink-0">Mobile No</span>
              <span className="font-bold text-slate-800 mr-2 flex-shrink-0">:</span>
              <span className="font-semibold text-slate-800 font-mono flex-1">{report?.patientPhone || '9325494497'}</span>
            </div>
          </div>
        </div>

        {/* 3. TEST RESULTS SECTION - ULTRA-CLEAR ALIGNED TABLE */}
        <div className="mb-2">
          {report?.results && Array.isArray(report.results) && report.results.map((testGroup, groupIdx) => (
            <div key={groupIdx} className="mb-2">
              {/* Optional Section Banner if multiple tests */}
              {report.results.length > 1 && (
                <div className="bg-slate-800 text-white font-black text-[10px] px-3 py-1 uppercase tracking-wide flex items-center justify-between mb-0.5">
                  <span>{testGroup.testName}</span>
                  <span className="text-[9px] font-normal text-slate-300 font-mono">{testGroup.category}</span>
                </div>
              )}

              {/* Table */}
              <table className="w-full text-[10.5px] border-collapse">
                <thead>
                  <tr className="border-y-2 border-slate-800 bg-slate-100 text-[10px]">
                    <th className="py-1 px-3 w-[42%] text-slate-900 font-black tracking-normal text-left">TEST NAME</th>
                    <th className="py-1 px-2 w-[18%] text-slate-900 font-black tracking-normal text-center">VALUE</th>
                    <th className="py-1 px-2 w-[15%] text-slate-900 font-black tracking-normal text-center">UNITS</th>
                    <th className="py-1 px-3 w-[25%] text-slate-900 font-black tracking-normal text-center">NORMAL RANGE</th>
                  </tr>
                </thead>
                <tbody>
                  {testGroup.parameters && Array.isArray(testGroup.parameters) && testGroup.parameters.map((param, pIdx) => {
                    if (param.isHeader) {
                      return (
                        <tr key={pIdx} className="bg-slate-100/90">
                          <td
                            colSpan={4}
                            className="py-1 px-3 font-black text-slate-900 uppercase tracking-normal text-left border-y border-slate-700 text-[10px]"
                          >
                            {param.parameterName}
                          </td>
                        </tr>
                      );
                    }

                    const isAbnormal = param.flag === 'LOW' || param.flag === 'HIGH' || param.flag === 'CRITICAL';

                    return (
                      <tr key={pIdx} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="py-0.5 md:py-1 px-3 font-semibold text-slate-800 text-left w-[42%]">
                          {param.parameterName}
                        </td>
                        <td className="py-0.5 md:py-1 px-2 text-center w-[18%]">
                          {isAbnormal ? (
                            <span className="abnormal-highlight inline-block px-1.5 py-0.2 rounded font-black text-amber-950 bg-amber-200">
                              {param.value}
                            </span>
                          ) : (
                            <span className="font-extrabold text-slate-900">{param.value}</span>
                          )}
                        </td>
                        <td className="py-0.5 md:py-1 px-2 text-center font-medium text-slate-700 w-[15%]">
                          {param.unit}
                        </td>
                        <td className="py-0.5 md:py-1 px-3 text-center font-semibold text-slate-800 w-[25%]">
                          {param.referenceRangeText}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        {/* 4. CLINICAL REMARKS */}
        {report.clinicalRemarks && (
          <div className="border border-slate-300 rounded-sm p-1.5 mb-2 text-[9.5px] bg-slate-50/80">
            <span className="font-extrabold text-slate-900 block mb-0.5 text-left uppercase tracking-wide">Clinical Remarks / Interpretation:</span>
            <p className="text-slate-800 font-medium italic leading-snug text-left">{report.clinicalRemarks}</p>
          </div>
        )}
      </div>

      {/* 5. CLEAN FOOTER SECTION - STRICT 1-PAGE FIT */}
      <div className="pt-2 mt-auto">
        <div className="text-center font-bold text-[9.5px] text-slate-500 tracking-widest mb-2">
          --End Of Report--
        </div>

        <div className="flex items-end justify-between px-1 pb-1">
          {/* Bottom Left Call For Blood Test */}
          <div className="text-[10px] font-black text-slate-800">
            Call For <span className="text-red-700 font-black">BLOOD TEST</span>
            <div className="text-xs font-black text-slate-900 mt-0.5 flex items-center gap-1 font-mono">
              <span>📞</span> {settings.phone1 || '9325494497'}
            </div>
          </div>

          {/* Bottom Right Technician Signature Block */}
          <div className="text-center min-w-[140px]">
            {settings.labTechnicianSignatureUrl && (
              <div className="h-9 flex items-center justify-center mb-0.5">
                <img src={settings.labTechnicianSignatureUrl} alt="Signature" className="h-8 object-contain" />
              </div>
            )}
            <div className="w-36 border-t-2 border-slate-800 mx-auto mb-1 pt-0.5" />
            <div className="font-extrabold text-xs text-slate-900 tracking-wider uppercase">
              LAB TECHNICIAN
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
