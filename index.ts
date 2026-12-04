export type UserRole = 'admin' | 'receptionist' | 'technician' | 'doctor' | 'accountant';

export interface User {
  id: string;
  name: string;
  email: string;
  username?: string;
  password?: string;
  role: UserRole;
  avatarUrl?: string;
  branchId: string;
  branchName: string;
  phone?: string;
  signatureUrl?: string;
}

export interface Branch {
  id: string;
  name: string;
  code: string;
  address: string;
  phone: string;
  isMain: boolean;
}

export interface Patient {
  id: string;
  patientId: string; // e.g. PAT-2026-0001
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  dob?: string;
  phone: string;
  email?: string;
  address: string;
  bloodGroup?: string;
  referredByDoctorId?: string;
  referredByDoctorName?: string;
  medicalHistory?: string;
  createdAt: string;
  createdBy: string;
}

export interface ReferringDoctor {
  id: string;
  name: string;
  degree?: string;
  specialization: string;
  phone: string;
  email?: string;
  clinicName: string;
  address?: string;
  commissionRate: number; // percentage e.g. 10%
  signatureUrl?: string;
}

export interface TestParameter {
  id: string;
  testId: string;
  name: string;
  unit: string;
  maleMin?: number;
  maleMax?: number;
  femaleMin?: number;
  femaleMax?: number;
  referenceRangeText: string;
  method?: string;
  isHeader?: boolean;
  order: number;
}

export interface PathologyTest {
  id: string;
  code: string;
  name: string;
  category: string; // e.g. HAEMATOLOGY, BIOCHEMISTRY, SEROLOGY, MICROBIOLOGY
  price: number;
  tatHours: number;
  parameters: TestParameter[];
  isPackage?: boolean;
  description?: string;
}

export type SampleStatus = 'requested' | 'collected' | 'testing' | 'report_generated' | 'verified' | 'dispatched';

export interface Sample {
  id: string;
  sampleId: string; // e.g. SMP-984729
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  patientPhone: string;
  testIds: string[];
  testNames: string[];
  vialType: 'EDTA Purple' | 'Serum Red SST' | 'Fluoride Grey' | 'Sodium Heparin Green' | 'Plain Yellow' | 'Sterile Container';
  status: SampleStatus;
  collectedAt?: string;
  collectedBy?: string;
  notes?: string;
  branchId: string;
}

export interface ParameterResult {
  parameterId: string;
  parameterName: string;
  value: string;
  numericValue?: number;
  unit: string;
  referenceRangeText: string;
  flag: 'NORMAL' | 'LOW' | 'HIGH' | 'CRITICAL';
  isHeader?: boolean;
}

export interface TestReport {
  id: string;
  reportNo: string; // e.g. RPT-2026-0001
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  patientAddress?: string;
  patientPhone?: string;
  referredDoctorId?: string;
  referredDoctorName: string;
  sampleId: string;
  sampleCollectedAt: string;
  reportDate: string;
  status: 'draft' | 'completed' | 'verified' | 'delivered';
  testIds: string[];
  results: {
    testId: string;
    testName: string;
    category: string;
    parameters: ParameterResult[];
  }[];
  clinicalRemarks?: string;
  labTechnicianName: string;
  pathologistName: string;
  verifiedAt?: string;
  branchId: string;
  qrValidationCode: string;
  wbcHistogramData?: number[];
  rbcHistogramData?: number[];
  pltHistogramData?: number[];
}

export interface InvoiceItem {
  testId: string;
  testName: string;
  price: number;
}

export interface Invoice {
  id: string;
  invoiceNo: string; // e.g. INV-2026-0001
  patientId: string;
  patientName: string;
  patientPhone: string;
  referredDoctorName: string;
  items: InvoiceItem[];
  subtotal: number;
  discountAmount: number;
  discountPercentage: number;
  gstRate: number;
  gstAmount: number;
  totalAmount: number;
  paidAmount: number;
  dueAmount: number;
  paymentStatus: 'paid' | 'partial' | 'unpaid';
  paymentMode: 'cash' | 'upi' | 'card' | 'netbanking';
  transactionRef?: string;
  createdAt: string;
  createdBy: string;
  branchId: string;
}

export interface InventoryItem {
  id: string;
  itemCode: string;
  name: string;
  category: 'Reagent' | 'Test Kit' | 'Blood Tubes' | 'Consumables' | 'Chemicals';
  batchNo: string;
  quantity: number;
  unit: string; // e.g. Kits, Tubes, Boxes, L
  minQuantity: number;
  expiryDate: string;
  unitPrice: number;
  vendor: string;
  location: string;
}

export interface HealthPackage {
  id: string;
  code: string;
  name: string;
  description: string;
  testIds: string[];
  testNames: string[];
  originalPrice: number;
  packagePrice: number;
  discountPercentage: number;
  isPopular?: boolean;
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  address: string;
  date: string;
  timeSlot: string;
  type: 'walkin' | 'home_collection';
  testNames: string[];
  notes?: string;
  status: 'pending' | 'confirmed' | 'technician_assigned' | 'completed' | 'cancelled';
  assignedTechnician?: string;
}

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  action: string;
  module: string;
  details: string;
  timestamp: string;
  ipAddress: string;
}

export interface LabSettings {
  labNameMarathi: string;
  labNameEnglish: string;
  regNo: string;
  phone1: string;
  phone2: string;
  addressMarathi: string;
  addressEnglish: string;
  logoUrl?: string;
  labTechnicianTitle: string;
  pathologistTitle: string;
  labTechnicianSignatureUrl?: string;
  pathologistSignatureUrl?: string;
  defaultGstRate: number;
  invoicePrefix: string;
  patientIdPrefix: string;
  currencySymbol: string;
  showMarathiHeader: boolean;
}

export interface LabTenant {
  id: string;
  tenantCode: string;
  labNameMarathi: string;
  labNameEnglish: string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  regNo: string;
  addressMarathi: string;
  addressEnglish: string;
  plan: 'Free Trial' | 'Pro Lab' | 'Enterprise Chain';
  status: 'Active' | 'Pending Approval';
  createdAt: string;
  settings: LabSettings;
}
