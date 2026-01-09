# Quick Start Script
# This script helps you set up and run the Accessibility Testing Application

echo "🚀 Accessibility Testing Application - Quick Start"
echo "=================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed. Please install Node.js 16+ and try again."
    exit 1
fi

echo "✅ Node.js $(node --version) detected"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null
then
    echo "❌ npm is not installed. Please install npm and try again."
    exit 1
fi

echo "✅ npm $(npm --version) detected"
echo ""

# Install server dependencies
echo "📦 Installing server dependencies..."
cd server
if [ ! -d "node_modules" ]; then
    npm install
    if [ $? -eq 0 ]; then
        echo "✅ Server dependencies installed"
    else
        echo "❌ Failed to install server dependencies"
        exit 1
    fi
else
    echo "✅ Server dependencies already installed"
fi
echo ""

# Install client dependencies
echo "📦 Installing client dependencies..."
cd ../client
if [ ! -d "node_modules" ]; then
    npm install
    if [ $? -eq 0 ]; then
        echo "✅ Client dependencies installed"
    else
        echo "❌ Failed to install client dependencies"
        exit 1
    fi
else
    echo "✅ Client dependencies already installed"
fi
echo ""

# Create .env file if it doesn't exist
cd ../server
if [ ! -f ".env" ]; then
    echo "📝 Creating server .env file..."
    cp .env.example .env
    echo "✅ Server .env file created"
else
    echo "✅ Server .env file already exists"
fi
echo ""

# Instructions
echo "=================================================="
echo "🎉 Setup Complete!"
echo "=================================================="
echo ""
echo "To start the application, open TWO terminal windows:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd server"
echo "  npm start"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd client"
echo "  npm start"
echo ""
echo "The application will be available at:"
echo "  Frontend: http://localhost:3000"
echo "  Backend:  http://localhost:5000"
echo ""
echo "For development with auto-reload:"
echo "  Backend:  npm run dev"
echo "  Frontend: npm start"
echo ""
echo "=================================================="
echo "📚 Need help? Check the README.md file"
echo "=================================================="
