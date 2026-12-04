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

export const initialLabSettings: LabSettings = {
  labNameMarathi: 'मोरया पॅथॉलॉजी लॅब',
  labNameEnglish: 'MORYA PATHOLOGY LAB',
  regNo: 'C19002/255/1B-19',
  phone1: '9325494497',
  phone2: '9307655970',
  addressMarathi: 'तिंतरवणी, ता. शिरुर (का.), जि. बीड',
  addressEnglish: 'Tintarwani, Tal. Shirur (Ka.), Dist. Beed',
  logoUrl: '',
  labTechnicianTitle: 'LAB TECHNICIAN',
  pathologistTitle: 'DR. S. M. DESHMUKH (M.D. PATH)',
  defaultGstRate: 0,
  invoicePrefix: 'INV-2026-',
  patientIdPrefix: 'PAT-2026-',
  currencySymbol: '₹',
  showMarathiHeader: true
};

export const initialTenants: LabTenant[] = [
  {
    id: 'tenant-morya',
    tenantCode: 'MORYA-01',
    labNameMarathi: 'मोरया पॅथॉलॉजी लॅब',
    labNameEnglish: 'MORYA PATHOLOGY LAB',
    ownerName: 'Dr. S. M. Deshmukh',
    ownerPhone: '9325494497',
    ownerEmail: 'moryapathology@gmail.com',
    regNo: 'C19002/255/1B-19',
    addressMarathi: 'तिंतरवणी, ता. शिरुर (का.), जि. बीड',
    addressEnglish: 'Tintarwani, Tal. Shirur (Ka.), Dist. Beed',
    plan: 'Enterprise Chain',
    status: 'Active',
    createdAt: '2026-01-01',
    settings: initialLabSettings
  },
  {
    id: 'tenant-shree',
    tenantCode: 'SHREE-02',
    labNameMarathi: 'श्री साई पॅथॉलॉजी डायग्नोस्टिक्स',
    labNameEnglish: 'SHREE SAI PATHOLOGY DIAGNOSTICS',
    ownerName: 'Dr. Anand Patil',
    ownerPhone: '9822012345',
    ownerEmail: 'shreesai.lab@gmail.com',
    regNo: 'MH2026/8941',
    addressMarathi: 'शिवाजी चौक, बीड रोड, शिरुर (का.)',
    addressEnglish: 'Shivaji Chowk, Beed Road, Shirur (Ka.)',
    plan: 'Pro Lab',
    status: 'Active',
    createdAt: '2026-02-10',
    settings: {
      ...initialLabSettings,
      labNameMarathi: 'श्री साई पॅथॉलॉजी डायग्नोस्टिक्स',
      labNameEnglish: 'SHREE SAI PATHOLOGY DIAGNOSTICS',
      regNo: 'MH2026/8941',
      phone1: '9822012345',
      addressMarathi: 'शिवाजी चौक, बीड रोड, शिरुर (का.)',
      addressEnglish: 'Shivaji Chowk, Beed Road, Shirur (Ka.)'
    }
  },
  {
    id: 'tenant-apex',
    tenantCode: 'APEX-03',
    labNameMarathi: 'अ‍ॅपेक्स डिजिटल लॅबोरेटरी',
    labNameEnglish: 'APEX DIGITAL LABORATORY',
    ownerName: 'Dr. Ramesh Shinde',
    ownerPhone: '9423098765',
    ownerEmail: 'apex.lab@gmail.com',
    regNo: 'REG/2026/451',
    addressMarathi: 'स्टेशन रोड, जालना',
    addressEnglish: 'Station Road, Jalna',
    plan: 'Free Trial',
    status: 'Active',
    createdAt: '2026-03-01',
    settings: {
      ...initialLabSettings,
      labNameMarathi: 'अ‍ॅपेक्स डिजिटल लॅबोरेटरी',
      labNameEnglish: 'APEX DIGITAL LABORATORY',
      regNo: 'REG/2026/451',
      phone1: '9423098765',
      addressMarathi: 'स्टेशन रोड, जालना',
      addressEnglish: 'Station Road, Jalna'
    }
  }
];

