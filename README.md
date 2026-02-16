# DataCheck - Excel Validation & Enrichment Tool

DataCheck is a modern web application designed to streamline **Data Enrichment** and **Data Validation** workflows for Excel files. It ensures your data is accurate, consistent, and enriched with necessary information before processing.

## 🚀 Key Features

### 1. Two Core Workflows
*   **Data Enrichment**: Automatically matches records between two sheets (e.g., matching "Eligibility ID" + "Date Range") to append valuable data like "Qualifying Rebate Per Unit".
*   **Data Validation**: Runs a suite of 40+ predefined rules (duplicates, missing values, format checks) to ensure data quality.

### 2. Smart 5-Step Process
1.  **Select Task**: Choose between Enrichment or Validation.
2.  **Select Rules**: Pick specific rules or auto-select based on task.
3.  **Upload & Inspect**: Upload Excel files; the app auto-detects sheets and headers.
4.  **Preview**: See a dry run of the results and the enriched columns (e.g., "Qualifying Rebate Per Unit").
5.  **Results**: View detailed pass/fail statistics, charts, and download annotated Excel reports.

### 3. Powerful Rule Engine
*   **Date Range Matching**: Precise inclusive date logic (Start Date ≤ Date ≤ End Date) with flexible date parsing (DD/MM/YYYY support).
*   **Logic Library**: Includes rules for text length, pattern matching (Regex), numeric thresholds, duplicates, and more.
*   **Custom Rules**: Add specific checks using plain English descriptions.

## 🛠️ Tech Stack
*   **Framework**: [Next.js 16](https://nextjs.org/) (React)
*   **Styling**: Tailwind CSS with a custom DNV-inspired "teal & deep blue" theme.
*   **Excel Processing**: `xlsx` (SheetJS) for robust file parsing.
*   **State Management**: `zustand` for seamless multi-step wizard state.
*   **Charts**: `recharts` for visual analytics.

## 🏁 Getting Started

### Prerequisites
*   Node.js (v18+)
*   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-repo/datacheck.git
    cd datacheck
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage Guide

### Enrichment Workflow (Example)
1.  **Task**: Select "Data Enrichment".
2.  **Rules**: "Date Range Match" is auto-selected.
3.  **Upload**: Upload your **Source File** (containing `Eligibility ID`, `Date`) and **Target File** (containing `Eligibility ID`, `Start Date`, `End Date`, `Rebate`).
4.  **Preview**: Verify that the "Qualifying Rebate Per Unit" column is populated correctly.
5.  **Results**: Download the enriched file.

## 🎨 Theme & Design
The application features a premium, professional "Dark Mode" aesthetic:
*   **Backgrounds**: Deep slate/navy (#0f172a).
*   **Accents**: Cyan (#06b6d4) and Emerald (#10b981) for success states.
*   **Typography**: Clean, Geist/Inter-based sans-serif fonts.

---
Built for speed and accuracy. Happy Checking! ✅
