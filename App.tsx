import React, { useState, useEffect } from 'react';
import { db } from './services/db';
import { authService } from './services/authService';
import { User, Branch } from './types';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';

// Pages
import { Dashboard } from './pages/Dashboard';
import { PatientRegistration } from './pages/PatientRegistration';
import { PatientsList } from './pages/PatientsList';
import { SampleCollection } from './pages/SampleCollection';
import { TestResultEntry } from './pages/TestResultEntry';
import { ReportsList } from './pages/ReportsList';
import { BillingInvoicing } from './pages/BillingInvoicing';
import { DoctorManagement } from './pages/DoctorManagement';
import { TestCatalog } from './pages/TestCatalog';
import { InventoryManagement } from './pages/InventoryManagement';
import { HealthPackages } from './pages/HealthPackages';
import { Appointments } from './pages/Appointments';
import { AnalyticsDashboard } from './pages/AnalyticsDashboard';
import { AuditLogs } from './pages/AuditLogs';
import { Settings } from './pages/Settings';
import { BackupRestore } from './pages/BackupRestore';
import { LabTenantsManagement } from './pages/LabTenantsManagement';
import { AuthPage } from './pages/AuthPage';

export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => db.isAuthenticated());
  const [activeTab, setActiveTab] = useState('result-entry');
  const [currentUser, setCurrentUser] = useState<User>(() => db.getCurrentUser());
  const [currentBranch, setCurrentBranch] = useState<Branch>(db.getBranches()[0]);
  const [darkMode, setDarkMode] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Sync dark mode class on <html> tag
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Verify backend session on mount if token is stored
  useEffect(() => {
    if (authService.getToken()) {
      authService.getMe().then(user => {
        if (user) {
          setCurrentUser(user);
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
        }
      });
    }
  }, []);

  const labSettings = db.getSettings();

  if (!isAuthenticated) {
    return (
      <AuthPage
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setIsAuthenticated(true);
        }}
      />
    );
  }

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard userRole={currentUser.role} onNavigate={tab => setActiveTab(tab)} />;
      case 'register':
        return <PatientRegistration onSuccess={() => setActiveTab('reports')} />;
      case 'patients':
        return <PatientsList onNavigate={(tab) => setActiveTab(tab)} />;
      case 'samples':
        return <SampleCollection />;
      case 'result-entry':
        return <TestResultEntry onSuccess={() => setActiveTab('reports')} />;
      case 'reports':
        return <ReportsList />;
      case 'billing':
        return <BillingInvoicing />;
      case 'doctors':
        return <DoctorManagement />;
      case 'tests':
        return <TestCatalog />;
      case 'inventory':
        return <InventoryManagement />;
      case 'packages':
        return <HealthPackages />;
      case 'appointments':
        return <Appointments />;
      case 'lab-tenants':
        return <LabTenantsManagement />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'audit':
        return <AuditLogs />;
      case 'settings':
        return <Settings />;
      case 'backup':
        return <BackupRestore />;
      default:
        return <Dashboard userRole={currentUser.role} onNavigate={tab => setActiveTab(tab)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col font-sans transition-colors">
      {/* Top Header Bar */}
      <Header
        currentUser={currentUser}
        currentBranch={currentBranch}
        onBranchChange={branch => setCurrentBranch(branch)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        settings={labSettings}
        onNavigate={tab => setActiveTab(tab)}
        onLogout={async () => {
          await authService.logout();
          setIsAuthenticated(false);
        }}
      />

      {/* Main Container with Sidebar + Content */}
      <div className="flex-1 flex items-start">
        <Sidebar
          activeTab={activeTab}
          onTabChange={tab => setActiveTab(tab)}
          userRole={currentUser.role}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full min-w-0">
          {renderActivePage()}
        </main>
      </div>
    </div>
  );
}

export default App;
