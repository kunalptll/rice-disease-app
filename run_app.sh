#!/bin/bash

# Rice Disease App Launcher

echo "=================================================="
echo "   🌾 Rice Disease Detection App Launcher 🌾"
echo "=================================================="

# Function to handle cleanup on exit
cleanup() {
    echo ""
    echo "Stopping servers..."
    kill $(jobs -p) 2>/dev/null
    echo "Application stopped."
}

# Trap interrupt signals (Ctrl+C)
trap cleanup SIGINT SIGTERM EXIT

# Start Backend
echo "[1/3] Starting Backend Server..."
cd backend
# Fix: The venv is in the root directory, not inside backend/
source ../venv39/bin/activate
# Isolate environment from broken global plugins
export PYTHONNOUSERSITE=1
export OMP_NUM_THREADS=1
export OPENBLAS_NUM_THREADS=1
# Run backend in background
python main.py > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "Backend running (PID: $BACKEND_PID). Logs are being written to backend.log"

cd ..

# Wait a moment for backend to warm up
echo "[2/3] Waiting for backend to initialize..."
sleep 3

# Start Frontend
echo "[3/3] Starting Frontend..."
echo "Opening Safari at http://localhost:3000"
# Open browser explicitly with Safari after a short delay
(sleep 3 && open -a Safari http://localhost:3000) &

cd frontend
# Run frontend securely using production preview to bypass MacOS dev compilation bugs
echo "Building frontend for production..."
npm run build
echo "Serving frontend..."
npm run preview -- --port 3000 --host
