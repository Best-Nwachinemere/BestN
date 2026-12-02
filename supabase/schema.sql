-- Supabase PostgreSQL Schema for Best Nwachinemere Academic & Editorial Website
-- Run this once in the Supabase SQL Editor before deploying to Vercel.

-- 1. Structured site sections (profile, researchInterests, researchOutputs, trajectory, cv)
create table if not exists public.site_sections (
  key text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

-- 2. Essays & editorial notebook posts
create table if not exists public.essays (
  id text primary key,
  slug text unique not null,
  title text not null,
  subtitle text not null default '',
  excerpt text not null default '',
  content text not null default '',
  topic text not null default 'AI Governance',
  tags jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  updated_at timestamptz not null default now(),
  originally_published_note text not null default '',
  originally_published_url text not null default '',
  further_reading jsonb not null default '[]'::jsonb
);

create index if not exists idx_essays_status_published_at
  on public.essays (status, published_at desc);

-- 3. Spam-protected contact form inbox
create table if not exists public.contact_messages (
  id text primary key,
  name text not null,
  email text not null,
  organization text not null default '',
  subject text not null default '',
  message text not null,
  created_at timestamptz not null default now(),
  read boolean not null default false
);

-- 4. Enable Row Level Security with zero direct anon table access.
-- All public & admin reads/writes go strictly through server-side Next.js routes
-- (which strip private email, draft essays, and contact inbox messages).
alter table public.site_sections enable row level security;
alter table public.essays enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "Public can read site sections" on public.site_sections;
drop policy if exists "Public can read published essays" on public.essays;

-- 5. Public storage bucket for Profile Photo, CV PDF, and inline essay images
insert into storage.buckets (id, name, public)
values ('site-assets', 'site-assets', true)
on conflict (id) do nothing;

drop policy if exists "Public can view site assets" on storage.objects;
create policy "Public can view site assets"
  on storage.objects for select
  using (bucket_id = 'site-assets');
