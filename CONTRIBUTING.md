# Contributing to SoundScape

Thank you for your interest in contributing! This document provides guidelines for contributing to the SoundScape project.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/Exercise-5.git
   cd streaming-app
   ```
3. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```

## Development Workflow

1. **Make your changes** following the code style guidelines
2. **Test your changes** thoroughly
3. **Commit with clear messages**:
   ```bash
   git commit -m "feat: add new feature description"
   ```
4. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
5. **Create a Pull Request** on GitHub

## Code Style Guidelines

### TypeScript
- Use strict mode (`strict: true` in tsconfig.json)
- Add proper type annotations (avoid `any`)
- Use interfaces for component props
- Follow ESLint rules

### React/React Native
- Use functional components with hooks
- Memoize list components with `React.memo()`
- Keep components small and focused
- Use proper key extraction for lists
- Add proper error handling

### Naming Conventions
- Components: PascalCase (e.g., `TrackItem`)
- Functions/variables: camelCase (e.g., `handleTrackPlay`)
- Constants: UPPER_SNAKE_CASE (e.g., `MAX_RETRY_COUNT`)
- Files: kebab-case for utilities (e.g., `music-data.ts`)

### Comments
- Avoid redundant comments
- Use comments only for complex logic
- Keep code self-documenting through clear naming
- Use JSDoc for public APIs

### File Organization
```
feature/
├── component-name.tsx    # Component
├── component-name.test.ts # Tests
└── types.ts              # Types
```

## Pull Request Process

1. **Update documentation** if adding new features
2. **Ensure all tests pass** (if applicable)
3. **Add descriptive PR title**: `feat|fix|docs|refactor: description`
4. **Update CHANGELOG** with your changes
5. **Link related issues** using GitHub keywords
6. **Wait for review** and address feedback

### PR Title Format
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation only
- `refactor:` - Code refactoring
- `perf:` - Performance improvement
- `test:` - Tests added/modified
- `ci:` - CI/CD changes

## Testing

### Before Submitting
- Test on both iOS simulator and Android emulator
- Test on physical device if possible
- Test web version
- Verify no console errors or warnings
- Check responsive design on multiple screen sizes

## Issues and Bug Reports

### Reporting Bugs
Include:
- Clear, descriptive title
- Detailed description of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Device/OS information
- Error messages/stack traces

### Feature Requests
Include:
- Clear, descriptive title
- Detailed feature description
- Use cases and benefits
- Possible implementation approach
- Additional context or examples

## Performance Considerations

- Use `React.memo()` for list items
- Implement `useCallback()` for event handlers
- Avoid inline object/array creation in renders
- Use proper FlatList key extraction
- Optimize image sizes and formats
- Consider splitting large components

## Security Guidelines

- Never commit secrets or API keys
- Validate all user inputs
- Sanitize data before storage
- Follow authentication best practices
- Use HTTPS for API calls
- Keep dependencies updated

## Documentation

- Update README for feature changes
- Add JSDoc comments to exported functions
- Include usage examples
- Document breaking changes
- Update type definitions

## Code Review Process

All submissions require review. Reviewers check for:
- Code quality and style
- TypeScript compliance
- Performance issues
- Security concerns
- Test coverage
- Documentation

### Responding to Reviews
- Address feedback promptly
- Ask questions if unclear
- Push additional commits (don't force push)
- Request re-review after changes
- Thank reviewers for their time

## Release Process

Releases follow semantic versioning (MAJOR.MINOR.PATCH):
- MAJOR: Breaking changes
- MINOR: New features (backwards compatible)
- PATCH: Bug fixes

## Community Standards

- Be respectful and inclusive
- Help others when possible
- Provide constructive feedback
- Follow the Code of Conduct
- Celebrate contributions

## Getting Help

- **Questions**: Open a GitHub discussion
- **Issues**: Search existing issues first
- **Documentation**: Check README and docs
- **Community**: Ask in GitHub discussions

## Additional Resources

- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Git Documentation](https://git-scm.com/doc)

---

**Thank you for contributing to SoundScape! 🎵**