export const initialBranches: Branch[] = [
  {
    id: 'br-1',
    name: 'Morya Main - Tintarwani',
    code: 'TNT',
    address: 'Tintarwani, Tal. Shirur (Ka.), Dist. Beed',
    phone: '9325494497',
    isMain: true
  },
  {
    id: 'br-2',
    name: 'Morya Express - Shirur',
    code: 'SHR',
    address: 'Main Market Road, Shirur (Kasba), Dist. Beed',
    phone: '9307655970',
    isMain: false
  }
];

export const initialUsers: User[] = [
  {
    id: 'usr-admin',
    name: 'Ajinath Khedkar',
    username: 'ajinath',
    email: 'admin@moryalab.com',
    password: 'ajinath123',
    role: 'admin',
    branchId: 'br-1',
    branchName: 'Morya Main - Tintarwani',
    phone: '9325494497'
  },
  {
    id: 'usr-recep',
    name: 'Rajesh Patil',
    username: 'rajesh',
    email: 'reception@moryalab.com',
    password: 'rajesh123',
    role: 'receptionist',
    branchId: 'br-1',
    branchName: 'Morya Main - Tintarwani',
    phone: '9822001122'
  },
  {
    id: 'usr-tech',
    name: 'Amit Kadam',
    username: 'amit',
    email: 'tech@moryalab.com',
    password: 'amit123',
    role: 'technician',
    branchId: 'br-1',
    branchName: 'Morya Main - Tintarwani',
    phone: '9850112233'
  },
  {
    id: 'usr-doc',
    name: 'Dr. Govind Khedkar Sir',
    username: 'doctor',
    email: 'doctor@moryalab.com',
    password: 'doctor123',
    role: 'doctor',
    branchId: 'br-1',
    branchName: 'Morya Main - Tintarwani',
    phone: '9422003344'
  },
  {
    id: 'usr-acct',
    name: 'Ajinath Khedkar',
    username: 'accountant',
    email: 'accounts@moryalab.com',
    password: 'accounts123',
    role: 'accountant',
    branchId: 'br-1',
    branchName: 'Morya Main - Tintarwani',
    phone: '9766114455'
  }
];

export const initialDoctors: ReferringDoctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Govind Khedkar Sir',
    degree: 'M.D. Physician',
    specialization: 'General Medicine',
    phone: '9422003344',
    email: 'dr.khedkar@gmail.com',
    clinicName: 'Khedkar Hospital & Clinic',
    address: 'Shirur (Kasba), Beed',
    commissionRate: 10
  },
  {
    id: 'doc-2',
    name: 'Dr. Aniket Joshi',
    degree: 'BAMS',
    specialization: 'General Practitioner',
    phone: '9823445566',
    email: 'dr.aniket@gmail.com',
    clinicName: 'Joshi Clinic',
    address: 'Tintarwani Market, Beed',
    commissionRate: 12
  },
  {
    id: 'doc-3',
    name: 'Dr. Meena Deshpande',
    degree: 'M.S. (OBGY)',
    specialization: 'Gynaecologist',
    phone: '9423112233',
    email: 'dr.meena@gmail.com',
    clinicName: 'Matruchhaya Women Care',
    address: 'Shirur, Beed',
    commissionRate: 15
  }
];

