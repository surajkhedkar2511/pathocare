import {
  User,
  Branch,
  Patient,
  ReferringDoctor,
  PathologyTest,
  Sample,
  TestReport,
  Invoice,
  InventoryItem,
  HealthPackage,
  Appointment,
  AuditLog,
  LabSettings,
  LabTenant
} from '../types';

import {
  initialLabSettings,
  initialTenants,
  initialBranches,
  initialUsers,
  initialDoctors,
  initialTests,
  initialPatients,
  initialSamples,
  initialReports,
  initialInvoices,
  initialInventory,
  initialHealthPackages,
  initialAppointments,
  initialAuditLogs
} from './seedData';

const STORAGE_KEYS = {
  SETTINGS: 'morya_lims_settings',
  BRANCHES: 'morya_lims_branches',
  USERS: 'morya_lims_users',
  DOCTORS: 'morya_lims_doctors',
  TESTS: 'morya_lims_tests',
  PATIENTS: 'morya_lims_patients',
  SAMPLES: 'morya_lims_samples',
  REPORTS: 'morya_lims_reports',
  INVOICES: 'morya_lims_invoices',
  INVENTORY: 'morya_lims_inventory',
  PACKAGES: 'morya_lims_packages',
  APPOINTMENTS: 'morya_lims_appointments',
  AUDIT: 'morya_lims_audit_logs',
  CURRENT_USER: 'morya_lims_current_user',
  CURRENT_BRANCH: 'morya_lims_current_branch',
  TENANTS: 'morya_lims_tenants',
  CURRENT_TENANT: 'morya_lims_current_tenant',
  AUTH_SESSION: 'pathocare_auth_session'
};

function getItem<T>(key: string, defaultValue: T): T {
  try {
    const data = localStorage.getItem(key);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error(`Error reading ${key} from storage`, e);
  }
  return defaultValue;
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error(`Error writing ${key} to storage`, e);
  }
}

