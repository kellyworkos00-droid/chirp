@echo off
echo Setting up Chirp development environment...

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js is not installed. Please install Node.js 18+ first.
    exit /b 1
)

echo Node.js found
node --version

REM Check Docker
where docker >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Docker is not installed. Install Docker for easy setup.
) else (
    echo Docker found
)

REM Backend setup
echo.
echo Installing backend dependencies...
cd backend
call npm install

echo Generating Prisma client...
call npm run prisma:generate

REM Frontend setup
echo.
echo Installing frontend dependencies...
cd ..\frontend
call npm install

echo.
echo Setup complete!
echo.
echo Next steps:
echo.
echo 1. Copy .env.example to .env and configure
echo    copy .env.example .env
echo.
echo 2. Start infrastructure (Option A - Docker):
echo    docker-compose up -d
echo.
echo    OR Option B - Local PostgreSQL ^& Redis
echo    - Install PostgreSQL 15+
echo    - Install Redis 7+
echo.
echo 3. Run database migrations:
echo    cd backend
echo    npm run migration:run
echo.
echo 4. Start development servers:
echo    cd backend ^&^& npm run start:dev
echo    cd backend ^&^& npm run start:dev:chat
echo    cd frontend ^&^& npm run dev
echo.
echo 5. Open http://localhost:3000 in your browser
echo.

pause
