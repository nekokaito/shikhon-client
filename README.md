<p align="center">
  <img src="./public/shikhon-icon.png" alt="" width="72" height="72" />
</p>

<h1 align="center">Shikhon</h1>

Shikhon is an online learning platform where students can discover courses, preview lessons, enroll, and track their progress. Instructors publish courses and manage lessons, while admins oversee the catalog, users, and payments.

## Screenshots

[![Shikhon homepage with the learning platform's introduction and featured topics](./docs/screenshots/home.png)](./docs/screenshots/home.png)

| Course catalog                                                                                                                           | Student profile                                                                                                                           |
| ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| [![Course catalog with search, filters, and course cards](./docs/screenshots/course-catalog.png)](./docs/screenshots/course-catalog.png) | [![Student dashboard with profile and password settings](./docs/screenshots/student-profile.png)](./docs/screenshots/student-profile.png) |

## The problem

Students need a way to judge whether a course suits them before paying and a single place to find the courses they bought, their progress, and their receipts. Instructors need tools to organize and publish lessons, and admins need to manage the catalog and resolve account or payment issues. Shikhon brings these workflows together with a public course catalog and a dashboard for each role.

## Live links

- [Shikhon website](https://shikhon-client.vercel.app/)
- [Course catalog](https://shikhon-client.vercel.app/courses)
- [Sign in](https://shikhon-client.vercel.app/login)
- [API health](https://shikhon-server.vercel.app/api/health) and [database health](https://shikhon-server.vercel.app/api/health/database)
- [Frontend repository](https://github.com/nekokaito/shikhon-client) and [backend repository](https://github.com/nekokaito/shikhon-server)

The hosted demo uses the SSLCommerz sandbox for checkout. Prices are displayed in Bangladeshi taka (BDT).

## Roles and features

| Role       | What they can do                                                                                                                                                                                                                                                             |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visitor    | Browse published courses, search by title, filter by category and level, sort results, view course details, and watch free preview lessons.                                                                                                                                  |
| Student    | Register with email and password or Google, enroll through checkout, watch enrolled lessons, mark lessons complete, and track course progress. Students can check pending payments, resume or retry eligible attempts, and download a PDF receipt for each paid transaction. |
| Instructor | Create and edit their own courses, upload thumbnails, set prices and levels, and manage draft, published, or archived courses. They can add, update, and delete video lessons, set their order and duration, and choose which lessons are free previews.                     |
| Admin      | Review platform activity, change user roles, block or unblock accounts, manage categories and course publishing status, inspect course lessons, review payments across students, and download PDF receipts for paid transactions.                                            |

Signed-in users can update their profile name and avatar. New accounts start as students.

### Admin login

Open the [Shikhon sign-in page](https://shikhon-client.vercel.app/login) and sign in with an account whose role is already set to `admin`. The standard sign-in flow takes admins to [the admin dashboard](https://shikhon-client.vercel.app/dashboard/admin).

| Email           | Password |
| --------------- | -------- |
| admin@gmail.com | admin123 |

### Instructor Login

| Email                             | Password                         |
| --------------------------------- | -------------------------------- |
| data-science@shikhon-demo.invalid | ymggU2h1KvdSywko6gYnTPUnKKqyVGWB |

## Technology stack

| Layer                 | Technology and purpose                                                                                                                                                                    |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend              | Next.js 16 App Router, React 19, and TypeScript. Tailwind CSS 4 and shadcn/ui components built on Base UI provide the interface. Axios calls the REST API.                                |
| Backend               | Node.js 24 and Express 5 expose the REST API. PostgreSQL stores users, categories, courses, lessons, enrollments, payments, and lesson progress. The API queries PostgreSQL through `pg`. |
| Authentication        | Google Sign-In and email/password authentication. bcrypt hashes passwords, JWTs identify sessions, and the API checks roles and course ownership.                                         |
| Media                 | Cloudinary stores course thumbnails and profile avatars. The site embeds YouTube lessons and supports direct video URLs.                                                                  |
| Payments and receipts | SSLCommerz sandbox hosts checkout. The Express API checks payment status, and `html2pdf.js` generates downloadable receipts in the browser.                                               |
| Tooling and hosting   | Bun installs packages and runs project scripts. ESLint and Prettier check the frontend. Vercel hosts the frontend and API as separate deployments.                                        |

## Design decision

**Generate receipts in the browser from the existing payment history.** Students and admins need the same receipt for a confirmed payment, so both dashboards use one template and the paid status returned by their authorized API endpoint. This keeps the receipt consistent across roles and lets users download it immediately without a separate PDF endpoint or stored receipt files.

## Run locally

Install Bun, Node.js 24, PostgreSQL, and the `psql` client. Clone [`shikhon-client`](https://github.com/nekokaito/shikhon-client) and [`shikhon-server`](https://github.com/nekokaito/shikhon-server).

### Backend

1. Create an empty PostgreSQL database. In `shikhon-server`, configure a local `.env` with `DATABASE_URL`, `JWT_SECRET`, and `CLIENT_URL=http://localhost:3000`. The API listens on port `5000` by default. See the [backend setup guide](https://github.com/nekokaito/shikhon-server#run-locally) for Google Sign-In and Cloudinary settings.
2. Set `DATABASE_URL` in your shell to the same database URI and initialize the schema. On PowerShell, use `$env:DATABASE_URL` in the `psql` command.

   ```bash
   bun install --frozen-lockfile
   psql -v ON_ERROR_STOP=1 -d "$DATABASE_URL" -f database/schema.sql
   bun run dev
   ```

3. Open [the local API health endpoint](http://localhost:5000/api/health) to confirm the server is running.

For sandbox checkout, set `SSLCOMMERZ_STORE_ID` and `SSLCOMMERZ_STORE_PASSWORD` on the backend. Set `SERVER_URL` to a public HTTPS origin that forwards to the API so SSLCommerz can reach the callback routes.

### Frontend

In `shikhon-client`, create a `.env.local` file with the API base URL. For Google Sign-In, use the same OAuth client ID for `NEXT_PUBLIC_GOOGLE_CLIENT_ID` and the backend's `GOOGLE_CLIENT_ID`, and add `http://localhost:3000` as an authorized JavaScript origin in Google Cloud.

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_GOOGLE_CLIENT_ID=
```

```bash
bun install --frozen-lockfile
bun run dev
```

Open [the local site](http://localhost:3000). Run `bun run lint`, `bun run format:check`, or `bun run build` from the frontend directory.

## Project structure

| Location                                                        | Responsibility                                                                  |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `app/`                                                          | Public pages, authentication screens, and role-specific dashboards              |
| `components/`                                                   | Shared UI, the course catalog, and dashboard components                         |
| `context/`, `hooks/`, `lib/`, `types/`                          | Shared client state, REST API calls, helpers, and types                         |
| [`shikhon-server`](https://github.com/nekokaito/shikhon-server) | REST routes, role and ownership checks, database schema, and payment processing |
