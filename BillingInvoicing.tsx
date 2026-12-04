import React, { useState } from 'react';
import { db } from '../services/db';
import { Invoice } from '../types';
import { reportService } from '../services/reportService';
import { InvoicePrintView } from '../components/reports/InvoicePrintView';
import { Receipt, Printer, Share2, Search, QrCode, Eye } from 'lucide-react';
import { Modal } from '../components/common/Modal';
import { Badge } from '../components/common/Badge';

export const BillingInvoicing: React.FC = () => {
  const invoices = db.getInvoices();
  const settings = db.getSettings();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(invoices[0] || null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const filteredInvoices = invoices.filter(inv =>
    inv.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inv.patientId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleShareWhatsApp = (inv: Invoice) => {
    const url = reportService.getWhatsAppInvoiceUrl(inv, inv.patientPhone);
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Receipt className="w-6 h-6 text-emerald-600" />
            Billing, Invoicing & Daily Ledger
          </h2>
          <p className="text-xs text-slate-500">Track billing receipts, discount ledgers, GST summaries, and UPI payment receipts</p>
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="relative w-full">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search invoice by Invoice No (INV-2026-0001), Patient Name..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-900 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Invoices Table */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase tracking-wider">
                <th className="py-3.5 px-4">Invoice No</th>
                <th className="py-3.5 px-4">Patient Name</th>
                <th className="py-3.5 px-4">Tests Billed</th>
                <th className="py-3.5 px-4">Total Amount</th>
                <th className="py-3.5 px-4">Paid</th>
                <th className="py-3.5 px-4">Mode</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-semibold text-slate-800 dark:text-slate-200">
              {filteredInvoices.map(inv => (
                <tr key={inv.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3.5 px-4 font-mono font-bold text-slate-900 dark:text-slate-100">
                    {inv.invoiceNo}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 dark:text-slate-100">{inv.patientName}</div>
                    <div className="text-[10px] text-slate-400">{inv.patientPhone}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    {inv.items.map(i => i.testName).join(', ')}
                  </td>
                  <td className="py-3.5 px-4 font-black text-slate-900 dark:text-slate-100">
                    {settings.currencySymbol}{inv.totalAmount}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600">
                    {settings.currencySymbol}{inv.paidAmount}
                  </td>
                  <td className="py-3.5 px-4 uppercase text-[10px] font-extrabold text-slate-500">
                    {inv.paymentMode}
                  </td>
                  <td className="py-3.5 px-4">
                    <Badge variant={inv.paymentStatus === 'paid' ? 'success' : 'danger'}>
                      {inv.paymentStatus.toUpperCase()}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          setSelectedInvoice(inv);
                          setIsPreviewOpen(true);
                        }}
                        className="px-2.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold rounded-lg flex items-center gap-1 text-[11px]"
                      >
                        <Eye className="w-3.5 h-3.5" /> View Receipt
                      </button>
                      <button
                        onClick={() => handleShareWhatsApp(inv)}
                        className="px-2.5 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold rounded-lg flex items-center gap-1 text-[11px]"
                      >
                        <Share2 className="w-3.5 h-3.5" /> WhatsApp
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Receipt Modal */}
      {selectedInvoice && isPreviewOpen && (
        <Modal
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
          title={`Invoice Receipt - ${selectedInvoice.invoiceNo} (${selectedInvoice.patientName})`}
          maxWidth="4xl"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700 no-print">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Receipt Print Options</span>
              <button
                onClick={() => reportService.triggerPrint()}
                className="px-4 py-2 bg-slate-900 text-white font-extrabold text-xs rounded-lg flex items-center gap-2"
              >
                <Printer className="w-4 h-4" /> Print Tax Receipt
              </button>
            </div>

            <div className="p-2 bg-slate-200 dark:bg-slate-950 rounded-xl overflow-x-auto">
              <InvoicePrintView invoice={selectedInvoice} settings={settings} />
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
