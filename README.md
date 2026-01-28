# Mini CRM Backend

Production-ready REST API for Users, Customers, and Tasks with JWT auth and role-based access.

## Features

- JWT authentication with bcrypt password hashing
- Role-based authorization (ADMIN, EMPLOYEE)
- Customers CRUD (ADMIN) + read-only for EMPLOYEE
- Tasks assignment and status updates with access rules
- Customer search with pagination
- Swagger API documentation

## Tech Stack

- NestJS (TypeScript)
- PostgreSQL
- Prisma ORM (v7)
- JWT, bcrypt
- class-validator / class-transformer
- Swagger

## Setup

1) Install dependencies

```bash
npm install
```

2) Environment variables

Copy .env.example to .env and set values.

Required variables:
- DATABASE_URL
- JWT_SECRET
- JWT_EXPIRES_IN

3) Database migrations

```bash
npx prisma migrate dev --name init
npx prisma generate
```

4) Run the server

```bash
npm run start:dev
```

## Swagger

URL: http://localhost:3000/swagger

## API Overview

- Auth: POST /auth/register, POST /auth/login
- Users (ADMIN): GET /users, GET /users/:id, PATCH /users/:id
- Customers: CRUD (ADMIN), read-only for EMPLOYEE
- Customers search: GET /customers?search=prerna
- Tasks: create/view/update status with role rules

## Example Requests

See [docs/curl.md](docs/curl.md)
