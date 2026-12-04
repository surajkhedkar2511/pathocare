-- ============================================================================
-- MORYA PATHOLOGY LABORATORY MANAGEMENT SYSTEM (LIMS) DATABASE SCHEMA
-- Fully Normalized Production SQL Schema for Pathology Labs
-- Compatible with MySQL 8.0+ / MariaDB / PostgreSQL
-- ============================================================================

CREATE DATABASE IF NOT EXISTS `morya_lims_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `morya_lims_db`;

-- 1. LAB SETTINGS TABLE
CREATE TABLE IF NOT EXISTS `lab_settings` (
  `id` VARCHAR(50) PRIMARY KEY,
  `lab_name_marathi` VARCHAR(255) NOT NULL DEFAULT 'मोरया पॅथॉलॉजी लॅब',
  `lab_name_english` VARCHAR(255) NOT NULL DEFAULT 'MORYA PATHOLOGY LAB',
  `reg_no` VARCHAR(100) NOT NULL DEFAULT 'C19002/255/1B-19',
  `phone1` VARCHAR(50) NOT NULL DEFAULT '9325494497',
  `phone2` VARCHAR(50) NOT NULL DEFAULT '9307655970',
  `address_marathi` VARCHAR(255) NOT NULL DEFAULT 'तेंतरवणी, ता. शिरुर (का.), जि. बीड',
  `address_english` VARCHAR(255) NOT NULL DEFAULT 'Tintarwani, Tal. Shirur (Ka.), Dist. Beed',
  `logo_url` TEXT,
  `lab_technician_title` VARCHAR(100) DEFAULT 'LAB TECHNICIAN',
  `pathologist_title` VARCHAR(100) DEFAULT 'DR. S. M. DESHMUKH (M.D. PATH)',
  `default_gst_rate` DECIMAL(5,2) DEFAULT 0.00,
  `invoice_prefix` VARCHAR(20) DEFAULT 'INV-2026-',
  `patient_id_prefix` VARCHAR(20) DEFAULT 'PAT-2026-',
  `currency_symbol` VARCHAR(10) DEFAULT '₹',
  `show_marathi_header` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. BRANCHES TABLE
CREATE TABLE IF NOT EXISTS `branches` (
  `id` VARCHAR(50) PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `code` VARCHAR(20) NOT NULL UNIQUE,
  `address` TEXT NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `is_main` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. USERS & STAFF TABLE
CREATE TABLE IF NOT EXISTS `users` (
  `id` VARCHAR(50) PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('admin', 'receptionist', 'technician', 'doctor', 'accountant') NOT NULL,
  `branch_id` VARCHAR(50) NOT NULL,
  `phone` VARCHAR(50),
  `signature_url` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`branch_id`) REFERENCES `branches`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. REFERRING DOCTORS TABLE
CREATE TABLE IF NOT EXISTS `referring_doctors` (
  `id` VARCHAR(50) PRIMARY KEY,
  `name` VARCHAR(150) NOT NULL,
  `degree` VARCHAR(100),
  `specialization` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `email` VARCHAR(150),
  `clinic_name` VARCHAR(200) NOT NULL,
  `address` TEXT,
  `commission_rate` DECIMAL(5,2) DEFAULT 10.00,
  `signature_url` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. PATIENTS TABLE
CREATE TABLE IF NOT EXISTS `patients` (
  `id` VARCHAR(50) PRIMARY KEY,
  `patient_id` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(150) NOT NULL,
  `age` INT NOT NULL,
  `gender` ENUM('Male', 'Female', 'Other') NOT NULL,
  `dob` DATE,
  `phone` VARCHAR(50) NOT NULL,
  `email` VARCHAR(150),
  `address` TEXT,
  `blood_group` VARCHAR(10),
  `referred_by_doctor_id` VARCHAR(50),
  `medical_history` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `created_by` VARCHAR(150),
  FOREIGN KEY (`referred_by_doctor_id`) REFERENCES `referring_doctors`(`id`) ON DELETE SET NULL,
  INDEX `idx_patient_id` (`patient_id`),
  INDEX `idx_patient_name` (`name`),
  INDEX `idx_patient_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. PATHOLOGY TESTS MASTER TABLE
