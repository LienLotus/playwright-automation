# 🧪 Playwright - OrangeHRM Automation Framework

This project is an **End-to-End Test Automation Framework** built using **Playwright + TypeScript**.  
It demonstrates a modular and scalable testing setup for the [OrangeHRM Demo Site](https://opensource-demo.orangehrmlive.com).

---

## 🚀 Framework Overview

This framework automates key UI, API, and performance test cases for **Login** and **Search** features.  
It’s designed to support cross-browser execution, CI/CD integration, reusable test data, and secure environment variable usage.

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
✅ **Secure configuration** — Environment variables for URL and credentials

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

## 📄 Test Data & Environment Configuration

### 🔹 Test Data File
Stored in `/data/test-data.json` — used for demo and static data:
```json
{
  "users": [
    { "name": "admin", "username": "Admin", "password": "admin123" },
    { "name": "user1", "username": "User1", "password": "password1" }
  ]
}
```

Access in tests:
```ts
import { getUserByName } from '../src/utils/testData';
const admin = getUserByName('admin');
```

### 🔹 Environment Variables
Sensitive data (like credentials) are managed securely via **.env** (local) or **GitHub Secrets** (CI/CD).

#### .env (for local development)
```
BASE_URL=https://opensource-demo.orangehrmlive.com
USERNAME=Admin
PASSWORD=admin123
```

#### GitHub Actions Secrets (for CI/CD)
Go to **Settings → Secrets → Actions** in your repo, then add:
```
BASE_URL: ${{ secrets.BASE_URL }}
USERNAME: ${{ secrets.USERNAME }}
PASSWORD: ${{ secrets.PASSWORD }}
```

These will be injected automatically into your workflow.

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

### 2️⃣ Run Search Tests
Runs UI tests for Sidebar Menu Search:
```bash
npx playwright test tests/search.spec.ts --project=chrome --headed --reporter=html
```

### 3️⃣ Run All Tests
Execute the entire suite (UI, API, Performance):
```bash
npx playwright test tests
```

### 4️⃣ Generate and View Reports
View the Playwright HTML report:
```bash
npx playwright show-report
```

---

## ☁️ GitHub Actions Integration

This project supports automated execution on GitHub Actions.  
The `.github/workflows/playwright.yml` file is configured to:

- Install dependencies
- Run tests
- Generate and upload HTML reports
- Use GitHub Secrets for secure environment configuration

Example environment configuration block in workflow:
```yaml
env:
  BASE_URL: ${{ secrets.BASE_URL }}
  USERNAME: ${{ secrets.USERNAME }}
  PASSWORD: ${{ secrets.PASSWORD }}
```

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
