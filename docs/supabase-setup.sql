-- ============================================================
--  Remind Me — database setup for Supabase
--  Paste this whole file into Supabase → SQL Editor and click Run.
--  It is safe to run again: it only adds what is missing.
-- ============================================================

-- Enquiries from the website's enquiry form
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  company text,
  phone text not null,
  email text,
  garment_type text not null,
  quantity text not null,
  message text not null,
  reference_file_name text,
  reference_path text
);

-- Columns used by the admin dashboard (added to older tables too)
alter table public.enquiries add column if not exists status text not null default 'new';
alter table public.enquiries add column if not exists notes text;
alter table public.enquiries add column if not exists updated_at timestamptz;

do $$ begin
  alter table public.enquiries
    add constraint enquiries_status_check check (status in ('new', 'contacted', 'quoted', 'sampling', 'won', 'lost'));
exception when duplicate_object then null;
end $$;

create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc);
create index if not exists enquiries_status_idx on public.enquiries (status);

-- Job applications from the Careers page
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  role text not null,
  full_name text not null,
  email text not null,
  phone text not null,
  country text not null,
  linkedin text,
  experience text not null,
  message text not null,
  cv_file_name text,
  cv_path text,
  status text not null default 'new'
    check (status in ('new', 'shortlisted', 'interview', 'hired', 'rejected')),
  notes text,
  updated_at timestamptz
);

create index if not exists applications_created_at_idx on public.applications (created_at desc);

-- Keep both tables private: row-level security on and no policies means the
-- public (anon) key can do nothing. Only the website's server, using the
-- service-role key, can read or write.
alter table public.enquiries enable row level security;
alter table public.applications enable row level security;

-- Private file storage for reference files and CVs
insert into storage.buckets (id, name, public)
values ('enquiry-references', 'enquiry-references', false)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('applications', 'applications', false)
on conflict (id) do nothing;
