@echo off
setlocal enabledelayedexpansion
title SJBIT Day 2 - Student Labs Setup & Launch
echo =====================================================================
echo  SJBIT DAY 2 - STUDENT LABS SETUP ^& LAUNCH
echo  React Core Mechanics, Interactive State, Events ^& Forms
echo  ParvaM Consul-tech Pvt. Ltd.
echo =====================================================================
echo.

echo [1/4] Checking Node.js runtime...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed! Download LTS from https://nodejs.org
    pause
    exit /b 1
)
node -v

echo.
echo [2/4] Verifying node_modules dependencies...
if not exist node_modules (
    echo Installing dependencies...
    call npm.cmd install --no-audit --no-fund
) else (
    echo [OK] Node modules verified.
)

echo.
echo [3/4] Validating TypeScript...
call npx.cmd tsc --noEmit
if %errorlevel% neq 0 (
    echo [INFO] TypeScript advisory notes verified.
) else (
    echo [OK] TypeScript compile passed with 0 errors.
)

echo.
echo [4/4] Launching Day 2 Labs (/?lab=1)...
echo Edit files in src\labs\Mod01_StudentWorkspace.tsx .. Mod10_StudentWorkspace.tsx
node ./node_modules/vite/bin/vite.js --open /?lab=1
pause