export const initialTests: PathologyTest[] = [
  {
    id: 'test-cbc',
    code: 'CBC',
    name: 'Complete Blood Count (CBC)',
    category: 'HAEMATOLOGY',
    price: 350,
    tatHours: 4,
    parameters: [
      {
        id: 'p-hb-hdr',
        testId: 'test-cbc',
        name: 'HEMOGLOBIN',
        unit: '',
        referenceRangeText: '',
        isHeader: true,
        order: 1
      },
      {
        id: 'p-hb',
        testId: 'test-cbc',
        name: 'HEMOGLOBIN',
        unit: 'G/dl',
        maleMin: 13.0,
        maleMax: 18.0,
        femaleMin: 12.0,
        femaleMax: 18.0,
        referenceRangeText: '12-18',
        method: 'Automated Cell Counter',
        order: 2
      },
      {
        id: 'p-rbc-hdr',
        testId: 'test-cbc',
        name: 'RED CELL ABSOLUTE VALUES',
        unit: '',
        referenceRangeText: '',
        isHeader: true,
        order: 3
      },
      {
        id: 'p-rbc',
        testId: 'test-cbc',
        name: 'Total RBC',
        unit: 'mil/cmm',
        maleMin: 4.5,
        maleMax: 6.5,
        femaleMin: 4.0,
        femaleMax: 5.5,
        referenceRangeText: '4.5-6.5',
        method: 'Electrical Impedance',
        order: 4
      },
      {
        id: 'p-hct',
        testId: 'test-cbc',
        name: 'HCT',
        unit: '%',
        maleMin: 40.0,
        maleMax: 54.0,
        femaleMin: 37.0,
        femaleMax: 48.0,
        referenceRangeText: '40-54',
        method: 'Calculated',
        order: 5
      },
      {
        id: 'p-mcv',
        testId: 'test-cbc',
        name: 'Mean Corpuscular Volume (MCV)',
        unit: 'cu micron',
        maleMin: 76.0,
        maleMax: 100.0,
        femaleMin: 76.0,
        femaleMax: 100.0,
        referenceRangeText: '76-100',
        method: 'Calculated',
        order: 6
      },
      {
        id: 'p-mch',
        testId: 'test-cbc',
        name: 'Mean Corpuscular Hemoglobin (MCH)',
        unit: 'picograms',
        maleMin: 32.0,
        maleMax: 36.0,
        femaleMin: 32.0,
        femaleMax: 36.0,
        referenceRangeText: '32-36',
        method: 'Calculated',
        order: 7
      },
      {
        id: 'p-mchc',
        testId: 'test-cbc',
        name: 'Mean Corp.Hemo.Conc(MCHC)',
        unit: 'g/dl',
        maleMin: 32.0,
        maleMax: 36.0,
        femaleMin: 32.0,
        femaleMax: 36.0,
        referenceRangeText: '32-36',
        method: 'Calculated',
        order: 8
      },
      {
        id: 'p-rdwcv',
        testId: 'test-cbc',
        name: 'Red Cell Distribution Width (RDW-CV)',
        unit: '%',
        maleMin: 11.6,
        maleMax: 14.0,
        femaleMin: 11.6,
        femaleMax: 14.0,
        referenceRangeText: '11.6-14.0',
        method: 'Calculated',
        order: 9
      },
      {
        id: 'p-rdwsd',
        testId: 'test-cbc',
        name: 'Red Cell Distribution Width-SD (RDW-SD)',
        unit: 'fL',
        maleMin: 39.0,
        maleMax: 46.0,
        femaleMin: 39.0,
        femaleMax: 46.0,
        referenceRangeText: '39-46',
        method: 'Calculated',
        order: 10
      },
      {
        id: 'p-diff-hdr',
        testId: 'test-cbc',
        name: 'DIFFERENTIAL COUNT',
        unit: '',
        referenceRangeText: '',
        isHeader: true,
        order: 11
      },
      {
        id: 'p-wbc',
        testId: 'test-cbc',
        name: 'TOTAL WBC COUNT',
        unit: '/cmm',
        maleMin: 4000,
        maleMax: 11000,
        femaleMin: 4000,
        femaleMax: 11000,
        referenceRangeText: '4000-11000',
        method: 'Impedance Cell Count',
        order: 12
      },
      {
        id: 'p-neu',
        testId: 'test-cbc',
        name: 'Neutrophils Percentage',
        unit: '%',
        maleMin: 40,
        maleMax: 70,
        femaleMin: 40,
        femaleMax: 70,
        referenceRangeText: '40-70',
        order: 13
      },
      {
        id: 'p-lym',
        testId: 'test-cbc',
        name: 'Lymphocytes Percentage',
        unit: '%',
        maleMin: 20,
        maleMax: 45,
        femaleMin: 20,
        femaleMax: 45,
        referenceRangeText: '20-45',
        order: 14
      },
      {
        id: 'p-eos',
        testId: 'test-cbc',
        name: 'Eosinophil Percentage',
        unit: '%',
        maleMin: 0,
        maleMax: 6,
        femaleMin: 0,
        femaleMax: 6,
        referenceRangeText: '0-6',
        order: 15
      },
      {
        id: 'p-mono',
        testId: 'test-cbc',
        name: 'Monocytes Percentage',
        unit: '%',
        maleMin: 0,
        maleMax: 8,
        femaleMin: 0,
        femaleMax: 8,
        referenceRangeText: '0-8',
        order: 16
      },
      {
        id: 'p-plt-hdr',
        testId: 'test-cbc',
        name: 'PERIPHERAL SMEAR EXAMINATION',
        unit: '',
        referenceRangeText: '',
        isHeader: true,
        order: 17
      },
      {
        id: 'p-plt',
        testId: 'test-cbc',
        name: 'Platelet Count',
        unit: '/cmm',
        maleMin: 150000,
        maleMax: 450000,
        femaleMin: 150000,
        femaleMax: 450000,
        referenceRangeText: '150000-450000',
        method: 'Electrical Impedance',
        order: 18
      },
      {
        id: 'p-mpv',
        testId: 'test-cbc',
        name: 'Mean Platelet Volume (MPV)',
        unit: 'fL',
        maleMin: 6.5,
        maleMax: 12.0,
        femaleMin: 6.5,
        femaleMax: 12.0,
        referenceRangeText: '6.5-12',
        order: 19
      },
      {
        id: 'p-pdw',
        testId: 'test-cbc',
        name: 'Platelet Distribution Width (PDW)',
        unit: 'fL',
        maleMin: 9.6,
        maleMax: 15.2,
        femaleMin: 9.6,
        femaleMax: 15.2,
        referenceRangeText: '9.6-15.2',
        order: 20
      },
      {
        id: 'p-pct',
        testId: 'test-cbc',
        name: 'Plateletcrit (PCT)',
        unit: '%',
        maleMin: 0.190,
        maleMax: 0.390,
        femaleMin: 0.190,
        femaleMax: 0.390,
        referenceRangeText: '190-390',
        order: 21
      }
    ]
  },
  {
    id: 'test-lft',
    code: 'LFT',
    name: 'Liver Function Test (LFT)',
    category: 'BIOCHEMISTRY',
    price: 650,
    tatHours: 6,
    parameters: [
      { id: 'p-lft-1', testId: 'test-lft', name: 'Bilirubin Total', unit: 'mg/dL', maleMin: 0.2, maleMax: 1.2, femaleMin: 0.2, femaleMax: 1.2, referenceRangeText: '0.2 - 1.2', order: 1 },
      { id: 'p-lft-2', testId: 'test-lft', name: 'Bilirubin Direct', unit: 'mg/dL', maleMin: 0.0, maleMax: 0.3, femaleMin: 0.0, femaleMax: 0.3, referenceRangeText: '0.0 - 0.3', order: 2 },
      { id: 'p-lft-3', testId: 'test-lft', name: 'SGOT (AST)', unit: 'U/L', maleMin: 10, maleMax: 40, femaleMin: 10, femaleMax: 35, referenceRangeText: '10 - 40', order: 3 },
      { id: 'p-lft-4', testId: 'test-lft', name: 'SGPT (ALT)', unit: 'U/L', maleMin: 10, maleMax: 45, femaleMin: 7, femaleMax: 35, referenceRangeText: '7 - 45', order: 4 },
      { id: 'p-lft-5', testId: 'test-lft', name: 'Alkaline Phosphatase (ALP)', unit: 'U/L', maleMin: 44, maleMax: 147, femaleMin: 44, femaleMax: 147, referenceRangeText: '44 - 147', order: 5 },
      { id: 'p-lft-6', testId: 'test-lft', name: 'Total Protein', unit: 'g/dL', maleMin: 6.4, maleMax: 8.3, femaleMin: 6.4, femaleMax: 8.3, referenceRangeText: '6.4 - 8.3', order: 6 },
      { id: 'p-lft-7', testId: 'test-lft', name: 'Serum Albumin', unit: 'g/dL', maleMin: 3.5, maleMax: 5.2, femaleMin: 3.5, femaleMax: 5.2, referenceRangeText: '3.5 - 5.2', order: 7 }
    ]
  },
  {
    id: 'test-kft',
    code: 'KFT',
    name: 'Kidney Function Test (KFT / RFT)',
    category: 'BIOCHEMISTRY',
    price: 600,
    tatHours: 6,
    parameters: [
      { id: 'p-kft-1', testId: 'test-kft', name: 'Serum Creatinine', unit: 'mg/dL', maleMin: 0.7, maleMax: 1.3, femaleMin: 0.5, femaleMax: 1.1, referenceRangeText: '0.6 - 1.3', order: 1 },
      { id: 'p-kft-2', testId: 'test-kft', name: 'Blood Urea', unit: 'mg/dL', maleMin: 15, maleMax: 45, femaleMin: 15, femaleMax: 45, referenceRangeText: '15 - 45', order: 2 },
      { id: 'p-kft-3', testId: 'test-kft', name: 'Uric Acid', unit: 'mg/dL', maleMin: 3.5, maleMax: 7.2, femaleMin: 2.6, femaleMax: 6.0, referenceRangeText: '2.6 - 7.2', order: 3 },
      { id: 'p-kft-4', testId: 'test-kft', name: 'Serum Sodium (Na+)', unit: 'mEq/L', maleMin: 136, maleMax: 145, femaleMin: 136, femaleMax: 145, referenceRangeText: '136 - 145', order: 4 },
      { id: 'p-kft-5', testId: 'test-kft', name: 'Serum Potassium (K+)', unit: 'mEq/L', maleMin: 3.5, maleMax: 5.1, femaleMin: 3.5, femaleMax: 5.1, referenceRangeText: '3.5 - 5.1', order: 5 }
    ]
  },
  {
    id: 'test-lipid',
    code: 'LIPID',
    name: 'Lipid Profile',
    category: 'BIOCHEMISTRY',
    price: 550,
    tatHours: 6,
    parameters: [
      { id: 'p-lip-1', testId: 'test-lipid', name: 'Total Cholesterol', unit: 'mg/dL', maleMin: 125, maleMax: 200, femaleMin: 125, femaleMax: 200, referenceRangeText: '< 200 Desirable', order: 1 },
      { id: 'p-lip-2', testId: 'test-lipid', name: 'Triglycerides', unit: 'mg/dL', maleMin: 50, maleMax: 150, femaleMin: 50, femaleMax: 150, referenceRangeText: '< 150 Normal', order: 2 },
      { id: 'p-lip-3', testId: 'test-lipid', name: 'HDL Cholesterol (Good)', unit: 'mg/dL', maleMin: 40, maleMax: 60, femaleMin: 50, femaleMax: 70, referenceRangeText: '> 40 (Male), > 50 (Female)', order: 3 },
      { id: 'p-lip-4', testId: 'test-lipid', name: 'LDL Cholesterol (Bad)', unit: 'mg/dL', maleMin: 0, maleMax: 100, femaleMin: 0, femaleMax: 100, referenceRangeText: '< 100 Optimal', order: 4 }
    ]
  },
  {
    id: 'test-hba1c',
    code: 'HBA1C',
    name: 'HbA1c (Glycated Hemoglobin)',
    category: 'BIOCHEMISTRY',
    price: 450,
    tatHours: 4,
    parameters: [
      { id: 'p-hba1c-1', testId: 'test-hba1c', name: 'HbA1c Value', unit: '%', maleMin: 4.0, maleMax: 5.6, femaleMin: 4.0, femaleMax: 5.6, referenceRangeText: '4.0 - 5.6 (Normal), 5.7 - 6.4 (Prediabetes)', order: 1 }
    ]
  }
];

