SmartScan Server (Express + SQLite + Prisma)

Quickstart

1. Copy environment example and edit if needed:

   cp .env.example .env

2. Install dependencies:

   npm install

3. Generate Prisma client and run migrations:

   npx prisma generate
   npx prisma migrate dev --name init

   (If you prefer, run `npm run prisma:generate` and `npm run prisma:migrate`)

4. Start dev server:

   npm run dev

API Endpoints (examples)

- GET /health
- POST /api/auth/login  { username, password }
- GET /api/patients
- POST /api/patients { name, dob, number }

Notes

- This scaffold uses SQLite via Prisma. The default .env points to `file:./dev.db` inside the `server/` folder.
- Passwords are stored in cleartext for demonstration only. Replace with hashed passwords and JWT-based auth in production.
