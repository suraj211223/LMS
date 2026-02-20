# Guidelines for the project

note:i have removed guidelines directory from src to root directory

guidelines to manage frontend, backend and DB

## LMS-backend structure:

LMS-backend/
│ server.js
│ db.js
│ DATABASE_SCHEMA.sql
│
├── controllers/
│ teacherController.js
│
├── middle-wares/
│ auth.js
│ role.js
│
└── routes/
teacherRoutes.js

## DB setup

Use `DATABASE_SCHEMA.sql`

Important:

- DB name = `LMS`
- Engine = InnoDB
- Tables: `users`, `courses`, `units`, `concepts`
- Don’t change column names or ENUM values. Backend depends on them 1:1.

If you need to change anything, just tell the group first.

## Auth - for demo

`auth.js` auto-logs the user as: { id: 1, role: "teacher" }
This is for testing.
eacher Backend (Current Features)
Implemented in:

- `controllers/teacherController.js`
- `routes/teacherRoutes.js`

## Teacher can:

- Create course
- Add unit
- Add concept
- Mark concept scripted
- Review (approve / request revisions)
- View dashboard
- View course details

Don’t edit these without letting others know.

## Running the Backend

1. Install packages:
   npm install

2. Add the necessary credentials to `.env`:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=LMS

markdown
Copy code

3. Start server:
   node server.js

output should be:
Database connected successfully
Server running on port 5000
