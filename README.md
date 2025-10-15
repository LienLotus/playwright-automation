# 🧪 Playwright - OrangeHRM Automation Framework

This project is an **End-to-End Test Automation Framework** built using **Playwright + TypeScript**.  
It demonstrates a modular and scalable testing setup for the [OrangeHRM Demo Site](https://opensource-demo.orangehrmlive.com).

---

## 🚀 Framework Overview

This framework automates key UI, API, and performance test cases for **Login** and **Search** features.  
It’s designed to support cross-browser execution, CI/CD integration, and reusable test data.

---

## 🗂️ Project Structure

```
PLAYWRIGHT-QACHALLENGE/
│
├── .github/                     # GitHub Actions workflows for CI/CD
├── data/
│   └── test-data.json           # User credentials and test data
│
├── playwright-report/           # Playwright HTML report output
├── results/                     # Exported results or screenshots
│
├── src/
│   ├── pages/                   # Page Object Models (POM) for UI pages
│   │   ├── LoginPage.ts
│   │   └── SearchPage.ts
│   │
│   └── utils/
│       └── testData.ts          # Utility for reading JSON test data
│
├── test-results/                # Playwright trace and artifact files
│
├── tests/
│   ├── api/
│   │   └── login.api.spec.ts    # API test example for login
│   │
│   ├── performance/
│   │   └── login.performance.spec.ts  # Simple performance validation
│   │
│   ├── login.spec.ts            # UI test for Login + Forgot Password
│   └── search.spec.ts           # UI test for Sidebar Menu Search
│
├── package.json
├── playwright.config.ts         # Playwright configuration (browser setup, reporters, etc.)
├── tsconfig.json                # TypeScript configuration
└── README.md
```

---

## 🧩 Framework Features

✅ **Cross-browser support** — Chrome, Firefox, and WebKit  
✅ **TypeScript + Playwright** — Modern and type-safe automation stack  
✅ **Modular Page Object Model (POM)** — For reusability and scalability  
✅ **Test data from external JSON** — Credentials and inputs separated from logic  
✅ **Comprehensive reporting** — Playwright HTML report  
✅ **CI/CD ready** — Configurable via GitHub Actions, Jenkins, or GitLab  
✅ **Supports UI, API, regression, and performance test types**

---

## ⚙️ Prerequisites

Before running the project, ensure you have:

- Node.js (v18 or later)
- npm or yarn
- Git

Install all dependencies:

```bash
npm install
```

Install browsers:

```bash
npx playwright install
```

---

## 📄 Test Data Configuration

Test data is stored in `/data/test-data.json`.  
Each test retrieves user credentials dynamically:

```json
{
  "users": [
    {
      "name": "admin",
      "username": "Admin",
      "password": "admin123"
    },
    {
      "name": "user1",
      "username": "User1",
      "password": "password1"
    }
  ]
}
```

You can access a user in your tests via:
```ts
import { getUserByName } from '../src/utils/testData';
const admin = getUserByName('admin');
```

---

## 🧠 How to Run Demo Tests

### 1️⃣ Run Login Tests
Runs UI tests for Login and Forgot Password flows:
```bash
npx playwright test tests/login.spec.ts --project=chrome --headed --reporter=html
```

or headless mode:
```bash
npx playwright test tests/login.spec.ts
```

---

### 2️⃣ Run Search Tests
Runs UI tests for Sidebar Menu Search:
```bash
npx playwright test tests/search.spec.ts --project=chrome --headed --reporter=html
```

---

### 3️⃣ Run All Tests
Execute the entire suite (UI, API, Performance):
```bash
npx playwright test tests
```

---

### 4️⃣ Generate and View Reports
View the Playwright HTML report:
```bash
npx playwright show-report
```

---

## 🧰 CI/CD Integration

The framework includes `.github/workflows` templates for GitHub Actions.  
You can easily adapt the configuration for **Jenkins** or **GitLab CI** by:
- Installing Node.js and Playwright in your pipeline
- Running `npm ci && npx playwright test`
- Publishing HTML reports as build artifacts

---

## 📊 Reporting and Logs

- **Playwright Report:** `/playwright-report`
- **Trace Viewer (optional):** `/test-results` — view via  
  ```bash
  npx playwright show-trace test-results/trace.zip
  ```

---

## 🧩 Extending the Framework

You can easily add:
- New Page Objects under `/src/pages`
- New test types (API, Performance, Regression)
- Configurations in `playwright.config.ts` for browsers, timeouts, retries, etc.
