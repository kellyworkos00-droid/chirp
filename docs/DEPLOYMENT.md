# Deployment Guide

## Production Deployment

### Prerequisites

- Node.js 18+ on production server
- PostgreSQL 15+ database
- Redis 7+ instance
- Domain name
- SSL certificate

## Backend Deployment

### 1. Build the Application

```bash
cd backend
npm install --production
npm run build
npm run prisma:generate
npm run migration:run
```

### 2. Environment Variables

Set production environment variables:

```env
NODE_ENV=production
DATABASE_URL="postgresql://user:password@db-host:5432/chirp"
REDIS_URL="redis://redis-host:6379"
JWT_SECRET="your-super-secret-production-key"
FRONTEND_URL="https://chirp.com"
API_PORT=4000
CHAT_PORT=4001
```

### 3. Process Management

Use PM2 for process management:

```bash
npm install -g pm2

# Start API Gateway
pm2 start dist/main.js --name chirp-api

# Start Chat Service
pm2 start dist/chat/chat-main.js --name chirp-chat

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

### 4. Nginx Configuration

```nginx
# API Gateway
server {
    listen 80;
    server_name api.chirp.com;

    location / {
        proxy_pass http://localhost:4000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# WebSocket Server
server {
    listen 80;
    server_name ws.chirp.com;

    location / {
        proxy_pass http://localhost:4001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Frontend Deployment

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel --prod
```

### Option 2: Self-Hosted

```bash
cd frontend
npm install --production
npm run build

# Start with PM2
pm2 start npm --name chirp-frontend -- start
```

### Nginx Configuration for Frontend

```nginx
server {
    listen 80;
    server_name chirp.com www.chirp.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Docker Deployment

### Build Images

```bash
# Backend
cd backend
docker build -t chirp-backend .

# Frontend
cd frontend
docker build -f Dockerfile.prod -t chirp-frontend .
```

### Docker Compose Production

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    restart: always

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data
    restart: always

  backend:
    image: chirp-backend
    environment:
      - DATABASE_URL=${DATABASE_URL}
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis
    restart: always

  frontend:
    image: chirp-frontend
    environment:
      - NEXT_PUBLIC_API_URL=${API_URL}
    restart: always

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - backend
      - frontend
    restart: always

volumes:
  postgres_data:
  redis_data:
```

## Kubernetes Deployment

See `k8s/` directory for Kubernetes manifests.

```bash
kubectl apply -f k8s/
```

## Monitoring

### Setup

1. **Application Monitoring**: Use Sentry
2. **Infrastructure**: Use Prometheus + Grafana
3. **Logging**: Use ELK Stack or Loki
4. **Uptime**: Use UptimeRobot

### Health Checks

```bash
# API Health
curl https://api.chirp.com/health

# WebSocket Health
wscat -c wss://ws.chirp.com
```

## SSL/TLS

### Let's Encrypt with Certbot

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d chirp.com -d www.chirp.com
sudo certbot --nginx -d api.chirp.com
sudo certbot --nginx -d ws.chirp.com
```

## Scaling

### Horizontal Scaling

- Use load balancer (AWS ALB, Nginx, HAProxy)
- Run multiple backend instances
- Use Redis for session sharing
- CDN for static assets (CloudFlare, AWS CloudFront)

### Database Scaling

- Read replicas for PostgreSQL
- Connection pooling with PgBouncer
- Redis cluster for chat

### Streaming Infrastructure

For production streaming:
- Use AWS IVS, Mux, or Cloudflare Stream
- Setup RTMP ingest servers
- Configure CDN for playback
- Implement adaptive bitrate

## Backup Strategy

```bash
# Database backup (daily cron job)
0 2 * * * pg_dump -U chirp chirp | gzip > /backups/chirp_$(date +\%Y\%m\%d).sql.gz

# Redis backup
0 3 * * * redis-cli BGSAVE
```

## Security Checklist

- [ ] Enable HTTPS everywhere
- [ ] Set secure environment variables
- [ ] Configure CORS properly
- [ ] Enable rate limiting
- [ ] Setup firewall rules
- [ ] Regular security updates
- [ ] Database backups encrypted
- [ ] API authentication enforced
- [ ] Input validation on all endpoints
- [ ] SQL injection protection (Prisma)
- [ ] XSS protection headers
- [ ] CSRF protection for forms

## CI/CD Pipeline

### GitHub Actions Example

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy to production
        run: |
          npm install
          npm run build
          # Deploy commands
```

## Cost Optimization

- Use spot instances for non-critical services
- Implement database connection pooling
- Use CDN caching aggressively
- Compress assets
- Optimize images
- Use Redis caching
- Monitor and optimize queries
