# Chirp - Next-Gen Live Streaming Platform

> *"Where creators grow faster, earn more, and own their community."*

Chirp is a next-generation live streaming platform built for creators first. Ultra-low latency streaming, AI-powered discovery, and comprehensive monetization tools.

## 🎯 Core Features

- **Live Streaming**: WebRTC/RTMP support with adaptive bitrate
- **Real-time Chat**: WebSocket-powered with custom emotes & moderation
- **Smart Discovery**: AI-driven recommendations for small creators
- **Monetization**: Subscriptions, virtual gifts, ads, paid events
- **Creator Hubs**: Discord-like communities for each creator
- **Clips & Highlights**: AI-powered auto-highlights
- **Multi-platform**: Web & mobile support

## 🏗️ Architecture

### Frontend (`/frontend`)
- Next.js 14+ with App Router
- React 18 with TypeScript
- Tailwind CSS for styling
- WebSocket client for real-time features

### Backend (`/backend`)
- **API Gateway**: NestJS REST + GraphQL
- **Auth Service**: JWT + OAuth (Google, Apple)
- **Streaming Service**: RTMP ingest & WebRTC
- **Chat Service**: Socket.io WebSocket server
- **Payment Service**: Stripe & M-Pesa integration
- **Recommendation Service**: AI-powered discovery

### Infrastructure
- PostgreSQL: Main database
- Redis: Caching & real-time events
- Docker: Containerization
- Microservices architecture

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd chirp

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install

# Set up environment variables
cp .env.example .env

# Start infrastructure with Docker
docker-compose up -d

# Run database migrations
npm run migration:run

# Start development servers
npm run dev
```

## 📁 Project Structure

```
chirp/
├── frontend/              # Next.js frontend application
│   ├── src/
│   │   ├── app/          # Next.js app router pages
│   │   ├── components/   # React components
│   │   ├── hooks/        # Custom React hooks
│   │   ├── lib/          # Utilities & helpers
│   │   └── types/        # TypeScript types
│   └── public/           # Static assets
├── backend/              # NestJS backend services
│   ├── src/
│   │   ├── auth/         # Authentication service
│   │   ├── streaming/    # Stream management
│   │   ├── chat/         # Real-time chat
│   │   ├── payment/      # Payment processing
│   │   ├── users/        # User management
│   │   ├── discovery/    # Content discovery
│   │   └── common/       # Shared modules
│   └── prisma/           # Database schema & migrations
├── docker/               # Docker configurations
├── docs/                 # Documentation
└── scripts/              # Utility scripts
```

## 🔧 Development

### Frontend
```bash
cd frontend
npm run dev      # Start dev server (localhost:3000)
npm run build    # Production build
npm run lint     # Run linter
```

### Backend
```bash
cd backend
npm run start:dev    # Start with hot reload
npm run build        # Production build
npm run test         # Run tests
npm run migration:generate  # Generate migration
```

### Docker
```bash
docker-compose up -d          # Start all services
docker-compose down           # Stop all services
docker-compose logs -f chat   # View chat service logs
```

## 🎨 Key Technologies

- **Next.js 14**: React framework with App Router
- **NestJS**: Scalable Node.js framework
- **TypeScript**: Type-safe development
- **Prisma**: Type-safe ORM
- **Socket.io**: Real-time WebSocket communication
- **Tailwind CSS**: Utility-first CSS framework
- **Stripe**: Payment processing
- **Redis**: Caching & pub/sub
- **PostgreSQL**: Relational database

## 📊 Features Roadmap

### MVP (Phase 1)
- [x] Project setup
- [ ] User authentication
- [ ] Live streaming (basic)
- [ ] Real-time chat
- [ ] Stream discovery feed
- [ ] Basic monetization

### Phase 2
- [ ] AI-powered recommendations
- [ ] Creator hubs
- [ ] Clips & highlights
- [ ] Advanced moderation
- [ ] Mobile apps

### Phase 3
- [ ] AI moderation
- [ ] Stream analytics
- [ ] Creator marketplace
- [ ] Advanced AI tools

## 🔐 Security

- JWT authentication with refresh tokens
- Rate limiting on all endpoints
- Input validation & sanitization
- SQL injection prevention (Prisma)
- XSS protection
- CORS configuration
- Environment variable management

## 📝 Environment Variables

Create `.env` files in both `frontend` and `backend` directories:

### Backend `.env`
```env
DATABASE_URL="postgresql://user:password@localhost:5432/chirp"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="your-secret-key"
STRIPE_SECRET_KEY="sk_test_..."
MPESA_CONSUMER_KEY="..."
```

### Frontend `.env.local`
```env
NEXT_PUBLIC_API_URL="http://localhost:4000"
NEXT_PUBLIC_WS_URL="ws://localhost:4000"
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🎯 Success Metrics

- Creator retention rate
- Average viewer engagement time
- Creator earnings per month
- Stream discovery success rate
- Platform latency (< 2 seconds)

---

Built with ❤️ for creators everywhere.
