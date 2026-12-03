$ErrorActionPreference = "Stop"
$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path

Write-Host "=========================================" -ForegroundColor Cyan
Write-Host "  SECUREDEPLOY AI - Website Launcher" -ForegroundColor Cyan
Write-Host "=========================================" -ForegroundColor Cyan

# 1. Ensure Node.js is installed
$env:Path = "C:\Program Files\nodejs;" + $env:Path
if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
    Write-Host "[1/4] Node.js not found. Installing Node.js LTS via winget..." -ForegroundColor Yellow
    winget install OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
    $env:Path = "C:\Program Files\nodejs;" + [System.Environment]::GetEnvironmentVariable("Path", "Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path", "User")
    if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
        Write-Host "Node.js installed! Please close and re-run START_WEBSITE.bat so Windows refreshes PATH." -ForegroundColor Green
        exit 0
    }
}

# 2. Ensure .env files exist (defaults to APP_MODE=demo until Supabase keys are added)
$BackendEnv = Join-Path $RootDir "backend\.env"
$FrontendEnv = Join-Path $RootDir "frontend\.env"
$EnvExample = Join-Path $RootDir ".env.example"

if (-not (Test-Path $BackendEnv)) {
    Write-Host "[2/4] Creating backend\.env (APP_MODE=demo for instant local preview)..." -ForegroundColor Yellow
    (Get-Content $EnvExample) -replace '^APP_MODE=real', 'APP_MODE=demo' | Set-Content $BackendEnv
}
if (-not (Test-Path $FrontendEnv)) {
    Write-Host "[2/4] Creating frontend\.env..." -ForegroundColor Yellow
    Set-Content -Path $FrontendEnv -Value "VITE_API_BASE_URL=http://localhost:5000/api`nVITE_APP_NAME=SECUREDEPLOY AI"
}

# 3. Install dependencies
if (-not (Test-Path (Join-Path $RootDir "backend\node_modules"))) {
    Write-Host "[3/4] Installing backend npm packages..." -ForegroundColor Yellow
    Push-Location (Join-Path $RootDir "backend")
    npm.cmd install
    Pop-Location
}
if (-not (Test-Path (Join-Path $RootDir "frontend\node_modules"))) {
    Write-Host "[3/4] Installing frontend npm packages..." -ForegroundColor Yellow
    Push-Location (Join-Path $RootDir "frontend")
    npm.cmd install
    Pop-Location
}

# 4. Launch Backend & Frontend in separate PowerShell windows and open browser
Write-Host "[4/4] Starting Backend (:5000) and Frontend (:5173)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "`$env:Path='C:\Program Files\nodejs;' + `$env:Path; cd '$RootDir\backend'; npm.cmd run dev"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "`$env:Path='C:\Program Files\nodejs;' + `$env:Path; cd '$RootDir\frontend'; npm.cmd run dev"

Start-Sleep -Seconds 3
Start-Process "http://localhost:5173"
Write-Host "Website launched at http://localhost:5173" -ForegroundColor Cyan
