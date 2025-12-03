# Contributing to Log Pose Bar Crawl App

Thank you for your interest in contributing to the Log Pose Bar Crawl App! This document provides guidelines and instructions for contributing.

## Code of Conduct

We are committed to providing a welcoming and inspiring community for all. Please read and follow our code of conduct:

- Be respectful and inclusive
- Be patient and helpful with new contributors
- Focus on constructive feedback
- Respect differing viewpoints and experiences

## Getting Started

1. Fork the repository
2. Clone your fork locally
3. Set up the development environment (see [SETUP.md](./SETUP.md))
4. Create a new branch for your feature or fix

## Development Workflow

### Branching Strategy

- `main` - Production-ready code
- `develop` - Development branch for integration
- `feature/*` - New features
- `fix/*` - Bug fixes
- `docs/*` - Documentation updates

### Creating a Branch

```bash
git checkout develop
git pull origin develop
git checkout -b feature/your-feature-name
```

## Making Changes

### Code Style

We use ESLint and Prettier to maintain code quality:

```bash
# Run linting
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format
```

### TypeScript

- All new code must be written in TypeScript
- Avoid using `any` type - use proper typing
- Export types from `src/types/` directory

### Component Guidelines

- Use functional components with hooks
- Keep components small and focused
- Place shared components in `src/components/common/`
- Feature-specific components go in their respective folders

### Testing

We aim for good test coverage:

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage
```

Write tests for:
- New components
- Utility functions
- Custom hooks
- Service functions

### Commit Messages

Follow conventional commit format:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting)
- `refactor` - Code refactoring
- `test` - Adding or updating tests
- `chore` - Maintenance tasks

Examples:
```
feat(navigation): add LogPose compass animation
fix(auth): resolve login redirect issue
docs(readme): update installation instructions
```

## Pull Request Process

### Before Submitting

1. Update documentation if needed
2. Add tests for new functionality
3. Ensure all tests pass
4. Run linting and formatting
5. Update the CHANGELOG if applicable

### PR Guidelines

1. Use the PR template
2. Link related issues
3. Provide a clear description
4. Include screenshots for UI changes
5. Request review from maintainers

### Review Process

- PRs require at least one approval
- Address review feedback promptly
- Keep PRs focused and reasonably sized
- Squash commits when merging

## Issue Reporting

### Bug Reports

Use the bug report template and include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Device/environment information

### Feature Requests

Use the feature request template and include:
- Problem description
- Proposed solution
- Alternatives considered
- Additional context

## Development Guidelines

### Firebase Rules

When modifying Firestore security rules:
1. Test changes locally with emulator
2. Document rule changes
3. Consider security implications

### Performance

- Optimize images and assets
- Lazy load when possible
- Minimize bundle size
- Profile performance on real devices

### Accessibility

- Use semantic elements
- Provide alt text for images
- Ensure sufficient color contrast
- Support screen readers

## Release Process

1. Version bump in `package.json`
2. Update CHANGELOG
3. Create release branch
4. Test thoroughly
5. Merge to main
6. Tag release
7. Deploy

## Questions?

If you have questions, feel free to:
- Open a discussion on GitHub
- Reach out to maintainers
- Check existing issues and documentation

Thank you for contributing! 🏴‍☠️
