# CLAUDE.md - AI Assistant Guide

> Last Updated: 2025-11-14
> Repository: bennie-blip/test

## Table of Contents
- [Overview](#overview)
- [Repository Structure](#repository-structure)
- [Development Setup](#development-setup)
- [Development Workflows](#development-workflows)
- [Code Conventions](#code-conventions)
- [Testing](#testing)
- [Git Workflow](#git-workflow)
- [AI Assistant Guidelines](#ai-assistant-guidelines)
- [Common Tasks](#common-tasks)

---

## Overview

### Project Purpose
*[To be filled in: Brief description of what this project does and its main goals]*

### Tech Stack
*[To be filled in as project develops]*
- **Language**: [e.g., Python, JavaScript, TypeScript, Go, etc.]
- **Framework**: [e.g., React, Express, Django, etc.]
- **Build Tools**: [e.g., npm, webpack, gradle, etc.]
- **Testing**: [e.g., Jest, pytest, JUnit, etc.]
- **CI/CD**: [e.g., GitHub Actions, CircleCI, etc.]

### Key Dependencies
*[To be filled in when package.json/requirements.txt/etc. is added]*

---

## Repository Structure

```
/
├── [To be filled in as structure develops]
├── src/           # [Source code]
├── tests/         # [Test files]
├── docs/          # [Documentation]
├── config/        # [Configuration files]
└── scripts/       # [Build/deployment scripts]
```

### Key Directories
*[To be filled in]*
- **`src/`**: Main source code
- **`tests/`**: Test suites
- **`docs/`**: Additional documentation

### Important Files
*[To be filled in]*
- **`package.json`** / **`pyproject.toml`** / **`go.mod`**: Project dependencies
- **`.env.example`**: Environment variables template
- **`README.md`**: User-facing documentation

---

## Development Setup

### Prerequisites
*[To be filled in]*
```bash
# Example:
# - Node.js 18+ or Python 3.10+
# - Docker (optional)
# - [Other tools]
```

### Installation
*[To be filled in when project has dependencies]*
```bash
# Clone the repository
git clone <repository-url>
cd test

# Install dependencies
# [Add appropriate commands: npm install, pip install, etc.]

# Set up environment
# cp .env.example .env
# [Edit .env with required values]
```

### Running Locally
*[To be filled in]*
```bash
# [Add commands to run the project]
# Examples:
# npm run dev
# python main.py
# go run main.go
```

---

## Development Workflows

### Build Process
*[To be filled in when build tools are configured]*
```bash
# [Add build commands]
# Examples:
# npm run build
# make build
# python setup.py build
```

### Linting & Formatting
*[To be filled in when linters are configured]*
```bash
# [Add linting commands]
# Examples:
# npm run lint
# npm run format
# black .
# gofmt -w .
```

---

## Code Conventions

### Code Style
*[To be filled in based on project language and conventions]*
- Follow [language-specific style guide]
- Use [formatter tool] for consistent formatting
- Maximum line length: [e.g., 80, 100, 120 characters]

### Naming Conventions
*[To be filled in]*
- **Files**: [e.g., camelCase.js, snake_case.py, PascalCase.java]
- **Functions**: [e.g., camelCase, snake_case]
- **Classes**: [e.g., PascalCase]
- **Constants**: [e.g., UPPER_SNAKE_CASE]

### Architecture Patterns
*[To be filled in as patterns emerge]*
- [e.g., MVC, microservices, monolithic, etc.]
- [Component organization strategy]
- [State management approach]

### Documentation
- Add JSDoc/docstrings for public functions and classes
- Include inline comments for complex logic
- Update README.md and CLAUDE.md when making structural changes

---

## Testing

### Test Structure
*[To be filled in when tests are added]*
```
tests/
├── unit/          # Unit tests
├── integration/   # Integration tests
└── e2e/          # End-to-end tests
```

### Running Tests
*[To be filled in]*
```bash
# Run all tests
# [e.g., npm test, pytest, go test ./...]

# Run specific test file
# [command]

# Run with coverage
# [command]
```

### Test Conventions
- Test files should be named: `[module].test.[ext]` or `test_[module].[ext]`
- Aim for >80% code coverage
- Write tests before fixing bugs (TDD approach preferred)
- Mock external dependencies

---

## Git Workflow

### Branch Strategy
- **Main branch**: `main` or `master` (production-ready code)
- **Feature branches**: `feature/description` or `claude/claude-md-*` for AI-assisted work
- **Bug fixes**: `fix/description`
- **Releases**: `release/v1.0.0` (if applicable)

### Commit Message Format
Follow conventional commits:
```
<type>(<scope>): <subject>

<body>

<footer>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Example:
```
feat(auth): add JWT authentication

Implement JWT-based authentication system with refresh tokens.
Includes middleware for route protection.

Closes #123
```

### Pull Request Process
1. Create feature branch from main
2. Make changes and commit with clear messages
3. Push branch to remote
4. Create pull request with description of changes
5. Address review comments
6. Merge after approval

---

## AI Assistant Guidelines

### General Principles
1. **Read before writing**: Always use Read tool to understand existing code before making changes
2. **Incremental changes**: Make small, focused changes rather than large rewrites
3. **Test after changes**: Run tests after modifications to ensure nothing breaks
4. **Security first**: Avoid introducing security vulnerabilities (SQL injection, XSS, command injection, etc.)
5. **Preserve style**: Match existing code style and conventions

### When Adding Features
1. Explore the codebase to understand current architecture
2. Plan the implementation with TodoWrite tool
3. Create/update tests for new functionality
4. Implement the feature incrementally
5. Update documentation (README.md, CLAUDE.md, inline comments)
6. Run tests and linting
7. Commit with clear message

### When Fixing Bugs
1. Reproduce the bug if possible
2. Write a failing test that captures the bug
3. Fix the bug
4. Verify the test now passes
5. Check for similar bugs elsewhere
6. Commit with reference to issue number

### File Operations
- **Prefer Edit over Write**: Use Edit tool for existing files to preserve content
- **Read first**: Always read files before editing them
- **Avoid unnecessary files**: Don't create README updates or documentation unless explicitly requested
- **Security**: Never commit secrets, API keys, or credentials

### Tool Usage Priority
1. Use specialized tools (Read, Edit, Glob, Grep) over bash commands for file operations
2. Use Task tool with Explore agent for codebase exploration
3. Use TodoWrite to track multi-step tasks
4. Parallelize independent tool calls for efficiency

### Code Quality Checklist
- [ ] Code follows project conventions
- [ ] No security vulnerabilities introduced
- [ ] Tests added/updated and passing
- [ ] Documentation updated if needed
- [ ] No commented-out code
- [ ] No debug print statements
- [ ] Error handling implemented
- [ ] Edge cases considered

---

## Common Tasks

### Adding a New Feature
```bash
# 1. Create feature branch
git checkout -b feature/my-feature

# 2. Implement feature with tests
# [Development work]

# 3. Run tests
# [test command]

# 4. Commit changes
git add .
git commit -m "feat: add my feature"

# 5. Push to remote
git push -u origin feature/my-feature
```

### Debugging
*[To be filled in with project-specific debugging tips]*
- Check logs in [location]
- Use [debugging tool]
- Common issues and solutions:
  - [Issue]: [Solution]

### Deployment
*[To be filled in when deployment process is established]*
```bash
# [Deployment commands]
```

---

## Troubleshooting

### Common Issues
*[To be filled in as issues are encountered]*

1. **[Issue description]**
   - Symptom: [what happens]
   - Solution: [how to fix]

2. **Dependencies not installing**
   - Check [requirement]: [version]
   - Clear cache: [command]
   - Reinstall: [command]

---

## Resources

### Documentation
*[To be filled in]*
- [Link to external docs]
- [Link to API reference]
- [Link to design docs]

### Related Projects
*[To be filled in if applicable]*

---

## Contributing

### For Human Developers
*[To be filled in]*
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

### For AI Assistants
- Follow the guidelines in this document
- Update this CLAUDE.md file when you make structural changes
- Ask for clarification when requirements are ambiguous
- Be transparent about limitations and uncertainties

---

## Changelog

### 2025-11-14
- Initial CLAUDE.md created
- Repository initialized

---

## Notes for Future Updates

This CLAUDE.md should be updated when:
- New dependencies are added
- Architecture changes significantly
- New conventions are adopted
- Common patterns emerge
- Troubleshooting steps are discovered
- The project structure changes

Keep this document concise but comprehensive. Focus on information that helps AI assistants work effectively with the codebase.
