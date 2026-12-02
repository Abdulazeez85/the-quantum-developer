
# Development Workflow

## 1. Purpose

This document defines the development standards and Git workflow for The Quantum Developer Portfolio 2.0.

The goal is to maintain clean code, traceable changes, reliable releases, and a professional development process.

## 2. Development Principles

The project will follow these principles:

- Build incrementally rather than implementing everything at once.
- Keep the application modular and maintainable.
- Prioritize security, performance, accessibility, and responsiveness.
- Write code that is easy to understand and extend.
- Test important functionality before considering it complete.
- Keep technical documentation updated as the system evolves.

## 3. Git Branching Strategy

The `main` branch will contain stable, reviewed code.

New work should be developed in separate branches.

### Branch naming conventions

| Branch type | Naming convention | Example |
|---|---|---|
| Feature | `feature/description` | `feature/admin-authentication` |
| Bug fix | `fix/description` | `fix/project-filtering` |
| Documentation | `docs/description` | `docs/update-architecture` |
| Maintenance | `chore/description` | `chore/configure-prisma` |

### Branch workflow

1. Start from the latest `main` branch.
2. Create a branch for the task.
3. Implement the change.
4. Run the relevant checks.
5. Commit the completed work.
6. Push the branch to GitHub.
7. Open a pull request into `main`.
8. Review and merge after verification.

Pull requests will be used even when working alone to maintain a consistent review process.

## 4. Commit Message Convention

The project will use Conventional Commits.

Format:

`type: short description`

Common commit types:

| Type | Purpose |
|---|---|
| `feat` | Introduces a new feature |
| `fix` | Fixes a bug |
| `docs` | Documentation changes |
| `style` | Formatting or styling changes |
| `refactor` | Code restructuring without changing functionality |
| `test` | Adds or updates tests |
| `chore` | Configuration and maintenance tasks |
| `perf` | Performance improvements |

Examples:

- `feat: add project management module`
- `fix: prevent unpublished projects from appearing publicly`
- `docs: document authentication architecture`
- `chore: configure database connection`
- `test: add project validation tests`

Each commit should represent a meaningful and understandable unit of work.

## 5. Code Quality Standards

All implementation should follow these standards:

- Use TypeScript with strict type checking.
- Avoid unnecessary use of `any`.
- Use reusable components where appropriate.
- Keep business logic separate from presentation.
- Validate all external input.
- Handle errors consistently.
- Avoid duplicated logic.
- Use meaningful variable, function, and file names.
- Do not expose secrets or sensitive configuration in client-side code.

## 6. Testing and Verification

Testing will be introduced progressively as the application develops.

Before merging changes, perform the checks relevant to the work:

- ESLint checks.
- TypeScript checks.
- Production build verification.
- Unit and integration tests where configured.
- Manual testing of affected functionality.
- Responsive layout checks.
- Authentication and authorization checks for protected functionality.

The exact commands will be documented after the project's scripts and testing tools are configured.

## 7. Security Standards

The following rules must always be observed:

- Never commit `.env` files or real credentials.
- Maintain an `.env.example` containing placeholder values.
- Validate data on the server.
- Protect administrative routes and server-side operations.
- Never rely on hiding interface elements as authorization.
- Hash administrator passwords securely.
- Use secure session and cookie settings.
- Restrict access to unpublished content and private messages.
- Validate uploaded files and enforce appropriate size and type restrictions.

## 8. Environment Configuration

Environment-specific values must be stored in environment variables.

Examples include:

- Database connection URL.
- Authentication secret.
- Administrator seed credentials.
- Cloudinary credentials.
- Email service API key.
- Application base URL.

Real credentials must never be committed to GitHub.

## 9. Documentation Standards

Technical documentation should be maintained throughout development.

The `docs/` directory will contain project documentation, including:

- Product overview.
- Functional and non-functional requirements.
- System architecture.
- Development workflow.
- Database design.
- API and application behaviour where necessary.
- Deployment and setup instructions.

Documentation should be updated whenever significant architectural or functional decisions change.

## 10. Definition of Done

A task is considered complete when:

1. Its stated requirements have been implemented.
2. The implementation follows project coding standards.
3. Relevant validation and testing have been completed.
4. No known critical errors remain.
5. The application builds successfully where applicable.
6. Documentation has been updated when necessary.
7. Changes have been committed and pushed.
8. The pull request has been reviewed and merged.

## 11. Development Philosophy

The Quantum Developer Portfolio 2.0 will be developed as a production-oriented full-stack application.

The project should demonstrate not only frontend and backend development skills, but also sound architecture, secure implementation, maintainability, and practical software-engineering discipline.
