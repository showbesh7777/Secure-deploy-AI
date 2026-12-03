# SECUREDEPLOY AI — One-Click Pre-Deployment Security & Misconfiguration Scanner

A full-stack cybersecurity platform that scans authorized GitHub repositories, infrastructure manifests, and target URLs across **7 security modules** before deployment.

## Architecture & Folder Structure

```text
securedeploy-ai/
  frontend/                 # React 19 + Vite + Tailwind CSS + Recharts (16 pages)
    src/
      assets/               # Custom SVG Shield + Check Logo
      chatbot/              # Floating SecureBot AI Widget
      components/           # AppLayout, SeverityBadge
      dashboard/            # Recharts SecurityScoreChart
      hooks/                # AuthContext (useAuth)
      pages/                # All 16 website pages
      services/             # API client with CSRF & JWT handling
  backend/                  # Node.js + Express.js REST API
    config/                 # Env & Supabase clients
    controllers/            # Auth, GitHub, Projects, Teams, Scans, Chat, Support
    integrations/           # GitHub API/OAuth & SecureBot Gemini/OpenAI services
    middleware/             # JWT RBAC, Rate Limiting, CSRF, Error Handling
    routes/                 # Express route bindings
    scanners/               # Isolated Worker, Scoring Engine, 7 Static & CLI Adapters
    services/               # AES-256-GCM Crypto, RFC 6238 30s TOTP, DataStore, Audit, Email
    tests/                  # Automated unit tests for crypto, TOTP, and 7-module scanner
  database/
    schema.sql              # All 15 tables + indexes + Row-Level Security (RLS)
    migrations/             # Views & Supabase Storage bucket policies
  security-tools/
    install-tools.ps1       # Windows installer for Gitleaks, Trivy, OSV-Scanner, Semgrep, Checkov
    sample-vulnerable-app/  # Safe local test target covering all 7 modules
  docs/
    TESTING_MODULES.md      # How to test each security module
  .env.example
```

---

## 1. Prerequisites & Installation Commands

This project requires **Node.js (v20 LTS+)** and **Git** (plus **Python 3.10+** if installing Semgrep/Checkov).

If Node.js or Git are not yet installed on Windows, run in PowerShell:

```powershell
winget install OpenJS.NodeJS.LTS
winget install Git.Git
```

Restart your terminal / VS Code after installing Node.js, then install project dependencies:

```powershell
# Backend dependencies
cd securedeploy-ai\backend
npm install

# Frontend dependencies
cd ..\frontend
npm install
```

### Optional: Install External Security CLI Tools

```powershell
cd ..\security-tools
.\install-tools.ps1
```

> **Note on Honest Tool Reporting:** If Gitleaks, Semgrep, Trivy, OSV-Scanner, or Checkov are not installed, SECUREDEPLOY AI still executes its built-in 7-module static & OSV API engine, and explicitly reports missing CLI tools as `NOT INSTALLED` / `Could Not Be Completed` in the report instead of faking a pass.

---

## 2. Database Setup (Supabase PostgreSQL + Auth + Storage)

1. Create a free project at [https://supabase.com](https://supabase.com).
2. Open **SQL Editor** in Supabase and run:
   - `database/schema.sql`
   - `database/migrations/001_initial_schema.sql`
   - `database/migrations/002_storage_buckets.sql`
3. Copy your `Project URL`, `anon` key, and `service_role` key from **Project Settings → API**.

---

## 3. Environment Variables

Copy `.env.example` into `backend/.env` and `frontend/.env`:

```powershell
Copy-Item .env.example backend\.env
```

Generate cryptographic keys for `backend/.env`:

```powershell
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Real Mode vs Demo Mode

- **Real Mode (`APP_MODE=real`)**: Connects to Supabase PostgreSQL + Supabase Storage and executes real scans on authorized GitHub repositories / URLs.
- **Demo Mode (`APP_MODE=demo`)**: Stores records in a local temporary JSON store (`backend/data/demo-store.json`) and displays a visible **DEMO MODE** badge in the top navbar so you can preview every page before configuring Supabase.

For `frontend/.env`:

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
```

---

## 4. How to Run in Visual Studio Code

1. Open the `securedeploy-ai` folder in **VS Code**.
2. Open two integrated terminals (`Ctrl + ~`):
   - **Terminal 1 (Backend):**
     ```powershell
     cd backend
     npm run dev
     ```
   - **Terminal 2 (Frontend):**
     ```powershell
     cd frontend
     npm run dev
     ```
3. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 5. How to Connect GitHub (OAuth or Scoped PAT)

1. On GitHub, go to **Settings → Developer settings → OAuth Apps → New OAuth App**.
   - **Homepage URL:** `http://localhost:5173`
   - **Authorization callback URL:** `http://localhost:5000/api/github/callback`
2. Put `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in `backend/.env`.
3. Alternatively, on the **GitHub** page inside the app, paste a scoped GitHub Personal Access Token (`read:user`, `repo`). Tokens are encrypted using **AES-256-GCM** before storage.

---

## 6. Running Automated Backend Tests

```powershell
cd backend
npm test
```

See [docs/TESTING_MODULES.md](docs/TESTING_MODULES.md) for step-by-step verification instructions for all 7 security modules.
