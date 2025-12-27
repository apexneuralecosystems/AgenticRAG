#!/bin/bash

echo "============================================================"
echo "Starting Agentic RAG React Frontend"
echo "============================================================"
echo ""

cd frontend

if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

echo "🚀 Starting development server..."
echo "Frontend will be available at: http://localhost:3000"
echo ""
echo "⚠️  Make sure the backend servers are running:"
echo "   - python server.py (port 8000)"
echo "   - python app.py (port 5000)"
echo ""

npm run dev