export const db = {
  // Initialize default data if not present
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.TENANTS)) {
      setItem(STORAGE_KEYS.TENANTS, initialTenants);
    }
    if (!localStorage.getItem(STORAGE_KEYS.CURRENT_TENANT)) {
      setItem(STORAGE_KEYS.CURRENT_TENANT, initialTenants[0]);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SETTINGS)) {
      setItem(STORAGE_KEYS.SETTINGS, initialLabSettings);
    }
    if (!localStorage.getItem(STORAGE_KEYS.BRANCHES)) {
      setItem(STORAGE_KEYS.BRANCHES, initialBranches);
    }
    setItem(STORAGE_KEYS.USERS, initialUsers);
    if (!localStorage.getItem(STORAGE_KEYS.DOCTORS)) {
      setItem(STORAGE_KEYS.DOCTORS, initialDoctors);
    }
    if (!localStorage.getItem(STORAGE_KEYS.TESTS)) {
      setItem(STORAGE_KEYS.TESTS, initialTests);
    }
    if (!localStorage.getItem(STORAGE_KEYS.PATIENTS)) {
      setItem(STORAGE_KEYS.PATIENTS, initialPatients);
    }
    if (!localStorage.getItem(STORAGE_KEYS.SAMPLES)) {
      setItem(STORAGE_KEYS.SAMPLES, initialSamples);
    }
    if (!localStorage.getItem(STORAGE_KEYS.REPORTS)) {
      setItem(STORAGE_KEYS.REPORTS, initialReports);
    }
    if (!localStorage.getItem(STORAGE_KEYS.INVOICES)) {
      setItem(STORAGE_KEYS.INVOICES, initialInvoices);
    }
    if (!localStorage.getItem(STORAGE_KEYS.INVENTORY)) {
      setItem(STORAGE_KEYS.INVENTORY, initialInventory);
    }
    if (!localStorage.getItem(STORAGE_KEYS.PACKAGES)) {
      setItem(STORAGE_KEYS.PACKAGES, initialHealthPackages);
    }
    if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
      setItem(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
    }
    if (!localStorage.getItem(STORAGE_KEYS.AUDIT)) {
      setItem(STORAGE_KEYS.AUDIT, initialAuditLogs);
    }
    setItem(STORAGE_KEYS.CURRENT_USER, initialUsers[0]);
    if (!localStorage.getItem(STORAGE_KEYS.CURRENT_BRANCH)) {
      setItem(STORAGE_KEYS.CURRENT_BRANCH, initialBranches[0]);
    }
  },

  // Multi-Tenant Lab Platform
  getTenants(): LabTenant[] {
    return getItem(STORAGE_KEYS.TENANTS, initialTenants);
  },
  getCurrentTenant(): LabTenant {
    return getItem(STORAGE_KEYS.CURRENT_TENANT, initialTenants[0]);
  },
  setCurrentTenant(tenant: LabTenant): void {
    setItem(STORAGE_KEYS.CURRENT_TENANT, tenant);
    // Automatically switch settings to active tenant
    this.saveSettings(tenant.settings);
  },
  addTenant(newTenant: Omit<LabTenant, 'id' | 'tenantCode' | 'createdAt'>): LabTenant {
    const tenants = this.getTenants();
    const count = tenants.length + 1;
    const tenant: LabTenant = {
      ...newTenant,
      id: `tenant-${Date.now()}`,
      tenantCode: `LAB-${String(count).padStart(2, '0')}`,
      createdAt: new Date().toISOString().split('T')[0]
    };
    tenants.unshift(tenant);
    setItem(STORAGE_KEYS.TENANTS, tenants);
    this.setCurrentTenant(tenant);
    return tenant;
  },

  // Lab Settings
  getSettings(): LabSettings {
    const settings = getItem(STORAGE_KEYS.SETTINGS, initialLabSettings);
    if (!settings.labNameMarathi || settings.labNameMarathi === 'PathoCare') {
      settings.labNameMarathi = 'मोरया पॅथॉलॉजी लॅब';
    }
    if (!settings.labNameEnglish || settings.labNameEnglish === 'PATHOCARE DIAGNOSTIC LAB') {
      settings.labNameEnglish = 'MORYA PATHOLOGY LAB';
    }
    if (!settings.addressMarathi || settings.addressMarathi.includes('तेंतरवणी')) {
      settings.addressMarathi = 'तिंतरवणी, ता. शिरुर (का.), जि. बीड';
    }
    if (settings.addressEnglish && settings.addressEnglish.includes('Tinterwani')) {
      settings.addressEnglish = settings.addressEnglish.replace(/Tinterwani/g, 'Tintarwani');
    }
    setItem(STORAGE_KEYS.SETTINGS, settings);
    return settings;
  },
  saveSettings(settings: LabSettings): void {
    setItem(STORAGE_KEYS.SETTINGS, settings);
  },

  // Branches
  getBranches(): Branch[] {
    const branches = getItem(STORAGE_KEYS.BRANCHES, initialBranches);
    let updated = false;
    branches.forEach(b => {
      if (b.name.includes('Tinterwani')) {
        b.name = b.name.replace(/Tinterwani/g, 'Tintarwani');
        updated = true;
      }
      if (b.address.includes('Tinterwani')) {
        b.address = b.address.replace(/Tinterwani/g, 'Tintarwani');
        updated = true;
      }
    });
    if (updated) {
      setItem(STORAGE_KEYS.BRANCHES, branches);
    }
    return branches;
  },
  saveBranches(branches: Branch[]): void {
    setItem(STORAGE_KEYS.BRANCHES, branches);
  },

  // Users
  getUsers(): User[] {
    return getItem(STORAGE_KEYS.USERS, initialUsers);
  },
  getCurrentUser(): User {
    return getItem(STORAGE_KEYS.CURRENT_USER, initialUsers[0]);
  },
  setCurrentUser(user: User): void {
    setItem(STORAGE_KEYS.CURRENT_USER, user);
  },

  // Authentication & Session
  isAuthenticated(): boolean {
    return localStorage.getItem(STORAGE_KEYS.AUTH_SESSION) === 'true' ||
           sessionStorage.getItem(STORAGE_KEYS.AUTH_SESSION) === 'true';
  },

  login(identifier: string, password: string): User | null {
    if (!identifier || !password) return null;
    const cleanId = identifier.trim().toLowerCase();
    const cleanPass = password.trim();
    const users = this.getUsers();

    const user = users.find(u => {
      const matchEmail = u.email && u.email.toLowerCase() === cleanId;
      const matchUsername = u.username && u.username.toLowerCase() === cleanId;
      const matchPhone = u.phone && u.phone.trim() === cleanId;
      const matchName = cleanId.length > 2 && u.name.toLowerCase().includes(cleanId);
      return matchEmail || matchUsername || matchPhone || matchName;
    });

    if (!user) return null;

    // Verify password
    const expectedPassword = user.password || (user.role === 'admin' ? 'ajinath123' : `${user.role}123`);
    if (cleanPass === expectedPassword) {
      return user;
    }
    return null;
  },

  setAuthSession(user: User, remember: boolean = true): void {
    this.setCurrentUser(user);
    if (remember) {
      localStorage.setItem(STORAGE_KEYS.AUTH_SESSION, 'true');
    } else {
      sessionStorage.setItem(STORAGE_KEYS.AUTH_SESSION, 'true');
    }
  },

  logout(): void {
    localStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
    sessionStorage.removeItem(STORAGE_KEYS.AUTH_SESSION);
  },

  // Doctors
  getDoctors(): ReferringDoctor[] {
    return getItem(STORAGE_KEYS.DOCTORS, initialDoctors);
  },
  saveDoctor(doc: ReferringDoctor): void {
    const docs = this.getDoctors();
    const idx = docs.findIndex(d => d.id === doc.id);
    if (idx >= 0) {
      docs[idx] = doc;
    } else {
      docs.unshift(doc);
    }
    setItem(STORAGE_KEYS.DOCTORS, docs);
  },

  // Tests
  getTests(): PathologyTest[] {
    return getItem(STORAGE_KEYS.TESTS, initialTests);
  },
  saveTest(test: PathologyTest): void {
    const tests = this.getTests();
    const idx = tests.findIndex(t => t.id === test.id);
    if (idx >= 0) {
      tests[idx] = test;
    } else {
      tests.unshift(test);
    }
    setItem(STORAGE_KEYS.TESTS, tests);
  },

  // Patients
  getPatients(): Patient[] {
    const patients = getItem(STORAGE_KEYS.PATIENTS, initialPatients);
    let updated = false;
    patients.forEach(p => {
      if (p.address && p.address.includes('Tinterwani')) {
        p.address = p.address.replace(/Tinterwani/g, 'Tintarwani');
        updated = true;
      }
    });
    if (updated) {
      setItem(STORAGE_KEYS.PATIENTS, patients);
    }
    return patients;
  },
  savePatient(patient: Patient): void {
    const patients = this.getPatients();
    const idx = patients.findIndex(p => p.id === patient.id);
    if (idx >= 0) {
      patients[idx] = patient;
    } else {
      patients.unshift(patient);
    }
    setItem(STORAGE_KEYS.PATIENTS, patients);
  },

  // Samples
  getSamples(): Sample[] {
    return getItem(STORAGE_KEYS.SAMPLES, initialSamples);
  },
  saveSample(sample: Sample): void {
    const samples = this.getSamples();
    const idx = samples.findIndex(s => s.id === sample.id);
    if (idx >= 0) {
      samples[idx] = sample;
    } else {
      samples.unshift(sample);
    }
    setItem(STORAGE_KEYS.SAMPLES, samples);
  },

  // Reports
  getReports(): TestReport[] {
    const reports = getItem(STORAGE_KEYS.REPORTS, initialReports);
    let updated = false;
    reports.forEach(r => {
      if (r.patientAddress && r.patientAddress.includes('Tinterwani')) {
        r.patientAddress = r.patientAddress.replace(/Tinterwani/g, 'Tintarwani');
        updated = true;
      }
    });
    if (updated) {
      setItem(STORAGE_KEYS.REPORTS, reports);
    }
    return reports;
  },
  saveReport(report: TestReport): void {
    const reports = this.getReports();
    const idx = reports.findIndex(r => r.id === report.id);
    if (idx >= 0) {
      reports[idx] = report;
    } else {
      reports.unshift(report);
    }
    setItem(STORAGE_KEYS.REPORTS, reports);
  },

  // Invoices
  getInvoices(): Invoice[] {
    return getItem(STORAGE_KEYS.INVOICES, initialInvoices);
  },
  saveInvoice(invoice: Invoice): void {
    const invoices = this.getInvoices();
    const idx = invoices.findIndex(i => i.id === invoice.id);
    if (idx >= 0) {
      invoices[idx] = invoice;
    } else {
      invoices.unshift(invoice);
    }
    setItem(STORAGE_KEYS.INVOICES, invoices);
  },

  // Inventory
  getInventory(): InventoryItem[] {
    return getItem(STORAGE_KEYS.INVENTORY, initialInventory);
  },
  saveInventoryItem(item: InventoryItem): void {
    const inv = this.getInventory();
    const idx = inv.findIndex(i => i.id === item.id);
    if (idx >= 0) {
      inv[idx] = item;
    } else {
      inv.unshift(item);
    }
    setItem(STORAGE_KEYS.INVENTORY, inv);
  },

  // Health Packages
  getPackages(): HealthPackage[] {
    return getItem(STORAGE_KEYS.PACKAGES, initialHealthPackages);
  },
  savePackage(pkg: HealthPackage): void {
    const packages = this.getPackages();
    const idx = packages.findIndex(p => p.id === pkg.id);
    if (idx >= 0) {
      packages[idx] = pkg;
    } else {
      packages.unshift(pkg);
    }
    setItem(STORAGE_KEYS.PACKAGES, packages);
  },

  // Appointments
  getAppointments(): Appointment[] {
    return getItem(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
  },
  saveAppointment(apt: Appointment): void {
    const appointments = this.getAppointments();
    const idx = appointments.findIndex(a => a.id === apt.id);
    if (idx >= 0) {
      appointments[idx] = apt;
    } else {
      appointments.unshift(apt);
    }
    setItem(STORAGE_KEYS.APPOINTMENTS, appointments);
  },

  // Audit Logs
  getAuditLogs(): AuditLog[] {
    return getItem(STORAGE_KEYS.AUDIT, initialAuditLogs);
  },
  addAuditLog(action: string, module: string, details: string): void {
    const user = this.getCurrentUser();
    const logs = this.getAuditLogs();
    const newLog: AuditLog = {
      id: 'log-' + Date.now(),
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      action,
      module,
      details,
      timestamp: new Date().toISOString(),
      ipAddress: '127.0.0.1'
    };
    logs.unshift(newLog);
    setItem(STORAGE_KEYS.AUDIT, logs);
  },

  // Export / Import
  exportFullBackup(): string {
    const backupData = {
      settings: this.getSettings(),
      branches: this.getBranches(),
      users: this.getUsers(),
      doctors: this.getDoctors(),
      tests: this.getTests(),
      patients: this.getPatients(),
      samples: this.getSamples(),
      reports: this.getReports(),
      invoices: this.getInvoices(),
      inventory: this.getInventory(),
      packages: this.getPackages(),
      appointments: this.getAppointments(),
      audit: this.getAuditLogs(),
      exportDate: new Date().toISOString()
    };
    return JSON.stringify(backupData, null, 2);
  },

  restoreBackup(jsonString: string): boolean {
    try {
      const data = JSON.parse(jsonString);
      if (data.settings) setItem(STORAGE_KEYS.SETTINGS, data.settings);
      if (data.branches) setItem(STORAGE_KEYS.BRANCHES, data.branches);
      if (data.users) setItem(STORAGE_KEYS.USERS, data.users);
      if (data.doctors) setItem(STORAGE_KEYS.DOCTORS, data.doctors);
      if (data.tests) setItem(STORAGE_KEYS.TESTS, data.tests);
      if (data.patients) setItem(STORAGE_KEYS.PATIENTS, data.patients);
      if (data.samples) setItem(STORAGE_KEYS.SAMPLES, data.samples);
      if (data.reports) setItem(STORAGE_KEYS.REPORTS, data.reports);
      if (data.invoices) setItem(STORAGE_KEYS.INVOICES, data.invoices);
      if (data.inventory) setItem(STORAGE_KEYS.INVENTORY, data.inventory);
      if (data.packages) setItem(STORAGE_KEYS.PACKAGES, data.packages);
      if (data.appointments) setItem(STORAGE_KEYS.APPOINTMENTS, data.appointments);
      if (data.audit) setItem(STORAGE_KEYS.AUDIT, data.audit);
      return true;
    } catch (e) {
      console.error('Failed to restore backup', e);
      return false;
    }
  },

  resetToDefaultSeed(): void {
    localStorage.clear();
    this.init();
  }
};

// Initialize DB on import
db.init();
