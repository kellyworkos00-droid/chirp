#!/usr/bin/env bash

set -e

echo "🚀 Setting up Chirp development environment..."

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js $(node --version) found"

# Check Docker
if ! command -v docker &> /dev/null; then
    echo "⚠️  Docker is not installed. Install Docker for easy setup."
    echo "Continuing without Docker..."
else
    echo "✅ Docker found"
fi

# Backend setup
echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install

echo "🔧 Generating Prisma client..."
npm run prisma:generate

# Frontend setup
echo ""
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "📝 Next steps:"
echo ""
echo "1. Copy .env.example to .env and configure:"
echo "   cp .env.example .env"
echo ""
echo "2. Start infrastructure (Option A - Docker):"
echo "   docker-compose up -d"
echo ""
echo "   OR Option B - Local PostgreSQL & Redis:"
echo "   - Install PostgreSQL 15+"
echo "   - Install Redis 7+"
echo "   - Create database: createdb chirp"
echo ""
echo "3. Run database migrations:"
echo "   cd backend"
echo "   npm run migration:run"
echo ""
echo "4. Start development servers:"
echo "   cd backend && npm run start:dev"
echo "   cd backend && npm run start:dev:chat"
echo "   cd frontend && npm run dev"
echo ""
echo "5. Open http://localhost:3000 in your browser"
echo ""
echo "📚 Documentation:"
echo "   - API: docs/API.md"
echo "   - Database: docs/DATABASE.md"
echo "   - Deployment: docs/DEPLOYMENT.md"
echo ""
