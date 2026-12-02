# Best Nwachinemere — Academic, Research & Editorial Website

Minimalist academic-editorial personal website, research archive, career trajectory page (`/trajectory`), living CV (`/cv`), and private single-owner CMS dashboard (`/admin`).

## Recommended Architecture & Free Hosting Stack

- **Codebase:** Stored in your GitHub repository (`github.com/Best-Nwachinemere/...`)
- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS)
- **Hosting:** **Vercel** (Free Hobby tier — auto-deploys on every `git push` to GitHub, custom domain ready)
- **Persistence, Auth & File Uploads:** **Supabase** (Free tier — PostgreSQL database, single-owner Auth, and Storage bucket for your Profile Picture, CV PDF, and inline essay images)
- **Local Development Mode:** When Supabase environment variables are not set, the app automatically persists all edits and file uploads locally on disk (`data/db.json` and `public/uploads/`), never in browser `localStorage`.

> **Why not pure GitHub Pages?** GitHub Pages only hosts static files and cannot run authenticated write APIs, store a live database, or accept profile photo / CV PDF / inline media uploads from a dashboard. Pairing your **GitHub repo** with **Vercel + Supabase (both free)** gives you true zero-code editing from `/admin` while keeping 100% of your code in GitHub.

---

## Running Locally

1. Copy the environment template:
   ```bash
   cp .env.example .env.local
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000`.
4. Visit `http://localhost:3000/admin` and sign in with:
   - **Email:** `bestnwachinemere60@gmail.com`
   - **Password:** `best-admin-2026` (change `ADMIN_PASSWORD` in `.env.local` anytime)

---

## Deploying Live (GitHub + Supabase + Vercel — 100% Free)

### Step 1: Push to GitHub
Create a new repository on [github.com/Best-Nwachinemere](https://github.com/Best-Nwachinemere) (e.g., `best-nwachinemere-site`), then run:
```bash
git init
git add .
git commit -m "Initial commit: personal academic and editorial website"
git branch -M main
git remote add origin https://github.com/Best-Nwachinemere/best-nwachinemere-site.git
git push -u origin main
```

### Step 2: Set up Supabase (Free Tier)
1. Create a new project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run the full contents of [`supabase/schema.sql`](./supabase/schema.sql). This creates the `site_sections`, `essays`, and `contact_messages` tables, Row-Level Security policies, and the `site-assets` Storage bucket.
3. Go to **Authentication → Providers → Email** and **disable "Allow new users to sign up"** (single-owner lock).
4. Go to **Authentication → Users → Add User** and create your single owner account using `bestnwachinemere60@gmail.com` and a strong password.
5. Go to **Project Settings → API** and copy:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → `SUPABASE_SERVICE_ROLE_KEY`

### Step 3: Deploy on Vercel (Connected to GitHub)
1. Sign in to [vercel.com](https://vercel.com) with GitHub and click **Add New → Project** → import your repository.
2. Add these **Environment Variables** in Vercel:
   - `ADMIN_EMAIL` = `bestnwachinemere60@gmail.com`
   - `SESSION_SECRET` = *(any long random 32+ character string)*
   - `NEXT_PUBLIC_SUPABASE_URL` = *(from Supabase)*
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = *(from Supabase)*
   - `SUPABASE_SERVICE_ROLE_KEY` = *(from Supabase)*
3. Click **Deploy**. On first visit, your Supabase tables will automatically seed with all your profile, research, LT2D factsheets, trajectory, CV, and starter draft essays—ready to edit live from `/admin`!
