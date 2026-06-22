# Nest Real Estate API

Complete NestJS starter API using PostgreSQL, Prisma, JWT auth, Swagger, pagination, filters, and real-estate property CRUD.

## Setup

```bash
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run seed
npm run start:dev
```

Open Swagger:

```txt
http://localhost:3000/api-docs
```

## Default seed user

```txt
email: admin@example.com
password: password123
role: ADMIN
```

## Main APIs

```txt
POST   /auth/register
POST   /auth/login
GET    /auth/profile
GET    /properties
GET    /properties/:id
POST   /properties
PATCH  /properties/:id
DELETE /properties/:id
GET    /properties/map/bounds
GET    /properties/:id/similar
```
