# Faizane Shariat Foundation (فیضانِ شریعت فاؤنڈیشن پاکستان)

Complete bilingual-ready (Urdu-first RTL with optional English toggle) MERN web platform and role-based Admin CMS built for **Faizane Shariat Foundation**, founded on **9 July 2015 (21 Ramadan 1436 AH)** under the patronage of **Mufti Muhammad Azhar Madani (رئیس دارالافتاء فیضانِ شریعت)**.

---

## Project Structure

```text
faizane-shariat-foundation/
├── api/index.js          # Vercel serverless Express entry
├── backend/              # Node.js + Express + Mongoose API
│   ├── config/db.js      # Serverless-cached MongoDB Atlas connector
│   ├── models/           # 9 Mongoose schemas (User, SiteSetting, Department, Fatwa, Project, Application, CourseRegistration, Donation, MediaPost)
│   ├── middleware/       # JWT auth, RBAC authorize, multer upload hook, error handler
│   ├── controllers/      # REST API controllers
│   ├── routes/           # Express routers mounted under /api/*
│   ├── utils/            # Code generators & sanitization helpers
│   ├── app.js            # Express app
│   ├── server.js         # Local dev server
│   └── seed.js           # Idempotent seed script (10 departments, counters, sample Fatawa, projects, super_admin)
├── frontend/             # React + Vite + Tailwind CSS (Capacitor-ready)
│   ├── capacitor.config.json
│   └── src/
│       ├── pages/        # 10 public pages + DepartmentDetail + AdminLogin + AdminDashboard
│       ├── components/   # Reusable RTL UI, Fatwa viewer, WhatsApp share formatter, Admin CMS modules
│       ├── context/      # LangContext (RTL/LTR), SettingsContext, AuthContext
│       └── services/api.js
├── vercel.json           # Vercel static build + /api/* rewrite
└── .env.example
```

---

## 1. Connecting MongoDB Atlas

1. Create a free cluster in [MongoDB Atlas](https://cloud.mongodb.com).
2. Under **Database Access**, create a user with read/write access.
3. Under **Network Access**, allow your IP (or `0.0.0.0/0` for Vercel serverless deployments).
4. Copy your connection string and create `backend/.env` from `backend/.env.example`:

```env
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/faizane_shariat?retryWrites=true&w=majority
JWT_SECRET=your-long-random-secret-key
JWT_EXPIRES_IN=7d
ADMIN_NAME=Super Admin
ADMIN_EMAIL=admin@faizaneshariat.org
ADMIN_PASSWORD=ChangeMe@2026!
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

---

## 2. Installing Dependencies & Running `seed.js`

```bash
cd faizane-shariat-foundation
npm --prefix backend install
npm --prefix frontend install

# Seed 10 Departments, SiteSetting defaults, sample Fatawa, Projects, Media & Super Admin
npm run seed
```

---

## 3. Running Locally

Open two terminals:

```bash
# Terminal 1 — Backend API (http://localhost:5000)
npm run dev:backend

# Terminal 2 — Frontend Vite Dev Server (http://localhost:5173)
npm run dev:frontend
```

Visit:
- Public Website: `http://localhost:5173`
- Admin CMS: `http://localhost:5173/admin/login`

---

## 4. Deploying on Vercel

1. Push `faizane-shariat-foundation/` to a Git repository (GitHub/GitLab/Bitbucket).
2. Import the repository into Vercel (Root Directory: `faizane-shariat-foundation`).
3. Vercel automatically reads `vercel.json`:
   - `installCommand`: installs `backend` and `frontend` dependencies.
   - `buildCommand`: builds `frontend/dist`.
   - Rewrites `/api/*` to the serverless Express handler (`api/index.js`).
4. Add Environment Variables in **Vercel Project Settings → Environment Variables**:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `JWT_EXPIRES_IN` (`7d`)
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD` (for initial seeding)
   - `CLIENT_URL` (your production domain, e.g. `https://faizaneshariat.vercel.app`)
   - `NODE_ENV` (`production`)
5. Deploy! Once live, verify `https://<your-domain>/api/health` returns `{ "status": "ok" }`.

> **Note on File Uploads in Production:** `backend/middleware/upload.js` supports local disk uploads in development and compact inline data URL fallback (up to 1.2 MB) on serverless. For high-volume receipt/report uploads in production, configure Cloudinary or AWS S3 keys (`UPLOAD_DRIVER=cloudinary`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).

---

## 5. Syncing `/frontend` with Capacitor for Android APK

`frontend/capacitor.config.json` is pre-configured (`appId: org.faizaneshariat.foundation`, `webDir: dist`).

```bash
cd frontend

# Set your deployed production API URL before building
# e.g., VITE_API_URL=https://faizaneshariat.vercel.app/api npm run build
npm run build

# Install Capacitor (one-time)
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android

# Sync web assets into Android project
npx cap sync android

# Open in Android Studio to generate signed APK/AAB
npx cap open android
```

---

## Role-Based Admin Access Control (RBAC)

| Role | Access |
|---|---|
| `super_admin` | Full CMS, dynamic counters, bank accounts, donations verification, welfare apps, courses, projects, media, users & roles |
| `mufti_editor` | Dar-ul-Ifta queue (`pending` → `answered` → `published`), private/public toggle, one-click WhatsApp Share Formatter |
| `media_manager` | Media posts (videos/articles/announcements) & project progress updates |
| `women_courses_coord` | Strictly isolated dashboard for Women's Vocational Courses registrations + UTF-8 CSV export |

## Security Notes
- Public Fatwa endpoints strictly exclude `askerContact` and unpublished (`isPublic: false`) entries.
- Helmet headers, CORS whitelist, and Express Rate Limiting are enabled across `/api/*`.
- Never commit `.env` files to Git.
