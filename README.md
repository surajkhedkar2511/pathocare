# pathocare
# 🔬 Morya Pathology Lab Software (मोरया पॅथॉलॉजी लॅब)

Complete, production-ready Pathology Laboratory Information System designed for **Morya Pathology Lab (मोरया पॅथॉलॉजी लॅब)** with exact reference pathology report layout, 1-page A4 print layout, instant WhatsApp report dispatch, PDF downloads, and complete SQL database schema.

---

## ⚡ Features

- **Exact Morya Pathology Report Matching**:
  - Top header banner with authentic microscope emblem logo, Reg No `C19002/255/1B-19`, contact numbers, and red Marathi location badge (`तेंतरवणी, ता. शिरुर (का.), जि. बीड`).
  - Patient metadata grid block (Patient ID, Reg Date, Ref Doctor).
  - 3-Part Differential Cell Counter Curves Histogram (WBC, RBC, PLT graphs).
  - Auto-flagging for abnormal values (`LOW`, `HIGH`, `CRITICAL`) with yellow highlights.
  - **Ajinath Khedkar** technician signature block.
- **Strict 1-Page A4 Print & PDF**:
  - Clean `@media print` rules enforcing single A4 sheet printing without multi-page splits.
  - Instant browser printing and 1-click high-res PDF export (`html2canvas` + `jspdf`).
- **Direct WhatsApp Dispatch**:
  - 1-click WhatsApp web integration sharing report summary and verification links with patients.
- **Interactive Top Notification Panel**:
  - Bell icon with unread badge counter, click-outside close, top `X` close button, and lab alerts.
- **Complete SQL Database Schema**:
  - Located in [`database/morya_lims_schema.sql`](./database/morya_lims_schema.sql).
  - Includes 13 normalized tables (`patients`, `referring_doctors`, `pathology_tests`, `test_parameters`, `samples`, `test_reports`, `invoices`, `inventory_items`, `audit_logs`, etc.) pre-seeded with Morya Lab demo data.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+) & npm

### Installation
```bash
# Clone the repository
git clone https://github.com/surajkhedkar2511/path_lab.git

# Navigate into the project folder
cd path_lab

# Install dependencies
npm install

# Start local dev server
npm run dev
```

App will run at `http://localhost:3000`.

---

## 🗄️ Database Setup
Import [`database/morya_lims_schema.sql`](./database/morya_lims_schema.sql) into MySQL or MariaDB:
```bash
mysql -u root -p < database/morya_lims_schema.sql
```
