# Authentication

## Overview

The portfolio uses Better Auth for private administrator authentication.

- Authentication library: Better Auth 1.7.30
- Database: PostgreSQL
- ORM: Prisma
- Authentication method: Email and password
- Public registration: Disabled

## Architecture

| File | Responsibility |
|---|---|
| `src/lib/auth.ts` | Server-side Better Auth configuration |
| `src/lib/auth-client.ts` | Client-side authentication configuration |
| `src/app/api/auth/[...all]/route.ts` | Authentication API handler |
| `src/app/admin/login/page.tsx` | Administrator login |
| `src/app/admin/page.tsx` | Protected administrator dashboard |
| `src/app/admin/logout-button.tsx` | Administrator logout |

## Environment variables

Required variables:

- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `NEXT_PUBLIC_BETTER_AUTH_URL`
- `DATABASE_URL`
- `DIRECT_URL`

Actual credentials must remain in `.env`. Never commit `.env` to GitHub.

## Authentication configuration

- Email/password authentication is enabled.
- Public registration is disabled.
- Minimum password length: 12 characters.
- Maximum password length: 128 characters.
- Better Auth admin plugin is enabled.
- PostgreSQL is accessed through the Prisma adapter.

## Database models

Better Auth uses:

- `User`
- `Session`
- `Account`
- `Verification`

The admin plugin adds role and account-management fields to `User`, and an impersonation field to `Session`.

The existing portfolio `Admin` model remains in the schema but is not the active authentication identity model.

## Routes

| Route | Purpose |
|---|---|
| `/api/auth/[...all]` | Better Auth API |
| `/admin/login` | Administrator login |
| `/admin` | Protected dashboard |

## Authorization

The administrator dashboard performs server-side session verification.

1. Retrieves the current session.
2. Redirects unauthenticated visitors to `/admin/login`.
3. Requires the user's role to be `admin`.
4. Redirects users without the required role to `/`.

Future administrator API routes and server actions must perform their own server-side authorization checks.

## Administrator account

The initial administrator account was created using the Better Auth CLI.

Public registration remains disabled. Never store administrator passwords in source code or documentation.

## Database migrations

- `20261211163732_add_better_auth`
- `20261211170034_add_better_auth_admin_fields`

Both migrations were applied to the development database.

## Verification performed

- Administrator account creation succeeded.
- Administrator role verified in the database.
- Unauthenticated dashboard access redirected to login.
- Administrator login succeeded.
- Administrator logout succeeded.
- Dashboard access after logout redirected to login.

## Remaining security work

Before production deployment:

- Review rate limiting and brute-force protection.
- Review trusted origins and production URLs.
- Verify secure cookie settings under HTTPS.
- Verify banned-account behavior.
- Create reusable server-side authorization utilities.
- Protect all administrator API routes and server actions.
- Review session expiration and invalidation.
- Configure production secrets securely.