$ErrorActionPreference = "Stop"

Write-Host "=============================================" -ForegroundColor Cyan
Write-Host " BFP Attendance System - Setup Script" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

$ROOT_DIR = Get-Location

# ---------------------------------------------------------
# Check for pnpm and Node.js
# ---------------------------------------------------------
Write-Host "Checking for Node.js and package managers..." -ForegroundColor Yellow
if (-not (Get-Command "npm" -ErrorAction SilentlyContinue)) {
    Write-Host "npm is not installed. Please install Node.js first to continue." -ForegroundColor Red
    exit 1
}

$PKG_MANAGER = "pnpm"
if (-not (Get-Command "pnpm" -ErrorAction SilentlyContinue)) {
    Write-Host "pnpm is not installed. Attempting to auto-install pnpm globally..." -ForegroundColor Yellow
    try {
        npm install -g pnpm
        Write-Host "Successfully installed pnpm!" -ForegroundColor Green
    } catch {
        Write-Host "Failed to install pnpm globally. Falling back to npm..." -ForegroundColor DarkYellow
        $PKG_MANAGER = "npm"
    }
} else {
    Write-Host "pnpm is installed." -ForegroundColor Green
}
Write-Host ""

# ---------------------------------------------------------
# 1. Setup API
# ---------------------------------------------------------
Write-Host "[1/3] Setting up API (NestJS)..." -ForegroundColor Yellow
Set-Location "$ROOT_DIR\api"

Write-Host "  Installing dependencies using $PKG_MANAGER..."
& $PKG_MANAGER install

$ApiEnvFile = "$ROOT_DIR\api\.env"
if (-not (Test-Path $ApiEnvFile)) {
    Write-Host "  Creating api/.env..."
    $ApiEnvContent = @"
NODE_ENV=development
PORT=3001
ALLOWED_ORIGINS=http://localhost:3000
DB_PATH=./data/attendance.db
JWT_SECRET=dev-jwt-secret
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=7d
FACE_SERVICE_URL=http://127.0.0.1:5002
FRONTEND_URL=http://localhost:3000
SWAGGER_ENABLED=true
"@
    Set-Content -Path $ApiEnvFile -Value $ApiEnvContent
} else {
    Write-Host "  api/.env already exists, skipping creation..."
}

Write-Host "  Running API database seeders (admin credentials, kiosks, mock data)..." -ForegroundColor Yellow
& $PKG_MANAGER run seed
& $PKG_MANAGER run seed:mock

# ---------------------------------------------------------
# 2. Setup APP
# ---------------------------------------------------------
Write-Host "`n[2/3] Setting up App (Next.js)..." -ForegroundColor Yellow
Set-Location "$ROOT_DIR\app"

Write-Host "  Installing dependencies using $PKG_MANAGER..."
& $PKG_MANAGER install

$AppEnvFile = "$ROOT_DIR\app\.env.local"
if (-not (Test-Path $AppEnvFile)) {
    Write-Host "  Creating app/.env.local..."
    $AppEnvContent = @"
API_ORIGIN=http://localhost:3001
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_API_BASE_URL=
NEXT_PUBLIC_ASSET_BASE_URL=
"@
    Set-Content -Path $AppEnvFile -Value $AppEnvContent
} else {
    Write-Host "  app/.env.local already exists, skipping creation..."
}

# ---------------------------------------------------------
# 3. Setup FACE-SERVICE
# ---------------------------------------------------------
Write-Host "`n[3/3] Setting up Face Service (Python FastAPI)..." -ForegroundColor Yellow
Set-Location "$ROOT_DIR\face-service"

if (-not (Test-Path ".venv")) {
    Write-Host "  Creating virtual environment (.venv)..."
    python -m venv .venv
} else {
    Write-Host "  Virtual environment already exists, skipping creation..."
}

Write-Host "  Installing Python dependencies..."
# Use the python executable from the venv directly to install packages
& ".\.venv\Scripts\python.exe" -m pip install --upgrade pip
& ".\.venv\Scripts\python.exe" -m pip install -r requirements.txt

$FaceEnvFile = "$ROOT_DIR\face-service\.env"
if (-not (Test-Path $FaceEnvFile)) {
    Write-Host "  Creating face-service/.env..."
    # Convert backslashes to forward slashes for Python SQLite
    $DbPath = "$ROOT_DIR\api\data\attendance.db" -replace "\\", "/"
    
    $FaceEnvContent = @"
DB_PATH=$DbPath
HOST=0.0.0.0
PORT=5002
INSIGHTFACE_MODEL_NAME=buffalo_l
MIN_FACE_DET_SCORE=0.5
ANTISPOOF_ENABLED=true
ANTISPOOF_MODEL_PATH=models/minifasnet_v2.onnx
ANTISPOOF_MODEL_URL=
ANTISPOOF_THRESHOLD=0.5
ANTISPOOF_REAL_CLASS_INDEX=1
"@
    Set-Content -Path $FaceEnvFile -Value $FaceEnvContent
} else {
    Write-Host "  face-service/.env already exists, skipping creation..."
}

# Return to root
Set-Location $ROOT_DIR

Write-Host "`n=============================================" -ForegroundColor Green
Write-Host " Setup Complete! " -ForegroundColor Green
Write-Host "=============================================" -ForegroundColor Green
Write-Host "`nTo run the services, open 3 separate terminals and run:"
Write-Host "1. API:          cd api && $PKG_MANAGER run start:dev" -ForegroundColor Cyan
Write-Host "2. App:          cd app && $PKG_MANAGER run dev" -ForegroundColor Cyan
Write-Host "3. Face Service: cd face-service && .\.venv\Scripts\Activate.ps1 && python main.py" -ForegroundColor Cyan
Write-Host ""
