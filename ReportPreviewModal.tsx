import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { TestReport, LabSettings } from '../../types';
import { MoryaReportView } from './MoryaReportView';
import { reportService } from '../../services/reportService';
import {
  Printer,
  Download,
  Share2,
  X,
  FileText,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  Maximize2
} from 'lucide-react';

interface ReportPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: TestReport;
  settings: LabSettings;
}

export const ReportPreviewModal: React.FC<ReportPreviewModalProps> = ({
  isOpen,
  onClose,
  report,
  settings
}) => {
  const [scale, setScale] = useState(0.85);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll & reset scrollTop to 0 when modal opens
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => {
        if (containerRef.current) {
          containerRef.current.scrollTop = 0;
        }
      }, 10);

      const windowHeight = window.innerHeight;
      if (windowHeight < 800) setScale(0.7);
      else if (windowHeight < 1000) setScale(0.8);
      else setScale(0.88);

      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || !report) return null;

  const handlePrint = () => {
    reportService.triggerPrint('morya-pathology-report-full');
  };

  const handleDownloadPDF = () => {
    reportService.downloadReportPDF('morya-pathology-report-full', `Report_${report.reportNo}_${report.patientName.replace(/\s+/g, '_')}`);
  };

  const handleShareWhatsApp = () => {
    const url = reportService.getWhatsAppShareUrl(report, report.patientPhone || '9325494497');
    window.open(url, '_blank');
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] bg-slate-900/60 backdrop-blur-md flex flex-col no-print animate-fade-in overflow-hidden">
      {/* Top Floating Control Bar - Mounts on top of page header (z-[9999]) */}
      <div className="h-16 bg-white border-b border-slate-200 px-4 md:px-8 flex items-center justify-between flex-shrink-0 text-slate-800 shadow-lg z-[10000]">
        {/* Left: Report Info */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-red-50 border border-red-200 text-red-600">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-sm md:text-base text-slate-900 truncate max-w-xs md:max-w-md">
                {report.patientName}
              </h3>
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-300 font-mono font-extrabold text-[10px] rounded-full uppercase flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Verified
              </span>
            </div>
            <p className="text-[11px] text-slate-600 font-mono font-medium">
              Report No: <strong className="text-slate-900">{report.reportNo}</strong> • {report.patientAge}Y / {report.patientGender}
            </p>
          </div>
        </div>

        {/* Center: Zoom Controls */}
        <div className="hidden md:flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
          <button
            onClick={() => setScale(prev => Math.max(0.4, prev - 0.1))}
            className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-200 rounded-lg transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <span className="px-2.5 text-xs font-mono font-bold text-slate-800 min-w-[50px] text-center">
            {Math.round(scale * 100)}%
          </span>

          <button
            onClick={() => setScale(prev => Math.min(1.3, prev + 0.1))}
            className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-200 rounded-lg transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <div className="w-px h-4 bg-slate-300 mx-1" />

          <button
            onClick={() => setScale(0.85)}
            className="p-1.5 text-slate-700 hover:text-slate-900 hover:bg-slate-200 rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
            title="Fit View"
          >
            <Maximize2 className="w-3.5 h-3.5" /> Fit
          </button>
        </div>

        {/* Right: Action Buttons + Explicit Red Cancel */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs rounded-xl flex items-center gap-1.5 border border-slate-300 transition-colors shadow-xs"
          >
            <Printer className="w-4 h-4 text-red-600" />
            <span className="hidden sm:inline">Print Report</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs rounded-xl flex items-center gap-1.5 border border-slate-300 transition-colors shadow-xs"
          >
            <Download className="w-4 h-4 text-slate-700" />
            <span className="hidden sm:inline">Save PDF</span>
          </button>

          <button
            onClick={handleShareWhatsApp}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-xs"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">WhatsApp</span>
          </button>

          <div className="w-px h-6 bg-slate-300 mx-1" />

          {/* Cancel & Close Button */}
          <button
            onClick={onClose}
            className="px-3.5 py-2 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-md border border-red-500"
            title="Cancel and close PDF preview overlay (ESC)"
          >
            <X className="w-4 h-4" />
            <span>Cancel Preview</span>
          </button>
        </div>
      </div>

      {/* Main Preview Workspace Container (Light Gray Canvas, Zero Dark Theme) */}
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center items-start bg-slate-200/90 custom-scrollbar"
      >
        <div
          className="transition-transform duration-150 origin-top shadow-2xl rounded-none border border-slate-300 bg-white"
          style={{ transform: `scale(${scale})` }}
        >
          <MoryaReportView
            id="morya-pathology-report-full"
            report={report}
            settings={settings}
          />
        </div>
      </div>
    </div>,
    document.body
  );
};
