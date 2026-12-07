
# Stateless JWT Authentication & Threat Mitigation

## Overview

A REST API developed as Task 2 of the Elevvo Pathways program using Express.js and TypeScript. The project focuses on secure authentication, authorization, and API threat mitigation.

## Features

- User registration and login
- Password hashing using bcrypt
- Stateless JWT authentication
- Role-Based Access Control (USER and ADMIN)
- Protected API endpoints
- Input validation
- Helmet security headers
- Global rate limiting
- Login rate limiting
- Strict CORS configuration
- Environment-based secret management

## Technologies

- Node.js
- Express.js
- TypeScript
- JSON Web Token (JWT)
- bcrypt
- Helmet
- express-rate-limit
- CORS
- dotenv
- Thunder Client

## Project Structure

```text
src/
├── controllers/
│   └── auth.controller.ts
├── middleware/
│   └── auth.ts
├── routes/
│   └── auth.routes.ts
├── services/
│   └── auth.service.ts
├── types/
│   └── auth.ts
├── app.ts
└── server.ts
```

## Getting Started

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a template.

Generate a secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Add the generated secret to your `.env` file.

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/register | Public |
| POST | /api/login | Public |
| GET | /api/profile | Authenticated |
| GET | /api/admin/users | ADMIN only |

## Security Features

- bcrypt password hashing with 12 salt rounds.
- JWT expiration after one hour.
- Role-based authorization.
- HTTP security headers using Helmet.
- Global rate limit of 100 requests per 15 minutes.
- Login rate limit of 5 requests per 15 minutes.
- CORS restricted to http://localhost:4200.

## Testing

The API was manually tested using Thunder Client, including:

- Successful registration and login
- Duplicate username prevention
- Invalid credentials
- Missing and invalid tokens
- Role-based access restrictions
- Input validation
- Security headers
- Rate limiting
- CORS configuration

## Current Limitations

- User data is stored in memory and resets when the server restarts.
- Predefined accounts are intended for local testing only.
- Persistent database integration is not implemented.
- This project is intended for educational purposes, not production deployment.

## Author

Mennah Farag

GitHub: https://github.com/MennahFarag

## Program

Elevvo Pathways — Task 2
