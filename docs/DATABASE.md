# Database Setup Guide

## Prerequisites

- PostgreSQL 15+
- Redis 7+

## Local Development Setup

### 1. Install PostgreSQL

**Windows:**
- Download from [postgresql.org](https://www.postgresql.org/download/windows/)
- Or use Docker: `docker run -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres:15`

**Mac:**
```bash
brew install postgresql@15
brew services start postgresql@15
```

**Linux:**
```bash
sudo apt install postgresql-15
sudo systemctl start postgresql
```

### 2. Install Redis

**Windows:**
- Use Docker: `docker run -p 6379:6379 redis:7-alpine`
- Or install via WSL

**Mac:**
```bash
brew install redis
brew services start redis
```

**Linux:**
```bash
sudo apt install redis-server
sudo systemctl start redis
```

### 3. Create Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database and user
CREATE DATABASE chirp;
CREATE USER chirp WITH PASSWORD 'chirp_dev_password';
GRANT ALL PRIVILEGES ON DATABASE chirp TO chirp;
\q
```

### 4. Configure Environment

Copy `.env.example` to `.env` in the backend directory:

```env
DATABASE_URL="postgresql://chirp:chirp_dev_password@localhost:5432/chirp"
REDIS_URL="redis://localhost:6379"
```

### 5. Run Migrations

```bash
cd backend
npm install
npm run prisma:generate
npm run migration:run
```

### 6. Seed Data (Optional)

```bash
npm run seed
```

## Docker Setup (Recommended)

The easiest way to set up the entire infrastructure:

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

## Database Schema

See `backend/prisma/schema.prisma` for the full database schema.

### Main Tables

- **users**: User accounts and profiles
- **streams**: Live stream sessions
- **chat_messages**: Chat messages during streams
- **subscriptions**: Creator subscriptions
- **gifts**: Virtual gifts sent to creators
- **clips**: Stream clips and highlights
- **follows**: User follow relationships
- **creator_hubs**: Creator community spaces
- **channels**: Community channels

## Useful Commands

```bash
# Generate Prisma Client
npm run prisma:generate

# Create a new migration
npm run migration:generate

# Apply migrations
npm run migration:run

# Open Prisma Studio (database GUI)
npm run prisma:studio

# Reset database (CAUTION: Deletes all data)
npx prisma migrate reset
```

## Redis Keys

Chat service uses Redis for real-time data:

- `stream:{streamId}:viewers` - Set of viewer user IDs
- `stream:{streamId}:banned` - Set of banned user IDs
- `stream:{streamId}:slowmode` - Slow mode seconds
- `stream:{streamId}:subonly` - Sub-only mode flag
- `user:{userId}:socket` - User's socket ID

## Backup and Restore

### Backup
```bash
pg_dump -U chirp chirp > backup.sql
```

### Restore
```bash
psql -U chirp chirp < backup.sql
```

## Production Considerations

1. **Use connection pooling** (PgBouncer)
2. **Enable SSL** for database connections
3. **Regular backups** (automated daily)
4. **Monitor query performance** (pg_stat_statements)
5. **Index optimization** for search queries
6. **Redis persistence** (AOF or RDB)
7. **Separate read replicas** for scaling

## Troubleshooting

### Connection refused
- Check PostgreSQL is running: `pg_isready`
- Check Redis is running: `redis-cli ping`

### Permission denied
- Verify user has correct permissions
- Check `pg_hba.conf` for authentication settings

### Slow queries
- Use `EXPLAIN ANALYZE` to debug queries
- Check missing indexes
- Review Prisma query logs
