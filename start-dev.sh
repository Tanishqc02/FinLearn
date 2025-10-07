#!/bin/bash

# FinLearn Development Startup Script
echo "🚀 Starting FinLearn Development Environment..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first."
    echo "   On macOS: brew services start mongodb-community"
    echo "   On Ubuntu: sudo systemctl start mongod"
    echo "   Or run: mongod"
fi

# Set environment variables
export NODE_ENV=development
export PORT=4000
export MONGO_URI=mongodb://localhost:27017/finlearn
export JWT_SECRET=your-super-secret-jwt-key-for-development
export FRONTEND_URL=http://localhost:3000

echo "📁 Setting up environment..."

# Install backend dependencies if needed
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend && npm install && cd ..
fi

# Install frontend dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
fi

echo "🔧 Starting backend server on port 4000..."
cd backend && npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

echo "🌐 Starting frontend server on port 3000..."
# Note: You'll need to set up a simple HTTP server for the frontend
# For now, we'll just serve the files
if command -v python3 &> /dev/null; then
    cd .. && python3 -m http.server 3000 &
    FRONTEND_PID=$!
elif command -v python &> /dev/null; then
    cd .. && python -m SimpleHTTPServer 3000 &
    FRONTEND_PID=$!
else
    echo "⚠️  No Python found. Please serve the Frontend directory manually."
    echo "   You can use: npx serve Frontend -p 3000"
fi

echo ""
echo "✅ FinLearn is starting up!"
echo "🔗 Backend API: http://localhost:4000"
echo "🌐 Frontend: http://localhost:3000"
echo "📊 API Health Check: http://localhost:4000/api/health"
echo ""
echo "Press Ctrl+C to stop all services"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo "🛑 Shutting down services..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup SIGINT SIGTERM

# Wait for background processes
wait
