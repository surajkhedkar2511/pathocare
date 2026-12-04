import React, { useState } from 'react';
import { db } from '../services/db';
import { TestReport } from '../types';
import { reportService } from '../services/reportService';
import { ReportPreviewModal } from '../components/reports/ReportPreviewModal';
import { MoryaReportView } from '../components/reports/MoryaReportView';
import { FileText, Download, Share2, Search, Eye } from 'lucide-react';
import { Badge } from '../components/common/Badge';

export const ReportsList: React.FC = () => {
  const reports = db.getReports();
  const settings = db.getSettings();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState<TestReport | null>(reports[0] || null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [downloadingReport, setDownloadingReport] = useState<TestReport | null>(null);

  const filteredReports = reports.filter(r =>
    r.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.reportNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownloadPDF = async (report: TestReport) => {
    setDownloadingReport(report);
    setTimeout(async () => {
      await reportService.downloadReportPDF('morya-pathology-report-export', `Report_${report.reportNo}_${report.patientName.replace(/\s+/g, '_')}`);
      setDownloadingReport(null);
    }, 150);
  };

  const handleShareWhatsApp = (report: TestReport) => {
    const url = reportService.getWhatsAppShareUrl(report, report.patientPhone || '9325494497');
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 md:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <FileText className="w-6 h-6 text-red-600" />
            Pathology Reports Archive & Dispatch
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">Search verified patient pathology reports, preview A4 letterheads, download PDF & dispatch via WhatsApp</p>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex items-center gap-3">
        <Search className="w-5 h-5 text-slate-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Search reports by Patient Name, ID (20260001), or Report No (RPT-2026-0001)..."
          className="w-full bg-transparent text-xs font-semibold text-slate-800 dark:text-slate-200 placeholder-slate-400 outline-none"
        />
      </div>

      {/* Reports Data Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-extrabold uppercase text-[10px] tracking-wider">
                <th className="py-3 px-4">Report No</th>
                <th className="py-3 px-4">Patient Name</th>
                <th className="py-3 px-4">Age / Sex</th>
                <th className="py-3 px-4">Referred Doctor</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredReports.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 font-semibold">
                    No pathology reports found matching "{searchTerm}"
                  </td>
                </tr>
              ) : (
                filteredReports.map(report => (
                  <tr key={report.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors font-medium">
                    <td className="py-3 px-4 font-mono font-bold text-red-600 dark:text-red-400">
                      {report.reportNo}
                    </td>
                    <td className="py-3 px-4 font-extrabold text-slate-900 dark:text-slate-100">
                      {report.patientName}
                      <div className="text-[10px] text-slate-400 font-mono">ID: {report.patientId}</div>
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                      {report.patientAge}Y / {report.patientGender}
                    </td>
                    <td className="py-3 px-4 font-bold text-slate-700 dark:text-slate-300">
                      {report.referredDoctorName}
                    </td>
                    <td className="py-3 px-4 text-slate-500 font-mono text-[11px]">
                      {report.reportDate}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant="success">
                        VERIFIED
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setSelectedReport(report);
                            setIsPreviewOpen(true);
                          }}
                          className="px-2.5 py-1.5 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 hover:bg-red-100 font-bold text-xs rounded-lg flex items-center gap-1 border border-red-200 dark:border-red-900 transition-colors"
                          title="Open full screen preview inside webpage"
                        >
                          <Eye className="w-3.5 h-3.5 text-red-600" /> Full Preview
                        </button>

                        <button
                          onClick={() => handleDownloadPDF(report)}
                          className="p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 rounded-lg transition-colors"
                          title="Download PDF Report"
                        >
                          <Download className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleShareWhatsApp(report)}
                          className="p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 rounded-lg transition-colors"
                          title="Share on WhatsApp"
                        >
                          <Share2 className="w-4 h-4" />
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

      {/* Full screen report preview modal */}
      {selectedReport && (
        <ReportPreviewModal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          report={selectedReport}
          settings={settings}
        />
      )}

      {/* Hidden offscreen export container for direct download */}
      {downloadingReport && (
        <div style={{ position: 'fixed', left: '-9999px', top: '0', zIndex: -100 }}>
          <MoryaReportView
            id="morya-pathology-report-export"
            report={downloadingReport}
            settings={settings}
          />
        </div>
      )}
    </div>
  );
};