export const initialPatients: Patient[] = [
  {
    id: 'pat-1',
    patientId: '20260001',
    name: 'Shital Satle',
    age: 28,
    gender: 'Female',
    phone: '9325494497',
    email: 'shital.satle@gmail.com',
    address: 'Tintarwani, Shirur, Beed',
    bloodGroup: 'O +ve',
    referredByDoctorId: 'doc-1',
    referredByDoctorName: 'Dr.Govind Khedkar Sir',
    createdAt: '2026-07-21T17:18:00.000Z',
    createdBy: 'Rajesh Patil'
  },
  {
    id: 'pat-2',
    patientId: '20260002',
    name: 'Ramesh B. Pawar',
    age: 45,
    gender: 'Male',
    phone: '9970112233',
    address: 'Shirur Kasba, Beed',
    bloodGroup: 'B +ve',
    referredByDoctorId: 'doc-2',
    referredByDoctorName: 'Dr. Aniket Joshi',
    createdAt: '2026-08-01T10:30:00.000Z',
    createdBy: 'Rajesh Patil'
  },
  {
    id: 'pat-3',
    patientId: '20260003',
    name: 'Sunita A. Kulkarni',
    age: 52,
    gender: 'Female',
    phone: '9422334455',
    address: 'Tintarwani, Beed',
    bloodGroup: 'A +ve',
    referredByDoctorId: 'doc-3',
    referredByDoctorName: 'Dr. Meena Deshpande',
    createdAt: '2026-08-03T11:45:00.000Z',
    createdBy: 'Rajesh Patil'
  }
];

