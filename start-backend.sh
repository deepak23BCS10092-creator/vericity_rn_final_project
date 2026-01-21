#!/bin/bash

# VeriCity - Quick Start Script for macOS/Linux

echo "=================================="
echo "  VeriCity Quick Start"
echo "=================================="
echo ""

echo "Starting VeriCity Backend..."
echo ""

# Check if MongoDB is running
echo "Checking MongoDB status..."
if pgrep -x "mongod" > /dev/null; then
    echo "✓ MongoDB is running"
else
    echo "⚠ MongoDB is not running. Starting MongoDB..."
    # Try to start MongoDB
    if command -v brew &> /dev/null; then
        brew services start mongodb-community
    elif command -v systemctl &> /dev/null; then
        sudo systemctl start mongodb
    else
        echo "Please start MongoDB manually"
    fi
fi

echo ""
echo "Starting Backend Server..."
echo "Backend will run on http://localhost:3000"
echo ""
echo "Next steps:"
echo "1. Open a new terminal"
echo "2. cd vericity-app"
echo "3. Update API URL in src/constants/config.js with your IP"
echo "4. Run: npm start"
echo ""
echo "Press Ctrl+C to stop the backend server"
echo "=================================="
echo ""

# Navigate to backend and start server
cd backend
npm run dev
