import React from 'react';
import { Invoice, LabSettings } from '../../types';
import { QRCodeRenderer } from '../common/QRCodeRenderer';

interface InvoicePrintViewProps {
  invoice: Invoice;
  settings: LabSettings;
  id?: string;
}

export const InvoicePrintView: React.FC<InvoicePrintViewProps> = ({
  invoice,
  settings,
  id = 'invoice-print-container'
}) => {
  return (
    <div
      id={id}
      className="bg-white text-slate-900 font-sans p-6 max-w-3xl mx-auto border border-slate-300 shadow-lg rounded-none"
      style={{ color: '#000000', backgroundColor: '#ffffff' }}
    >
      {/* Header */}
      <div className="flex justify-between items-start border-b-2 border-slate-900 pb-4 mb-4">
        <div>
          <h1 className="text-2xl font-black text-red-700 uppercase">
            {settings.labNameEnglish || 'MORYA PATHOLOGY LAB'}
          </h1>
          <p className="text-xs font-semibold text-slate-700">
            {settings.addressEnglish || 'Tintarwani, Tal. Shirur (Ka.), Dist. Beed'}
          </p>
          <p className="text-xs font-bold text-slate-800">
            Phone: {settings.phone1} / {settings.phone2} | Reg No: {settings.regNo}
          </p>
        </div>
        <div className="text-right">
          <span className="bg-slate-900 text-white font-extrabold px-3 py-1 text-sm tracking-wider uppercase inline-block mb-1">
            TAX INVOICE / RECEIPT
          </span>
          <p className="text-xs font-bold text-slate-900">Invoice No: {invoice.invoiceNo}</p>
          <p className="text-xs text-slate-700">Date: {new Date(invoice.createdAt).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Patient & Doctor Details */}
      <div className="grid grid-cols-2 gap-4 border border-slate-300 p-3 text-xs mb-4 bg-slate-50">
        <div>
          <p className="font-bold text-slate-900">Patient Details:</p>
          <p className="font-semibold text-slate-800">Name: {invoice.patientName}</p>
          <p className="text-slate-700">Phone: {invoice.patientPhone}</p>
          <p className="text-slate-700">Patient ID: {invoice.patientId}</p>
        </div>
        <div>
          <p className="font-bold text-slate-900">Referral Details:</p>
          <p className="font-semibold text-slate-800">Referred By: {invoice.referredDoctorName}</p>
          <p className="text-slate-700">Branch: Morya Main - Tintarwani</p>
          <p className="text-slate-700">Billed By: {invoice.createdBy}</p>
        </div>
      </div>

      {/* Table */}
      <table className="w-full text-xs border-collapse border border-slate-300 mb-4">
        <thead>
          <tr className="bg-slate-800 text-white font-bold">
            <th className="p-2 border border-slate-300 text-left">#</th>
            <th className="p-2 border border-slate-300 text-left">Test / Package Description</th>
            <th className="p-2 border border-slate-300 text-right">Price ({settings.currencySymbol})</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, index) => (
            <tr key={index} className="border-b border-slate-200">
              <td className="p-2 border border-slate-300 font-semibold">{index + 1}</td>
              <td className="p-2 border border-slate-300 font-bold">{item.testName}</td>
              <td className="p-2 border border-slate-300 text-right font-semibold">
                {settings.currencySymbol}{item.price.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Calculations */}
      <div className="flex justify-between items-end mb-6">
        {/* UPI QR Payment Code */}
        <div className="text-center p-2 border border-slate-200 bg-slate-50 rounded">
          <QRCodeRenderer value={`upi://pay?pa=moryalab@upi&pn=MoryaPathologyLab&am=${invoice.totalAmount}&cu=INR`} size={80} />
          <p className="text-[10px] font-bold text-slate-700 mt-1">Scan to Pay via GPay / PhonePe / Paytm</p>
        </div>

        <div className="w-64 text-xs font-semibold space-y-1.5 border border-slate-300 p-3 bg-slate-50">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span>{settings.currencySymbol}{invoice.subtotal.toFixed(2)}</span>
          </div>
          {invoice.discountAmount > 0 && (
            <div className="flex justify-between text-emerald-700">
              <span>Discount ({invoice.discountPercentage}%):</span>
              <span>- {settings.currencySymbol}{invoice.discountAmount.toFixed(2)}</span>
            </div>
          )}
          {invoice.gstAmount > 0 && (
            <div className="flex justify-between text-slate-700">
              <span>GST ({invoice.gstRate}%):</span>
              <span>+ {settings.currencySymbol}{invoice.gstAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between font-extrabold text-sm border-t border-slate-900 pt-1 text-slate-900">
            <span>Total Amount:</span>
            <span>{settings.currencySymbol}{invoice.totalAmount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between font-bold text-emerald-700">
            <span>Paid Amount:</span>
            <span>{settings.currencySymbol}{invoice.paidAmount.toFixed(2)}</span>
          </div>
          {invoice.dueAmount > 0 && (
            <div className="flex justify-between font-bold text-rose-700">
              <span>Balance Due:</span>
              <span>{settings.currencySymbol}{invoice.dueAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="text-[10px] font-bold uppercase text-slate-800 border-t border-slate-300 pt-1">
            Payment Mode: {invoice.paymentMode.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-400 pt-3 text-[10px] text-slate-600 flex justify-between items-center">
        <div>
          <p className="font-bold text-slate-800">Terms & Conditions:</p>
          <p>1. Computerized valid receipt. No signature required.</p>
          <p>2. Report delivery time depends on test methodology.</p>
        </div>
        <div className="text-right font-bold text-slate-800">
          Authorized Signatory<br />
          Morya Pathology Lab
        </div>
      </div>
    </div>
  );
};
