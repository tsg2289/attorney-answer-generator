#!/bin/bash

echo "🏗️  Setting up Attorney Answer Generator..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18 or higher is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js $(node -v) detected"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Create environment file if it doesn't exist
if [ ! -f ".env.local" ]; then
    echo "🔧 Creating .env.local file..."
    cp env.example .env.local
    echo "📝 Please edit .env.local and add your OpenAI API key"
else
    echo "✅ .env.local already exists"
fi

# Build the project to check for errors
echo "🔨 Building project..."
npm run build

if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    echo ""
    echo "🚀 Setup complete! To start the development server, run:"
    echo "   npm run dev"
    echo ""
    echo "📋 Next steps:"
    echo "   1. Edit .env.local and add your OpenAI API key (optional)"
    echo "   2. Run 'npm run dev' to start development server"
    echo "   3. Open http://localhost:3000 in your browser"
    echo ""
    echo "🌐 For deployment:"
    echo "   1. Push to GitHub"
    echo "   2. Connect to Vercel"
    echo "   3. Add OPENAI_API_KEY environment variable in Vercel"
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi
