# Contributing to Chirp

Thank you for your interest in contributing to Chirp! This document provides guidelines and instructions for contributing.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/chirp.git`
3. Install dependencies: Run `scripts/setup.bat` (Windows) or `scripts/setup.sh` (Mac/Linux)
4. Create a branch: `git checkout -b feature/your-feature-name`

## Development Workflow

### Setting Up Your Environment

```bash
# Start infrastructure
docker-compose up -d postgres redis

# Run database migrations
cd backend
npm run migration:run

# Start development servers
npm run start:dev           # Backend API
npm run start:dev:chat      # Chat service

# In another terminal
cd frontend
npm run dev                  # Frontend
```

### Making Changes

1. **Write clear, descriptive commit messages**
   ```
   feat: add subscription tiers
   fix: resolve chat connection issue
   docs: update API documentation
   ```

2. **Follow the code style**
   - Run linters before committing
   - Backend: `npm run lint` in backend/
   - Frontend: `npm run lint` in frontend/

3. **Write tests for new features**
   - Unit tests for services
   - Integration tests for APIs
   - E2E tests for critical flows

4. **Update documentation**
   - Update API docs if you change endpoints
   - Update README if you add features
   - Add inline comments for complex logic

## Project Structure

```
chirp/
├── backend/          # NestJS backend
│   ├── src/
│   │   ├── auth/     # Authentication
│   │   ├── users/    # User management
│   │   ├── streaming/# Stream management
│   │   ├── chat/     # WebSocket chat
│   │   ├── payment/  # Payment processing
│   │   └── discovery/# Content discovery
│   └── prisma/       # Database schema
└── frontend/         # Next.js frontend
    └── src/
        ├── app/      # Next.js pages
        ├── components/# React components
        ├── lib/      # Utilities
        └── hooks/    # Custom hooks
```

## Code Style Guidelines

### TypeScript

- Use TypeScript strictly (no `any` types)
- Prefer interfaces over types for objects
- Use async/await over promises
- Enable strict mode

### React

- Use functional components
- Use hooks for state management
- Keep components small and focused
- Use TypeScript for props

### NestJS

- Follow NestJS module structure
- Use dependency injection
- Implement proper error handling
- Use DTOs for validation

### CSS/Styling

- Use Tailwind CSS utilities
- Follow mobile-first approach
- Use custom classes sparingly
- Keep styles consistent

## Testing

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Run E2E tests
npm run test:e2e
```

### Frontend Tests

```bash
cd frontend

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## Pull Request Process

1. **Update your fork**
   ```bash
   git remote add upstream https://github.com/original/chirp.git
   git fetch upstream
   git rebase upstream/main
   ```

2. **Push your changes**
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request**
   - Use a clear, descriptive title
   - Reference related issues
   - Describe what changed and why
   - Add screenshots for UI changes
   - Ensure all tests pass

4. **Code Review**
   - Address feedback promptly
   - Keep discussions professional
   - Be open to suggestions

### PR Checklist

- [ ] Code follows style guidelines
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] All tests passing
- [ ] No console errors
- [ ] Commits are clean and descriptive
- [ ] Branch is up to date with main

## Reporting Bugs

### Before Submitting

1. Check existing issues
2. Verify it's reproducible
3. Test on latest version

### Bug Report Template

```markdown
**Describe the bug**
A clear description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen.

**Screenshots**
If applicable, add screenshots.

**Environment:**
- OS: [e.g. Windows, Mac, Linux]
- Browser: [e.g. Chrome, Firefox]
- Version: [e.g. 1.0.0]

**Additional context**
Any other context about the problem.
```

## Feature Requests

### Feature Request Template

```markdown
**Is your feature request related to a problem?**
A clear description of what the problem is.

**Describe the solution you'd like**
A clear description of what you want to happen.

**Describe alternatives you've considered**
Other solutions you've thought about.

**Additional context**
Any other context or screenshots.
```

## Development Tips

### Database Changes

```bash
# Create a new migration
npm run migration:generate

# Apply migrations
npm run migration:run

# Reset database (CAUTION)
npx prisma migrate reset

# Open Prisma Studio
npm run prisma:studio
```

### Debugging

- Use VS Code's built-in debugger (see .vscode/launch.json)
- Backend: Run "Debug Backend" configuration
- Frontend: Run "Debug Frontend" configuration
- Use breakpoints instead of console.log

### Performance

- Profile slow queries with EXPLAIN ANALYZE
- Use React DevTools Profiler
- Monitor network requests
- Check bundle size

## Community

- Be respectful and inclusive
- Help others when you can
- Share your knowledge
- Give constructive feedback

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Questions?

- Open a discussion on GitHub
- Join our Discord server
- Check the documentation

---

Thank you for contributing to Chirp! 🎉
