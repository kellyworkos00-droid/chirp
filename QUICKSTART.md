# Quick Start Guide

Welcome to Chirp! This guide will get you up and running in under 10 minutes.

## Prerequisites

Before you begin, make sure you have:

- ✅ Node.js 18+ installed ([Download](https://nodejs.org/))
- ✅ Docker Desktop installed ([Download](https://www.docker.com/products/docker-desktop/))
- ✅ Git installed ([Download](https://git-scm.com/))

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd chirp
```

### 2. Quick Setup (Recommended)

**Windows:**
```bash
scripts\setup.bat
```

**Mac/Linux:**
```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

This script will:
- Install all dependencies
- Generate Prisma client
- Set up environment files

### 3. Configure Environment

Copy the example environment files:

```bash
# Root directory
copy .env.example .env

# Backend
cd backend
copy .env.example .env

# Frontend (already created during setup)
cd ../frontend
# .env.local is already created
```

Edit the `.env` files with your configuration.

### 4. Start Infrastructure

Start PostgreSQL and Redis using Docker:

```bash
docker-compose up -d postgres redis
```

Wait about 10 seconds for services to be ready.

### 5. Initialize Database

```bash
cd backend
npm run prisma:generate
npm run migration:run
```

### 6. Start Development Servers

Open **3 terminals** and run:

**Terminal 1 - Backend API:**
```bash
cd backend
npm run start:dev
```

**Terminal 2 - Chat Service:**
```bash
cd backend
npm run start:dev:chat
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```

### 7. Open Your Browser

Navigate to [http://localhost:3000](http://localhost:3000)

🎉 **You're ready to go!**

## Using VS Code Tasks (Alternative)

If you're using VS Code, you can use the built-in tasks:

1. Press `Ctrl+Shift+P` (Windows/Linux) or `Cmd+Shift+P` (Mac)
2. Type "Tasks: Run Task"
3. Select "Start All Services"

This will automatically:
- Start Docker services
- Start backend API
- Start chat service
- Start frontend

## What's Running?

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:3000 | Next.js web app |
| Backend API | http://localhost:4000/api | REST/GraphQL API |
| Chat Service | ws://localhost:4001 | WebSocket server |
| GraphQL Playground | http://localhost:4000/graphql | API explorer |
| PostgreSQL | localhost:5432 | Database |
| Redis | localhost:6379 | Cache & pub/sub |

## Next Steps

### Create Your First Account

1. Go to http://localhost:3000/auth/register
2. Fill in your details
3. Sign up!

### Explore the Platform

- Browse live streams (when available)
- Create your profile
- Start a stream (requires stream key)

### View Database

Open Prisma Studio to view your database:

```bash
cd backend
npm run prisma:studio
```

Opens at http://localhost:5555

## Common Issues

### Port Already in Use

If you get port errors:

```bash
# Check what's using the port
netstat -ano | findstr :3000

# Kill the process (Windows)
taskkill /PID <pid> /F

# Or use different ports in .env files
```

### Database Connection Error

```bash
# Restart PostgreSQL
docker-compose restart postgres

# Check if it's running
docker ps
```

### Dependencies Out of Sync

```bash
# Reinstall dependencies
cd backend
rm -rf node_modules package-lock.json
npm install

cd ../frontend
rm -rf node_modules package-lock.json
npm install
```

## Development Workflow

### Making Changes

1. Edit files in `src/`
2. Changes auto-reload (hot reload enabled)
3. Check browser for updates

### Database Changes

```bash
# Make changes to prisma/schema.prisma
cd backend

# Generate migration
npm run migration:generate

# Apply migration
npm run migration:run
```

### Running Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## Useful Commands

```bash
# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Restart a service
docker-compose restart postgres

# Clean everything
docker-compose down -v  # Removes volumes too!
npm run clean          # Remove node_modules & build files
```

## Documentation

- [API Documentation](docs/API.md) - API endpoints and examples
- [Database Guide](docs/DATABASE.md) - Database setup and schema
- [Deployment Guide](docs/DEPLOYMENT.md) - Production deployment
- [Contributing](CONTRIBUTING.md) - How to contribute

## Getting Help

- 📖 Check the [documentation](docs/)
- 🐛 [Open an issue](https://github.com/your-org/chirp/issues)
- 💬 Join our Discord server
- 📧 Email: support@chirp.com

## Features Overview

### ✅ Implemented (MVP)

- User authentication (email + OAuth)
- User profiles
- Follow system
- Live stream management
- Real-time chat
- Stream discovery
- Subscription system
- Virtual gifts
- Payment processing

### 🚧 Coming Soon

- Mobile apps
- AI recommendations
- Advanced moderation
- Stream analytics
- Creator marketplace
- AI-powered highlights
- VOD system

---

**Ready to build the future of live streaming? Let's go! 🚀**