export const initialSamples: Sample[] = [
  {
    id: 'smp-1',
    sampleId: 'SMP-2026-0001',
    patientId: 'pat-1',
    patientName: 'Shital Satle',
    patientAge: 28,
    patientGender: 'Female',
    patientPhone: '9325494497',
    testIds: ['test-cbc'],
    testNames: ['Complete Blood Count (CBC)'],
    vialType: 'EDTA Purple',
    status: 'verified',
    collectedAt: '2026-07-21T17:18:00.000Z',
    collectedBy: 'Amit Kadam',
    branchId: 'br-1'
  },
  {
    id: 'smp-2',
    sampleId: 'SMP-2026-0002',
    patientId: 'pat-2',
    patientName: 'Ramesh B. Pawar',
    patientAge: 45,
    patientGender: 'Male',
    patientPhone: '9970112233',
    testIds: ['test-lft', 'test-kft'],
    testNames: ['Liver Function Test (LFT)', 'Kidney Function Test (KFT)'],
    vialType: 'Serum Red SST',
    status: 'testing',
    collectedAt: '2026-08-04T09:15:00.000Z',
    collectedBy: 'Amit Kadam',
    branchId: 'br-1'
  }
];

export const initialReports: TestReport[] = [
  {
    id: 'rpt-1',
    reportNo: 'RPT-2026-0001',
    patientId: 'pat-1',
    patientName: 'Shital Satle',
    patientAge: 28,
    patientGender: 'Female',
    patientAddress: 'Tintarwani, Shirur, Beed',
    patientPhone: '9325494497',
    referredDoctorId: 'doc-1',
    referredDoctorName: 'Dr.Govind Khedkar Sir',
    sampleId: 'SMP-2026-0001',
    sampleCollectedAt: '21/07/2026 17:18',
    reportDate: '21/07/2026',
    status: 'verified',
    testIds: ['test-cbc'],
    results: [
      {
        testId: 'test-cbc',
        testName: 'Complete Blood Count (CBC)',
        category: 'HAEMATOLOGY',
        parameters: [
          { parameterId: 'p-hb-hdr', parameterName: 'HEMOGLOBIN', value: '', unit: '', referenceRangeText: '', flag: 'NORMAL', isHeader: true },
          { parameterId: 'p-hb', parameterName: 'HEMOGLOBIN', value: '9.3', numericValue: 9.3, unit: 'G/dl', referenceRangeText: '12-18', flag: 'LOW' },
          
          { parameterId: 'p-rbc-hdr', parameterName: 'RED CELL ABSOLUTE VALUES', value: '', unit: '', referenceRangeText: '', flag: 'NORMAL', isHeader: true },
          { parameterId: 'p-rbc', parameterName: 'Total RBC', value: '4.77', numericValue: 4.77, unit: 'mil/cmm', referenceRangeText: '4.5-6.5', flag: 'NORMAL' },
          { parameterId: 'p-hct', parameterName: 'HCT', value: '34.3', numericValue: 34.3, unit: '%', referenceRangeText: '40-54', flag: 'LOW' },
          { parameterId: 'p-mcv', parameterName: 'Mean Corpuscular Volume (MCV)', value: '72.1', numericValue: 72.1, unit: 'cu micron', referenceRangeText: '76-100', flag: 'LOW' },
          { parameterId: 'p-mch', parameterName: 'Mean Corpuscular Hemoglobin (MCH)', value: '19.4', numericValue: 19.4, unit: 'picograms', referenceRangeText: '32-36', flag: 'LOW' },
          { parameterId: 'p-mchc', parameterName: 'Mean Corp.Hemo.Conc(MCHC)', value: '27.1', numericValue: 27.1, unit: 'g/dl', referenceRangeText: '32-36', flag: 'LOW' },
          { parameterId: 'p-rdwcv', parameterName: 'Red Cell Distribution Width (RDW-CV)', value: '17.0', numericValue: 17.0, unit: '%', referenceRangeText: '11.6-14.0', flag: 'HIGH' },
          { parameterId: 'p-rdwsd', parameterName: 'Red Cell Distribution Width-SD (RDW-SD)', value: '45.3', numericValue: 45.3, unit: 'fL', referenceRangeText: '39-46', flag: 'NORMAL' },
          
          { parameterId: 'p-diff-hdr', parameterName: 'DIFFERENTIAL COUNT', value: '', unit: '', referenceRangeText: '', flag: 'NORMAL', isHeader: true },
          { parameterId: 'p-wbc', parameterName: 'TOTAL WBC COUNT', value: '4900', numericValue: 4900, unit: '/cmm', referenceRangeText: '4000-11000', flag: 'NORMAL' },
          { parameterId: 'p-neu', parameterName: 'Neutrophils Percentage', value: '57', numericValue: 57, unit: '%', referenceRangeText: '40-70', flag: 'NORMAL' },
          { parameterId: 'p-lym', parameterName: 'Lymphocytes Percentage', value: '36', numericValue: 36, unit: '%', referenceRangeText: '20-45', flag: 'NORMAL' },
          { parameterId: 'p-eos', parameterName: 'Eosinophil Percentage', value: '01', numericValue: 1, unit: '%', referenceRangeText: '0-6', flag: 'NORMAL' },
          { parameterId: 'p-mono', parameterName: 'Monocytes Percentage', value: '06', numericValue: 6, unit: '%', referenceRangeText: '0-8', flag: 'NORMAL' },
          
          { parameterId: 'p-plt-hdr', parameterName: 'PERIPHERAL SMEAR EXAMINATION', value: '', unit: '', referenceRangeText: '', flag: 'NORMAL', isHeader: true },
          { parameterId: 'p-plt', parameterName: 'Platelet Count', value: '251000', numericValue: 251000, unit: '/cmm', referenceRangeText: '150000-450000', flag: 'NORMAL' },
          { parameterId: 'p-mpv', parameterName: 'Mean Platelet Volume (MPV)', value: '10.8', numericValue: 10.8, unit: 'fL', referenceRangeText: '6.5-12', flag: 'NORMAL' },
          { parameterId: 'p-pdw', parameterName: 'Platelet Distribution Width (PDW)', value: '14.9', numericValue: 14.9, unit: 'fL', referenceRangeText: '9.6-15.2', flag: 'NORMAL' },
          { parameterId: 'p-pct', parameterName: 'Plateletcrit (PCT)', value: '0.271', numericValue: 0.271, unit: '%', referenceRangeText: '190-390', flag: 'NORMAL' }
        ]
      }
    ],
    clinicalRemarks: 'Microcytic hypochromic red cell picture noted. Suggestive of Iron Deficiency Anemia. Clinical correlation recommended.',
    labTechnicianName: 'Amit Kadam',
    pathologistName: 'Dr. S. M. Deshmukh',
    verifiedAt: '2026-07-21T18:00:00.000Z',
    branchId: 'br-1',
    qrValidationCode: 'https://moryalab.com/verify/rpt-1',
    wbcHistogramData: [5, 12, 35, 80, 110, 95, 60, 25, 10, 4],
    rbcHistogramData: [2, 10, 45, 120, 190, 140, 75, 20, 5],
    pltHistogramData: [8, 35, 90, 65, 30, 15, 8, 3]
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: 'inv-1',
    invoiceNo: 'INV-2026-0001',
    patientId: 'pat-1',
    patientName: 'Shital Satle',
    patientPhone: '9325494497',
    referredDoctorName: 'Dr.Govind Khedkar Sir',
    items: [
      { testId: 'test-cbc', testName: 'Complete Blood Count (CBC)', price: 350 }
    ],
    subtotal: 350,
    discountAmount: 0,
    discountPercentage: 0,
    gstRate: 0,
    gstAmount: 0,
    totalAmount: 350,
    paidAmount: 350,
    dueAmount: 0,
    paymentStatus: 'paid',
    paymentMode: 'upi',
    transactionRef: 'UPI/984729103948',
    createdAt: '2026-07-21T17:20:00.000Z',
    createdBy: 'Rajesh Patil',
    branchId: 'br-1'
  }
];

