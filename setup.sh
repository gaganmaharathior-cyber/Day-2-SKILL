#!/usr/bin/env bash
set -e
echo "====================================================================="
echo " SJBIT DAY 2 - STUDENT LABS SETUP & LAUNCH (Mac / Linux)"
echo " React Core Mechanics, State, Events, Forms & LocalStorage"
echo "====================================================================="

echo "[1/4] Checking Node.js and npm..."
node -v
npm -v

echo "[2/4] Verifying node_modules..."
if [ ! -d "node_modules" ]; then
    echo "Installing npm dependencies..."
    npm install --no-audit --no-fund
else
    echo "[OK] node_modules already installed."
fi

chmod -R +x node_modules/.bin 2>/dev/null || true

echo "[3/4] Checking TypeScript types..."
npx tsc --noEmit || echo "[INFO] TypeScript check finished."

echo "[4/4] Starting Day 2 Hands-On Labs..."
echo "Opening http://localhost:5173/?lab=1 ..."
node ./node_modules/vite/bin/vite.js --open /?lab=1
