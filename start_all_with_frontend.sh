#!/bin/bash

echo "============================================================"
echo "Starting Agentic RAG - Complete Stack"
echo "============================================================"
echo ""

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "Shutting down all servers..."
    kill $(jobs -p) 2>/dev/null
    exit
}

trap cleanup SIGINT SIGTERM

# Start LitServe API
echo "📡 Starting LitServe API (port 8000)..."
python server.py &
LITSERVE_PID=$!
sleep 3

# Start Flask Web Server
echo "🌐 Starting Flask Web Server (port 5000)..."
python app.py &
FLASK_PID=$!
sleep 2

# Start React Frontend
echo "⚛️  Starting React Frontend (port 3000)..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

npm run dev &
FRONTEND_PID=$!

cd ..

echo ""
echo "============================================================"
echo "✅ All servers are running!"
echo "============================================================"
echo ""
echo "Access the application at:"
echo "  - React Frontend:  http://localhost:3000 (NEW)"
echo "  - Flask Web UI:    http://localhost:5000 (OLD)"
echo "  - LitServe API:    http://localhost:8000"
echo ""
echo "Press Ctrl+C to stop all servers"
echo ""

# Wait for all background processes
wait

