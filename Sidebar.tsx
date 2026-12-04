import React from 'react';
import {
  LayoutDashboard,
  FileSpreadsheet,
  UserPlus,
  Users,
  TestTube2,
  FileText,
  Receipt,
  UserCheck,
  FlaskConical,
  Boxes,
  PackageCheck,
  Calendar,
  BarChart3,
  ShieldCheck,
  Settings,
  Database,
  X,
  Sparkles,
  ChevronRight,
  Building2
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  userRole: string;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isMobileOpen,
  onCloseMobile
}) => {
  const menuCategories = [
    {
      title: 'CORE WORKFLOW',
      items: [
        {
          id: 'result-entry',
          label: 'Test Result Entry & Print',
          subtitle: 'Enter values, print & WhatsApp',
          icon: FileSpreadsheet,
          badge: 'PRIMARY'
        },
        {
          id: 'register',
          label: 'Patient Registration',
          subtitle: 'Add new patient & order tests',
          icon: UserPlus
        },
        {
          id: 'samples',
          label: 'Sample Collection',
          subtitle: 'Barcode tracking & accessioning',
          icon: TestTube2
        },
        {
          id: 'reports',
          label: 'Pathology Reports Archive',
          subtitle: 'Search, PDF & WhatsApp dispatch',
          icon: FileText
        }
      ]
    },
    {
      title: 'PATIENTS & SERVICES',
      items: [
        {
          id: 'dashboard',
          label: 'Executive Dashboard',
          subtitle: 'Real-time lab KPIs & summary',
          icon: LayoutDashboard
        },
        {
          id: 'patients',
          label: 'Patient Directory',
          subtitle: 'History, reports & invoices',
          icon: Users
        },
        {
          id: 'billing',
          label: 'Billing & Invoices',
          subtitle: 'Payments, receipts & discounts',
          icon: Receipt
        },
        {
          id: 'appointments',
          label: 'Home Collection & Apt.',
          subtitle: 'Phlebotomist booking queue',
          icon: Calendar
        }
      ]
    },
    {
      title: 'MASTERS & INVENTORY',
      items: [
        {
          id: 'tests',
          label: 'Test Catalog & Price Master',
          subtitle: 'NABL tests & normal ranges',
          icon: FlaskConical
        },
        {
          id: 'packages',
          label: 'Health Checkup Packages',
          subtitle: 'Bundled test panels & rates',
          icon: PackageCheck
        },
        {
          id: 'inventory',
          label: 'Reagents & Stock',
          subtitle: 'Expiries, stock & alerts',
          icon: Boxes
        },
        {
          id: 'doctors',
          label: 'Referring Doctors',
          subtitle: 'Commissions & doctor directory',
          icon: UserCheck
        }
      ]
    },
    {
      title: 'ADMIN & SYSTEM',
      items: [
        {
          id: 'analytics',
          label: 'Analytics & Revenue',
          subtitle: 'Monthly graphs & report stats',
          icon: BarChart3
        },
        {
          id: 'audit',
          label: 'Audit Trail Logs',
          subtitle: 'Compliance & user activities',
          icon: ShieldCheck
        },
        {
          id: 'settings',
          label: 'Lab Branding & Header',
          subtitle: 'Marathi/English letterhead',
          icon: Settings
        },
        {
          id: 'backup',
          label: 'Database Backup',
          subtitle: 'JSON Export & System Restore',
          icon: Database
        }
      ]
    }
  ];

  return (
    <>
      {/* Mobile backdrop */}
      {isMobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 md:hidden no-print"
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed md:sticky top-0 md:top-16 z-50 md:z-30 h-screen md:h-[calc(100vh-4rem)] w-64 md:w-72 bg-slate-900 text-slate-300 border-r border-slate-800 flex flex-col justify-between transition-transform duration-300 no-print overflow-hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Mobile close header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-800 md:hidden">
          <span className="font-extrabold text-white text-sm uppercase tracking-wider">Navigation Menu</span>
          <button onClick={onCloseMobile} className="text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu Items list */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5 custom-scrollbar">
          <div className="px-3 text-[10px] font-black text-red-500 uppercase tracking-widest flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-red-500" />
              <span>Pathology Workstation</span>
            </span>
            <span className="text-[9px] bg-red-950 text-red-400 px-1.5 py-0.5 rounded font-mono font-bold border border-red-900">
              NABL
            </span>
          </div>

          {menuCategories.map((category, catIdx) => (
            <div key={catIdx} className="space-y-1">
              <div className="px-3 text-[10px] font-bold text-slate-500 tracking-wider">
                {category.title}
              </div>
              <div className="space-y-1 mt-1">
                {category.items.map(item => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onTabChange(item.id);
                        onCloseMobile();
                      }}
                      className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl font-bold transition-all relative group ${
                        isActive
                          ? 'bg-gradient-to-r from-red-600 to-red-700 text-white shadow-md shadow-red-950/50 ring-1 ring-white/20'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-transparent'
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg flex-shrink-0 ${isActive ? 'bg-white/10 text-white' : 'bg-slate-800 text-slate-400 group-hover:text-red-400 group-hover:bg-slate-700/60'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold truncate leading-tight">{item.label}</span>
                          {item.badge ? (
                            <span className="px-1.5 py-0.2 bg-red-500 text-white font-extrabold text-[8px] rounded uppercase tracking-tighter">
                              {item.badge}
                            </span>
                          ) : (
                            isActive && <ChevronRight className="w-3.5 h-3.5 text-white/70" />
                          )}
                        </div>
                        <p className={`text-[10px] truncate mt-0.5 ${isActive ? 'text-red-100 font-medium' : 'text-slate-500 font-normal'}`}>
                          {item.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sidebar Footer info */}
        <div className="p-3.5 border-t border-slate-800 text-[11px] text-slate-500 bg-slate-950/80 flex items-center justify-between flex-shrink-0">
          <div>
            <div className="font-extrabold text-slate-200 flex items-center gap-1.5 text-xs">
              <FlaskConical className="w-4 h-4 text-red-500" />
              <span>मोरया पॅथॉलॉजी</span>
            </div>
            <div className="text-[9px] text-slate-400 font-medium">Beed Branch • Diagnostic Suite</div>
          </div>
          <span className="px-2 py-0.5 bg-slate-800 text-slate-300 text-[9px] font-mono font-bold rounded border border-slate-700">
            v2.4
          </span>
        </div>
      </aside>
    </>
  );
};

