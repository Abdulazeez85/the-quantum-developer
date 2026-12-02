
# The Quantum Developer Portfolio 2.0
# System Architecture Document

Version: 1.0
Status: Approved for Initial Development

## 1. Introduction

This document defines the technical architecture of The Quantum Developer Portfolio 2.0.

The system will be developed as a database-driven portfolio management platform using a modular monolithic architecture.

It will contain two primary interfaces:

1. Public Portfolio Website.
2. Private Administrative Dashboard.

Both interfaces will operate within a single Next.js application and share backend services, business logic and database infrastructure.

## 2. Architectural Goals

The architecture aims to achieve:

- Maintainability.
- Scalability.
- Security.
- Separation of concerns.
- Reusability.
- Performance.
- Testability.
- Ease of content management.

The system should allow future features to be introduced without requiring a complete architectural redesign.

## 3. Architectural Pattern

### Modular Monolith

The application will follow a modular monolithic architecture.

This means the system will be deployed as one application while maintaining clearly separated functional modules.

Each module will own its business logic, validation rules and data access responsibilities.

Initial modules:

- Authentication.
- Projects.
- Project Categories.
- Skills.
- Services.
- Profile.
- Social Links.
- Website Settings.
- Contact Messages.
- Media Management.

Microservices will not be introduced in Version 1 because the system does not require their operational complexity.

## 4. High-Level System Architecture

The system will contain the following layers.

### 4.1 Presentation Layer

Responsible for rendering user interfaces.

Components:

- Public website.
- Admin dashboard.
- Reusable UI components.
- Navigation and layouts.
- Forms and interactive elements.

Technology:
- Next.js.
- React.
- TypeScript.
- Tailwind CSS.

### 4.2 Application Layer

Responsible for executing application use cases and coordinating business operations.

Examples:

- Creating projects.
- Updating project information.
- Publishing projects.
- Managing skills.
- Updating profile information.
- Processing contact enquiries.

### 4.3 Data Access Layer

Responsible for communicating with the database.

Responsibilities:

- Database queries.
- Record creation.
- Record updates.
- Record deletion.
- Data retrieval.
- Transaction management.

Technology:
- Prisma ORM.

### 4.4 Database Layer

Responsible for persistent application data.

Technology:
- PostgreSQL.

### 4.5 Infrastructure Layer

Responsible for external services and infrastructure integrations.

Services:

- Authentication.
- Cloudinary media storage.
- Resend email delivery.
- Vercel deployment.

## 5. Technology Stack

### Application Framework
Next.js App Router.

### Programming Language
TypeScript.

### Frontend
React and Tailwind CSS.

### Animation
Framer Motion.

### Icons
Lucide React.

### Database
PostgreSQL.

### ORM
Prisma.

### Authentication
Auth.js.

### Form Management
React Hook Form.

### Validation
Zod.

### Media Storage
Cloudinary.

### Email Delivery
Resend.

### Deployment
Vercel.

### Version Control
Git and GitHub.

## 6. Application Structure

The application will follow a feature-oriented modular structure.

Initial proposed structure:

src/
├── app/
│   ├── (public)/
│   ├── admin/
│   ├── api/
│   ├── layout.tsx
│   └── globals.css
│
├── components/
│   ├── ui/
│   ├── public/
│   ├── admin/
│   └── shared/
│
├── modules/
│   ├── auth/
│   ├── projects/
│   ├── categories/
│   ├── skills/
│   ├── services/
│   ├── profile/
│   ├── settings/
│   ├── social-links/
│   ├── messages/
│   └── media/
│
├── lib/
│   ├── db/
│   ├── auth/
│   ├── validations/
│   └── utils/
│
├── hooks/
├── types/
└── config/

prisma/
├── schema.prisma
└── migrations/

public/
├── icons/
└── images/

docs/

The structure may evolve as implementation requirements become clearer.

## 7. Public and Administrative Route Architecture

### Public Routes

/
 /about
 /projects
 /projects/[slug]
 /services
 /contact

These routes will be accessible without authentication.

### Administrative Routes

/admin/login
/admin/dashboard
/admin/projects
/admin/projects/new
/admin/projects/[id]/edit
/admin/categories
/admin/skills
/admin/services
/admin/profile
/admin/settings
/admin/messages

Administrative routes and their corresponding server operations must require authorization.

## 8. Database Architecture

PostgreSQL will be the primary database.

Prisma will provide the application database access layer.

Initial entities:

- Admin.
- Project.
- ProjectCategory.
- Skill.
- SkillCategory.
- ProjectSkill.
- Service.
- Profile.
- SocialLink.
- SiteSetting.
- ContactMessage.

### Data Ownership

Each module will be responsible for its relevant database operations.

Business logic will not be scattered across unrelated interface components.

### Database Integrity

The system will use:

- Primary keys.
- Foreign keys.
- Unique constraints.
- Appropriate indexes.
- Referential integrity.
- Database transactions where necessary.

## 9. Authentication and Authorization

Version 1 will support a single administrator.

Authentication will be handled using Auth.js.

Security requirements:

- No public registration.
- Secure password storage.
- Secure session management.
- Protected administrative routes.
- Server-side authorization.
- Protected administrative mutations.
- Secure environment configuration.

Authorization must be verified independently of whether a user can see an administrative interface.

## 10. Content Management Flow

The administrator will manage portfolio content through the dashboard.

Example project management flow:

1. Administrator logs in.
2. Administrator opens project management.
3. Administrator creates a project.
4. Project information is validated.
5. Project information is saved to PostgreSQL.
6. Project is saved as a draft or published.
7. Public website retrieves published projects.
8. Visitors can view the published project.

Content changes must not require editing application source files.

## 11. Media Management

Cloudinary will be used for image and file storage.

The application database will store media references and metadata rather than large image binaries.

Uploads will be validated and handled through authorized server operations.

## 12. Rendering Strategy

Next.js rendering capabilities will be used appropriately.

- Server Components will be the default.
- Client Components will be introduced where browser interactivity is required.
- Server Actions will handle appropriate mutations.
- Route Handlers will support relevant HTTP endpoints.
- Dynamic content will use appropriate cache invalidation and revalidation strategies.

## 13. Security Architecture

The application will follow security best practices.

- Server-side authorization.
- Input validation.
- Secure session management.
- Protected environment variables.
- Safe file upload handling.
- Database access restrictions.
- Contact form anti-spam controls.
- Appropriate error handling.
- Protection against unauthorized data modification.

## 14. Deployment Architecture

The application will be deployed to Vercel.

Infrastructure:

- Next.js application: Vercel.
- PostgreSQL: Managed PostgreSQL provider.
- Images and files: Cloudinary.
- Email delivery: Resend.
- Source control: GitHub.

Environment-specific credentials will be configured through environment variables.

Development, preview and production environments will be separated.

## 15. Future Extensibility

The architecture should allow future additions such as:

- Multiple administrator accounts.
- Role-based access control.
- Blog management.
- Advanced analytics.
- Additional content types.
- Enhanced project case studies.
- Automated content workflows.

These features are outside the initial Version 1 scope.

## 16. Architectural Principles

The project will follow these principles:

1. Separation of concerns.
2. Single responsibility.
3. Reusable components.
4. Explicit data ownership.
5. Server-side security.
6. Type safety.
7. Maintainable code.
8. Documented technical decisions.
9. Avoid unnecessary complexity.
10. Build for current requirements while allowing future growth.
