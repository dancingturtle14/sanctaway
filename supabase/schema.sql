-- SanctaWay community: run once in Supabase SQL editor (safe to re-run)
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
drop policy if exists "read approved" on public.comments;
drop policy if exists "post own pending" on public.comments;
create policy "read approved" on public.comments for select using (status='approved');
create policy "post own pending" on public.comments for insert to authenticated
  with check (auth.uid()=user_id and status='pending');
grant select on public.comments to anon, authenticated;
grant insert on public.comments to authenticated;
-- Moderation: Table Editor > comments > set status='approved'.
-- Auth settings: Email provider ON, Site URL https://sanctaway.com,
-- Redirect URLs https://sanctaway.com/**, custom SMTP recommended.
-- Anti-bot: Authentication > Bot and Abuse Protection > Enable CAPTCHA,
-- provider Turnstile, paste Turnstile SECRET there; site key goes in build.mjs.

-- Forum upgrade (2026-12-30): bookmarks + read own comments (incl. pending)
drop policy if exists "read own" on public.comments;
create policy "read own" on public.comments for select to authenticated using (auth.uid()=user_id);
create table if not exists public.bookmarks (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  path text not null,
  title text not null default '',
  created_at timestamptz not null default now(),
  primary key (user_id, path)
);
alter table public.bookmarks enable row level security;
drop policy if exists "own bookmarks" on public.bookmarks;
create policy "own bookmarks" on public.bookmarks for all to authenticated
  using (auth.uid()=user_id) with check (auth.uid()=user_id);
grant select, insert, delete on public.bookmarks to authenticated;
