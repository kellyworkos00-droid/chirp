# Chirp - Live Streaming Platform

## Project Overview
Chirp is a next-generation live streaming platform built with creator-first principles. The platform features ultra-low latency streaming, AI-powered discovery, and comprehensive monetization tools.

## Technology Stack
- **Frontend**: Next.js 14+, React, TypeScript, Tailwind CSS
- **Backend**: NestJS, TypeScript, GraphQL, REST APIs
- **Real-time**: WebSocket (Socket.io)
- **Databases**: PostgreSQL, Redis
- **Streaming**: WebRTC/RTMP ingest, CDN delivery
- **Payments**: Stripe, M-Pesa
- **Infrastructure**: Docker, Microservices

## Architecture Principles
- Microservices-based architecture
- API-first design
- Real-time communication prioritized
- Creator-centric features
- Scalable and performant

## Development Guidelines
- Use TypeScript strictly throughout
- Follow async/await patterns
- Implement comprehensive error handling
- Write self-documenting code with clear variable names
- Prioritize performance and low-latency
- Security-first approach (auth, moderation, rate limiting)

## Code Style
- Use functional components in React
- Follow NestJS module structure
- Use dependency injection
- Implement proper logging
- Write unit tests for critical paths

## Progress Tracker
- [x] Create copilot-instructions.md file
- [x] Scaffold complete project structure
- [x] Customize project with features
- [x] Install dependencies
- [x] Create development tasks
- [x] Finalize documentation

## Project Status
✅ **Workspace setup complete!** All core infrastructure is in place.

## Quick Start
1. Run `scripts/setup.bat` (Windows) or `scripts/setup.sh` (Mac/Linux)
2. Start services: `docker-compose up -d postgres redis`
3. Run migrations: `cd backend && npm run migration:run`
4. Start dev servers (3 terminals):
   - `cd backend && npm run start:dev`
   - `cd backend && npm run start:dev:chat`
   - `cd frontend && npm run dev`
5. Open http://localhost:3000

See [QUICKSTART.md](../QUICKSTART.md) for detailed instructions.
