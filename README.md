# GenMatrixo — Full-stack company portfolio

A responsive React portfolio website with an Express API and PostgreSQL contact-enquiry storage.

## Stack
- Frontend: React 19, Vite, Tailwind CSS v4, Framer Motion, Lucide React, React Router
- Backend: Node.js, Express, PostgreSQL (`pg`), Helmet, CORS, rate limiting
- Contact enquiries: validated API endpoint, stored in PostgreSQL
- Milestone media: your two supplied BRABF / GenMatrixo images are included in `frontend/public/`

## Requirements
- Node.js 20+
- PostgreSQL 14+

## 1. Database
Create a PostgreSQL database (for example `genmatrixo`) and run:

```bash
psql "$DATABASE_URL" -f backend/db/schema.sql
```

## 2. Backend
```bash
cd backend
cp .env.example .env
# Set DATABASE_URL and FRONTEND_ORIGIN in .env
npm install
npm run dev
```
API health: `http://localhost:5000/api/health`

## 3. Frontend
In another terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:5173`.

The Vite dev server proxies `/api` to `http://localhost:5000`. For production set `VITE_API_URL` to your deployed API base URL.

## Production deployment
- Frontend: Vercel, root directory `frontend`, build command `npm run build`, output directory `dist`.
- Backend: Render / Railway / VPS, root directory `backend`, start command `npm start`.
- Database: managed PostgreSQL (Neon, Supabase, Render PostgreSQL, etc.).
- Set backend `DATABASE_URL`, `FRONTEND_ORIGIN`, `PORT`, and `NODE_ENV=production`.
- Set frontend `VITE_API_URL=https://YOUR-BACKEND-DOMAIN`.
- Run `backend/db/schema.sql` once against the production database.

## Contact form
Submissions are validated and persisted in the `contact_enquiries` table. No email provider is assumed. You can later add SMTP/Resend notifications in `backend/src/server.js` without changing the form contract.

## Important content note
Portfolio metrics and case-study figures shown in this starter are editable example content. Verify them with the company before publishing. Replace the testimonials and service/project descriptions with approved company copy where needed.
# GenMatrixo