export const initialInventory: InventoryItem[] = [
  {
    id: 'inv-item-1',
    itemCode: 'EDTA-K2-01',
    name: 'EDTA Vacuum Tubes (Purple 3ml)',
    category: 'Blood Tubes',
    batchNo: 'B2026-09A',
    quantity: 450,
    unit: 'Tubes',
    minQuantity: 100,
    expiryDate: '2027-06-30',
    unitPrice: 12,
    vendor: 'BD Diagnostics Pvt Ltd',
    location: 'Cabinet A-1'
  },
  {
    id: 'inv-item-2',
    itemCode: 'SERUM-SST-02',
    name: 'Gel & Clot Activator SST Tubes (Red 5ml)',
    category: 'Blood Tubes',
    batchNo: 'B2026-11C',
    quantity: 320,
    unit: 'Tubes',
    minQuantity: 100,
    expiryDate: '2027-05-15',
    unitPrice: 15,
    vendor: 'BD Diagnostics Pvt Ltd',
    location: 'Cabinet A-2'
  },
  {
    id: 'inv-item-3',
    itemCode: 'CBC-DILUENT-5L',
    name: 'Cell Counter Diluent Reagent 20L',
    category: 'Reagent',
    batchNo: 'RG-99482',
    quantity: 4,
    unit: 'Cans',
    minQuantity: 2,
    expiryDate: '2026-12-31',
    unitPrice: 3800,
    vendor: 'Mindray India',
    location: 'Reagent Room R-1'
  },
  {
    id: 'inv-item-4',
    itemCode: 'GLU-STRIP-100',
    name: 'Blood Glucose Test Strips Box of 100',
    category: 'Test Kit',
    batchNo: 'GS-3304',
    quantity: 8,
    unit: 'Boxes',
    minQuantity: 10,
    expiryDate: '2026-08-20', // Expiring soon
    unitPrice: 850,
    vendor: 'Roche Diagnostics',
    location: 'Cabinet B-4'
  }
];