CREATE TABLE IF NOT EXISTS `pathology_tests` (
  `id` VARCHAR(50) PRIMARY KEY,
  `code` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(200) NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `price` DECIMAL(10,2) NOT NULL,
  `tat_hours` INT DEFAULT 4,
  `is_package` TINYINT(1) DEFAULT 0,
  `description` TEXT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 7. TEST PARAMETERS MASTER TABLE
CREATE TABLE IF NOT EXISTS `test_parameters` (
  `id` VARCHAR(50) PRIMARY KEY,
  `test_id` VARCHAR(50) NOT NULL,
  `name` VARCHAR(200) NOT NULL,
  `unit` VARCHAR(50),
  `male_min` DECIMAL(10,3),
  `male_max` DECIMAL(10,3),
  `female_min` DECIMAL(10,3),
  `female_max` DECIMAL(10,3),
  `reference_range_text` VARCHAR(255) NOT NULL,
  `method` VARCHAR(150),
  `is_header` TINYINT(1) DEFAULT 0,
  `param_order` INT NOT NULL DEFAULT 1,
  FOREIGN KEY (`test_id`) REFERENCES `pathology_tests`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 8. SAMPLE COLLECTION QUEUE TABLE
CREATE TABLE IF NOT EXISTS `samples` (
  `id` VARCHAR(50) PRIMARY KEY,
  `sample_id` VARCHAR(50) NOT NULL UNIQUE,
  `patient_id` VARCHAR(50) NOT NULL,
  `vial_type` VARCHAR(100) NOT NULL,
  `status` ENUM('requested', 'collected', 'testing', 'report_generated', 'verified', 'dispatched') NOT NULL DEFAULT 'requested',
  `collected_at` TIMESTAMP NULL,
  `collected_by` VARCHAR(150),
  `notes` TEXT,
  `branch_id` VARCHAR(50) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`patient_id`) REFERENCES `patients`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`branch_id`) REFERENCES `branches`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 9. TEST REPORTS TABLE
CREATE TABLE IF NOT EXISTS `test_reports` (
  `id` VARCHAR(50) PRIMARY KEY,
  `report_no` VARCHAR(50) NOT NULL UNIQUE,
  `patient_id` VARCHAR(50) NOT NULL,
  `referred_doctor_id` VARCHAR(50),
  `sample_id` VARCHAR(50) NOT NULL,
  `sample_collected_at` VARCHAR(100),
  `report_date` DATE NOT NULL,
  `status` ENUM('draft', 'completed', 'verified', 'delivered') NOT NULL DEFAULT 'draft',
  `clinical_remarks` TEXT,
  `lab_technician_name` VARCHAR(150) NOT NULL,
  `pathologist_name` VARCHAR(150) NOT NULL,
  `verified_at` TIMESTAMP NULL,
  `branch_id` VARCHAR(50) NOT NULL,
  `qr_validation_code` VARCHAR(255),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`patient_id`) REFERENCES `patients`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`sample_id`) REFERENCES `samples`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 10. TEST REPORT PARAMETER RESULTS TABLE
CREATE TABLE IF NOT EXISTS `report_parameter_results` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `report_id` VARCHAR(50) NOT NULL,
  `test_id` VARCHAR(50) NOT NULL,
  `parameter_id` VARCHAR(50) NOT NULL,
  `parameter_name` VARCHAR(200) NOT NULL,
  `result_value` VARCHAR(100),
  `numeric_value` DECIMAL(10,3),
  `unit` VARCHAR(50),
  `reference_range_text` VARCHAR(255),
  `flag` ENUM('NORMAL', 'LOW', 'HIGH', 'CRITICAL') DEFAULT 'NORMAL',
  `is_header` TINYINT(1) DEFAULT 0,
  FOREIGN KEY (`report_id`) REFERENCES `test_reports`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`test_id`) REFERENCES `pathology_tests`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 11. INVOICES & BILLING TABLE
