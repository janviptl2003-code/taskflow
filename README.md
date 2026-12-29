# TaskFlow

A task management web app with real accounts and a real database. Plan your day, track tasks on a board, and see every due date on a calendar. Each user only sees their own tasks.

**Live demo:** https://taskflow-mu-five-41.vercel.app
![TaskFlow dashboard](public/dashboard.png)

## Features

- **Accounts:** sign up, log in, log out, change password and delete account
- **Task board:** To Do, In Progress and Completed columns, with priority and due date
- **Calendar:** month view that shows every due date, and lets you add tasks on a day
- **Settings:** edit your profile, change your password, delete all tasks or your account
- **Private by design:** every task is tied to its owner and checked on the server
- **Dark and light mode**, and a layout that works on mobile and desktop

## Tech stack

- Next.js 16 (App Router) and TypeScript
- Tailwind CSS v4
- PostgreSQL (hosted on Neon), using the `pg` driver and plain SQL
- Better Auth for email and password accounts
- Deployed on Vercel

## Run it on your computer

1. Install Node.js and PostgreSQL.
2. Install the packages:
   ```bash
   npm install
   ```
3. Create a file named `.env.local` with these values:
   ```
   DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/DATABASE
   BETTER_AUTH_SECRET=a-long-random-string-of-32-or-more-characters
   BETTER_AUTH_URL=http://localhost:3000
   ```
4. Create the database tables:
   ```bash
   node scripts/setup-db.mjs
   ```
5. Start the app:
   ```bash
   npm run dev
   ```

Open http://localhost:3000.

## How it works

- `app/` holds the pages and the API routes (`/api/tasks` and `/api/auth`)
- `components/` holds the board, calendar, settings, sign-in layout and theme toggle
- `lib/` holds the database connection, auth setup and helpers
- `scripts/setup-db.mjs` creates the login tables and the `tasks` table