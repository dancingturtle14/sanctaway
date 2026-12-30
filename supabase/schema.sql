-- SanctaWay community: run once in Supabase SQL editor (David's project)
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  display_name text not null default 'Reader',
  body text not null check (char_length(body) between 1 and 2000),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
alter table public.comments enable row level security;
create policy "read approved" on public.comments for select using (status='approved');
create policy "post own pending" on public.comments for insert to authenticated
  with check (auth.uid()=user_id and status='pending');
-- Moderation: in Supabase Table Editor set status='approved' to publish.
-- Also: Authentication > Providers > Email on; set Site URL https://sanctaway.com
-- Custom SMTP (e.g. Resend free) recommended: built-in sender is rate-limited/team-only.