CREATE TABLE IF NOT EXISTS `invoices` (
  `id` VARCHAR(50) PRIMARY KEY,
  `invoice_no` VARCHAR(50) NOT NULL UNIQUE,
  `patient_id` VARCHAR(50) NOT NULL,
  `patient_name` VARCHAR(150) NOT NULL,
  `patient_phone` VARCHAR(50) NOT NULL,
  `referred_doctor_name` VARCHAR(150),
  `subtotal` DECIMAL(10,2) NOT NULL,
  `discount_amount` DECIMAL(10,2) DEFAULT 0.00,
  `discount_percentage` DECIMAL(5,2) DEFAULT 0.00,
  `gst_rate` DECIMAL(5,2) DEFAULT 0.00,
  `gst_amount` DECIMAL(10,2) DEFAULT 0.00,
  `total_amount` DECIMAL(10,2) NOT NULL,
  `paid_amount` DECIMAL(10,2) NOT NULL,
  `due_amount` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `payment_status` ENUM('paid', 'partial', 'unpaid') NOT NULL DEFAULT 'paid',
  `payment_mode` ENUM('cash', 'upi', 'card', 'netbanking') NOT NULL DEFAULT 'upi',
  `transaction_ref` VARCHAR(100),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `created_by` VARCHAR(150),
  `branch_id` VARCHAR(50) NOT NULL,
  FOREIGN KEY (`patient_id`) REFERENCES `patients`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 12. INVENTORY ITEMS TABLE
CREATE TABLE IF NOT EXISTS `inventory_items` (
  `id` VARCHAR(50) PRIMARY KEY,
  `item_code` VARCHAR(50) NOT NULL UNIQUE,
  `name` VARCHAR(200) NOT NULL,
  `category` ENUM('Reagent', 'Test Kit', 'Blood Tubes', 'Consumables', 'Chemicals') NOT NULL,
  `batch_no` VARCHAR(100) NOT NULL,
  `quantity` INT NOT NULL DEFAULT 0,
  `unit` VARCHAR(50) NOT NULL,
  `min_quantity` INT NOT NULL DEFAULT 10,
  `expiry_date` DATE NOT NULL,
  `unit_price` DECIMAL(10,2) NOT NULL,
  `vendor` VARCHAR(150),
  `location` VARCHAR(100),
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 13. AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` VARCHAR(50) PRIMARY KEY,
  `user_id` VARCHAR(50) NOT NULL,
  `user_name` VARCHAR(150) NOT NULL,
  `user_role` VARCHAR(50) NOT NULL,
  `action` VARCHAR(100) NOT NULL,
  `module` VARCHAR(100) NOT NULL,
  `details` TEXT NOT NULL,
  `ip_address` VARCHAR(50) DEFAULT '127.0.0.1',
  `timestamp` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================================
-- SEED DATA INSERTS (MORYA PATHOLOGY LAB DEFAULT DATA)
-- ============================================================================

INSERT INTO `lab_settings` (`id`, `lab_name_marathi`, `lab_name_english`, `reg_no`, `phone1`, `phone2`, `address_marathi`, `address_english`) 
VALUES ('set-1', 'मोरया पॅथॉलॉजी लॅब', 'MORYA PATHOLOGY LAB', 'C19002/255/1B-19', '9325494497', '9307655970', 'तेंतरवणी, ता. शिरुर (का.), जि. बीड', 'Tintarwani, Tal. Shirur (Ka.), Dist. Beed');

INSERT INTO `branches` (`id`, `name`, `code`, `address`, `phone`, `is_main`) 
VALUES ('br-1', 'Morya Main - Tintarwani', 'TNT', 'Tintarwani, Tal. Shirur (Ka.), Dist. Beed', '9325494497', 1);

INSERT INTO `users` (`id`, `name`, `username`, `email`, `password_hash`, `role`, `branch_id`, `phone`) VALUES 
('usr-admin', 'Ajinath Khedkar', 'ajinath', 'admin@moryalab.com', '$2b$10$UzhxW7lZpW0I6liko6DM5uZi.jVBA5rzOBbAX4S3QGS90ghg495YC', 'admin', 'br-1', '9325494497'),
('usr-recep', 'Rajesh Patil', 'rajesh', 'reception@moryalab.com', '$2b$10$8ZvVJaZ5WvWUInlVZ2.K/utz8KKkXv7Pv0tm2DnpqjB7ZFf/El8Tu', 'receptionist', 'br-1', '9822001122'),
('usr-tech', 'Amit Kadam', 'amit', 'tech@moryalab.com', '$2b$10$uRwQ0V/oYrftBu9QM6KGK.ZJgxWz7tpmrOFmO44BJWESIMjAawtGG', 'technician', 'br-1', '9850112233'),
('usr-doc', 'Dr. Govind Khedkar Sir', 'doctor', 'doctor@moryalab.com', '$2b$10$9F3l3Wh0poS5/kPKCIqKhu.054GTqMwXwwFcWlqa72uwdKeQUwVii', 'doctor', 'br-1', '9422003344');

INSERT INTO `referring_doctors` (`id`, `name`, `degree`, `specialization`, `phone`, `email`, `clinic_name`, `commission_rate`) VALUES 
('doc-1', 'Dr. Govind Khedkar Sir', 'M.D. Physician', 'General Medicine', '9422003344', 'dr.khedkar@gmail.com', 'Khedkar Hospital & Clinic', 10.00),
('doc-2', 'Dr. Aniket Joshi', 'BAMS', 'General Practitioner', '9823445566', 'dr.aniket@gmail.com', 'Joshi Clinic', 12.00);

INSERT INTO `patients` (`id`, `patient_id`, `name`, `age`, `gender`, `phone`, `email`, `address`, `blood_group`, `referred_by_doctor_id`, `created_by`) VALUES 
('pat-1', '20260001', 'Shital Satle', 28, 'Female', '9325494497', 'shital.satle@gmail.com', 'Tintarwani, Shirur, Beed', 'O +ve', 'doc-1', 'Rajesh Patil');

INSERT INTO `pathology_tests` (`id`, `code`, `name`, `category`, `price`, `tat_hours`) VALUES 
('test-cbc', 'CBC', 'Complete Blood Count (CBC)', 'HAEMATOLOGY', 350.00, 4);

INSERT INTO `test_parameters` (`id`, `test_id`, `name`, `unit`, `female_min`, `female_max`, `reference_range_text`, `is_header`, `param_order`) VALUES 
('p-hb-hdr', 'test-cbc', 'HEMOGLOBIN', '', NULL, NULL, '', 1, 1),
('p-hb', 'test-cbc', 'HEMOGLOBIN', 'G/dl', 12.000, 18.000, '12-18', 0, 2),
('p-rbc-hdr', 'test-cbc', 'RED CELL ABSOLUTE VALUES', '', NULL, NULL, '', 1, 3),
('p-rbc', 'test-cbc', 'Total RBC', 'mil/cmm', 4.500, 6.500, '4.5-6.5', 0, 4),
('p-hct', 'test-cbc', 'HCT', '%', 40.000, 54.000, '40-54', 0, 5),
('p-mcv', 'test-cbc', 'Mean Corpuscular Volume (MCV)', 'cu micron', 76.000, 100.000, '76-100', 0, 6),
('p-mch', 'test-cbc', 'Mean Corpuscular Hemoglobin (MCH)', 'picograms', 32.000, 36.000, '32-36', 0, 7),
('p-mchc', 'test-cbc', 'Mean Corp.Hemo.Conc(MCHC)', 'g/dl', 32.000, 36.000, '32-36', 0, 8),
('p-rdwcv', 'test-cbc', 'Red Cell Distribution Width (RDW-CV)', '%', 11.600, 14.000, '11.6-14.0', 0, 9),
('p-rdwsd', 'test-cbc', 'Red Cell Distribution Width-SD (RDW-SD)', 'fL', 39.000, 46.000, '39-46', 0, 10),
('p-diff-hdr', 'test-cbc', 'DIFFERENTIAL COUNT', '', NULL, NULL, '', 1, 11),
('p-wbc', 'test-cbc', 'TOTAL WBC COUNT', '/cmm', 4000.000, 11000.000, '4000-11000', 0, 12),
('p-neu', 'test-cbc', 'Neutrophils Percentage', '%', 40.000, 70.000, '40-70', 0, 13),
('p-lym', 'test-cbc', 'Lymphocytes Percentage', '%', 20.000, 45.000, '20-45', 0, 14),
('p-eos', 'test-cbc', 'Eosinophil Percentage', '%', 0.000, 6.000, '0-6', 0, 15),
('p-mono', 'test-cbc', 'Monocytes Percentage', '%', 0.000, 8.000, '0-8', 0, 16),
('p-plt-hdr', 'test-cbc', 'PERIPHERAL SMEAR EXAMINATION', '', NULL, NULL, '', 1, 17),
('p-plt', 'test-cbc', 'Platelet Count', '/cmm', 150000.000, 450000.000, '150000-450000', 0, 18),
('p-mpv', 'test-cbc', 'Mean Platelet Volume (MPV)', 'fL', 6.500, 12.000, '6.5-12', 0, 19),
('p-pdw', 'test-cbc', 'Platelet Distribution Width (PDW)', 'fL', 9.600, 15.200, '9.6-15.2', 0, 20),
('p-pct', 'test-cbc', 'Plateletcrit (PCT)', '%', 0.190, 0.390, '190-390', 0, 21);

INSERT INTO `samples` (`id`, `sample_id`, `patient_id`, `vial_type`, `status`, `collected_by`, `branch_id`) 
VALUES ('smp-1', 'SMP-2026-0001', 'pat-1', 'EDTA Purple', 'verified', 'Amit Kadam', 'br-1');

INSERT INTO `test_reports` (`id`, `report_no`, `patient_id`, `sample_id`, `sample_collected_at`, `report_date`, `status`, `clinical_remarks`, `lab_technician_name`, `pathologist_name`, `branch_id`) 
VALUES ('rpt-1', 'RPT-2026-0001', 'pat-1', 'smp-1', '21/07/2026 17:18', '2026-07-21', 'verified', 'Microcytic hypochromic red cell picture noted. Suggestive of Iron Deficiency Anemia.', 'Amit Kadam', 'Dr. S. M. Deshmukh', 'br-1');

INSERT INTO `report_parameter_results` (`report_id`, `test_id`, `parameter_id`, `parameter_name`, `result_value`, `numeric_value`, `unit`, `reference_range_text`, `flag`, `is_header`) VALUES 
('rpt-1', 'test-cbc', 'p-hb-hdr', 'HEMOGLOBIN', '', NULL, '', '', 'NORMAL', 1),
('rpt-1', 'test-cbc', 'p-hb', 'HEMOGLOBIN', '9.3', 9.300, 'G/dl', '12-18', 'LOW', 0),
('rpt-1', 'test-cbc', 'p-rbc-hdr', 'RED CELL ABSOLUTE VALUES', '', NULL, '', '', 'NORMAL', 1),
('rpt-1', 'test-cbc', 'p-rbc', 'Total RBC', '4.77', 4.770, 'mil/cmm', '4.5-6.5', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-hct', 'HCT', '34.3', 34.300, '%', '40-54', 'LOW', 0),
('rpt-1', 'test-cbc', 'p-mcv', 'Mean Corpuscular Volume (MCV)', '72.1', 72.100, 'cu micron', '76-100', 'LOW', 0),
('rpt-1', 'test-cbc', 'p-mch', 'Mean Corpuscular Hemoglobin (MCH)', '19.4', 19.400, 'picograms', '32-36', 'LOW', 0),
('rpt-1', 'test-cbc', 'p-mchc', 'Mean Corp.Hemo.Conc(MCHC)', '27.1', 27.100, 'g/dl', '32-36', 'LOW', 0),
('rpt-1', 'test-cbc', 'p-rdwcv', 'Red Cell Distribution Width (RDW-CV)', '17.0', 17.000, '%', '11.6-14.0', 'HIGH', 0),
('rpt-1', 'test-cbc', 'p-rdwsd', 'Red Cell Distribution Width-SD (RDW-SD)', '45.3', 45.300, 'fL', '39-46', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-diff-hdr', 'DIFFERENTIAL COUNT', '', NULL, '', '', 'NORMAL', 1),
('rpt-1', 'test-cbc', 'p-wbc', 'TOTAL WBC COUNT', '4900', 4900.000, '/cmm', '4000-11000', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-neu', 'Neutrophils Percentage', '57', 57.000, '%', '40-70', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-lym', 'Lymphocytes Percentage', '36', 36.000, '%', '20-45', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-eos', 'Eosinophil Percentage', '01', 1.000, '%', '0-6', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-mono', 'Monocytes Percentage', '06', 6.000, '%', '0-8', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-plt-hdr', 'PERIPHERAL SMEAR EXAMINATION', '', NULL, '', '', 'NORMAL', 1),
('rpt-1', 'test-cbc', 'p-plt', 'Platelet Count', '251000', 251000.000, '/cmm', '150000-450000', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-mpv', 'Mean Platelet Volume (MPV)', '10.8', 10.800, 'fL', '6.5-12', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-pdw', 'Platelet Distribution Width (PDW)', '14.9', 14.900, 'fL', '9.6-15.2', 'NORMAL', 0),
('rpt-1', 'test-cbc', 'p-pct', 'Plateletcrit (PCT)', '0.271', 0.271, '%', '190-390', 'NORMAL', 0);

INSERT INTO `invoices` (`id`, `invoice_no`, `patient_id`, `patient_name`, `patient_phone`, `referred_doctor_name`, `subtotal`, `total_amount`, `paid_amount`, `due_amount`, `payment_status`, `payment_mode`, `created_by`, `branch_id`) 
VALUES ('inv-1', 'INV-2026-0001', 'pat-1', 'Shital Satle', '9325494497', 'Dr. Govind Khedkar Sir', 350.00, 350.00, 350.00, 0.00, 'paid', 'upi', 'Rajesh Patil', 'br-1');
