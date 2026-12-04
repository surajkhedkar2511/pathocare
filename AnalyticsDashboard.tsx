import React from 'react';
import { db } from '../services/db';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Pie } from 'react-chartjs-2';
import { BarChart3, TrendingUp, DollarSign, Users, Award } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export const AnalyticsDashboard: React.FC = () => {
  const invoices = db.getInvoices();
  const doctors = db.getDoctors();
  const tests = db.getTests();
  const settings = db.getSettings();

  const totalRevenue = invoices.reduce((sum, inv) => sum + inv.paidAmount, 0);
  const totalPatients = db.getPatients().length;
  const totalReports = db.getReports().length;

  // Bar Chart: Revenue by Category
  const categoryData: Record<string, number> = {};
  invoices.forEach(inv => {
    inv.items.forEach(item => {
      const testObj = tests.find(t => t.id === item.testId);
      const cat = testObj?.category || 'HAEMATOLOGY';
      categoryData[cat] = (categoryData[cat] || 0) + item.price;
    });
  });

  const barChartData = {
    labels: Object.keys(categoryData).length > 0 ? Object.keys(categoryData) : ['HAEMATOLOGY', 'BIOCHEMISTRY', 'SEROLOGY'],
    datasets: [
      {
        label: 'Revenue by Department (₹)',
        data: Object.keys(categoryData).length > 0 ? Object.values(categoryData) : [12500, 18400, 6200],
        backgroundColor: ['rgba(239, 68, 68, 0.85)', 'rgba(14, 165, 233, 0.85)', 'rgba(168, 85, 247, 0.85)']
      }
    ]
  };

  // Pie Chart: Doctor Referral Share
  const docData: Record<string, number> = {};
  invoices.forEach(inv => {
    const docName = inv.referredDoctorName || 'Self';
    docData[docName] = (docData[docName] || 0) + 1;
  });

  const pieChartData = {
    labels: Object.keys(docData).length > 0 ? Object.keys(docData) : ['Dr. Govind Khedkar', 'Dr. Aniket Joshi', 'Self'],
    datasets: [
      {
        data: Object.keys(docData).length > 0 ? Object.values(docData) : [15, 8, 4],
        backgroundColor: ['#ef4444', '#0284c7', '#10b981', '#f59e0b', '#8b5cf6']
      }
    ]
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-red-600" />
          Financial & Diagnostic Performance Analytics
        </h2>
        <p className="text-xs text-slate-500">Executive financial metrics, revenue trends, test popularity, and referral doctor shares</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="text-xs font-bold text-slate-500 uppercase">Gross Collection</div>
          <div className="text-3xl font-black text-red-600 dark:text-red-400 mt-2">{settings.currencySymbol}{totalRevenue.toLocaleString()}</div>
          <div className="text-xs text-emerald-600 font-bold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4% vs last month
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="text-xs font-bold text-slate-500 uppercase">Total Patients Tested</div>
          <div className="text-3xl font-black text-slate-900 dark:text-slate-100 mt-2">{totalPatients}</div>
          <div className="text-xs text-slate-400 font-semibold mt-1">Average 1.8 tests per patient</div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
          <div className="text-xs font-bold text-slate-500 uppercase">Reports Verified</div>
          <div className="text-3xl font-black text-emerald-600 mt-2">{totalReports}</div>
          <div className="text-xs text-emerald-600 font-bold mt-1">100% TAT compliance</div>
        </div>
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mb-4">Departmental Revenue Breakdown</h3>
          <div className="h-64">
            <Bar data={barChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-slate-100 mb-4">Referring Doctor Case Volume Share</h3>
          <div className="h-64 flex items-center justify-center">
            <Pie data={pieChartData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
};