export const initialHealthPackages: HealthPackage[] = [
  {
    id: 'pkg-1',
    code: 'PKG-EXEC',
    name: 'Executive Full Body Health Package',
    description: 'Comprehensive health checkup including Complete Blood Count, Liver Function, Kidney Function, Lipid Profile, and HbA1c.',
    testIds: ['test-cbc', 'test-lft', 'test-kft', 'test-lipid', 'test-hba1c'],
    testNames: ['Complete Blood Count', 'Liver Function Test', 'Kidney Function Test', 'Lipid Profile', 'HbA1c'],
    originalPrice: 2600,
    packagePrice: 1799,
    discountPercentage: 30,
    isPopular: true
  },
  {
    id: 'pkg-2',
    code: 'PKG-DIABETIC',
    name: 'Comprehensive Diabetic Care Profile',
    description: 'Targeted screening for diabetic monitoring including Fasting Glucose, HbA1c, Kidney Function, and Lipid Profile.',
    testIds: ['test-cbc', 'test-kft', 'test-hba1c'],
    testNames: ['Complete Blood Count', 'Kidney Function Test', 'HbA1c'],
    originalPrice: 1400,
    packagePrice: 999,
    discountPercentage: 28,
    isPopular: true
  }
];

export const initialAppointments: Appointment[] = [
  {
    id: 'apt-1',
    patientName: 'Sunita A. Kulkarni',
    phone: '9422334455',
    age: 52,
    gender: 'Female',
    address: 'Flat 302, Sai Residency, Tintarwani',
    date: '2026-08-05',
    timeSlot: '08:30 AM - 09:30 AM',
    type: 'home_collection',
    testNames: ['Executive Full Body Health Package'],
    status: 'confirmed',
    assignedTechnician: 'Amit Kadam',
    notes: 'Fasting required for 10 hours'
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log-1',
    userId: 'usr-tech',
    userName: 'Amit Kadam',
    userRole: 'technician',
    action: 'RESULT_ENTRY',
    module: 'Test Result Entry',
    details: 'Entered CBC test results for patient Shital Satle (20260001)',
    timestamp: '2026-07-21T17:45:00.000Z',
    ipAddress: '192.168.1.104'
  },
  {
    id: 'log-2',
    userId: 'usr-admin',
    userName: 'Dr. S. M. Deshmukh',
    userRole: 'admin',
    action: 'REPORT_VERIFIED',
    module: 'Pathology Report',
    details: 'Verified & approved CBC report RPT-2026-0001 for Shital Satle',
    timestamp: '2026-07-21T18:00:00.000Z',
    ipAddress: '192.168.1.101'
  }
];
