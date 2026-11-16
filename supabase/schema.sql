-- Rafi Portfolio: privacy-conscious visitor and engagement counters
-- Run this entire file in the Supabase SQL Editor.
-- Visitor totals use a random browser ID, not names, emails, phone numbers, or IP addresses.

create table if not exists public.portfolio_visitors (
  visitor_id uuid primary key,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_likes (
  visitor_id uuid primary key,
  created_at timestamptz not null default now()
);

create table if not exists public.portfolio_shares (
  id bigint generated always as identity primary key,
  visitor_id uuid not null,
  created_at timestamptz not null default now()
);

create index if not exists portfolio_shares_created_at_idx
  on public.portfolio_shares (created_at desc);

create table if not exists public.portfolio_comments (
  id bigint generated always as identity primary key,
  visitor_id uuid,
  display_name text not null default 'Visitor',
  message text not null,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.portfolio_comments
  add column if not exists visitor_id uuid;

create index if not exists portfolio_comments_status_created_at_idx
  on public.portfolio_comments (status, created_at desc);

create index if not exists portfolio_comments_visitor_created_at_idx
  on public.portfolio_comments (visitor_id, created_at desc);

alter table public.portfolio_visitors enable row level security;
alter table public.portfolio_likes enable row level security;
alter table public.portfolio_shares enable row level security;
alter table public.portfolio_comments enable row level security;

revoke all on table public.portfolio_visitors from anon, authenticated;
revoke all on table public.portfolio_likes from anon, authenticated;
revoke all on table public.portfolio_shares from anon, authenticated;
revoke all on table public.portfolio_comments from anon, authenticated;

create or replace function public.record_portfolio_visit(p_visitor_id uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if p_visitor_id is null then
    raise exception 'A visitor ID is required';
  end if;

  insert into public.portfolio_visitors (visitor_id)
  values (p_visitor_id)
  on conflict (visitor_id) do nothing;
end;
$$;

create or replace function public.toggle_portfolio_like(p_visitor_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if p_visitor_id is null then
    raise exception 'A visitor ID is required';
  end if;

  if exists (
    select 1 from public.portfolio_likes
    where visitor_id = p_visitor_id
  ) then
    delete from public.portfolio_likes
    where visitor_id = p_visitor_id;
    return false;
  end if;

  insert into public.portfolio_likes (visitor_id)
  values (p_visitor_id)
  on conflict (visitor_id) do nothing;

  return exists (
    select 1 from public.portfolio_likes
    where visitor_id = p_visitor_id
  );
end;
$$;

create or replace function public.is_portfolio_liked(p_visitor_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.portfolio_likes
    where visitor_id = p_visitor_id
  );
$$;

create or replace function public.record_portfolio_share(p_visitor_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if p_visitor_id is null then
    raise exception 'A visitor ID is required';
  end if;

  -- Avoid accidental double-counting from repeated taps within 30 seconds.
  if exists (
    select 1 from public.portfolio_shares
    where visitor_id = p_visitor_id
      and created_at > now() - interval '30 seconds'
  ) then
    return false;
  end if;

  insert into public.portfolio_shares (visitor_id)
  values (p_visitor_id);

  return true;
end;
$$;

drop function if exists public.submit_portfolio_comment(text, text);

create or replace function public.submit_portfolio_comment(
  p_visitor_id uuid,
  p_display_name text,
  p_message text
)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  clean_name text;
  clean_message text;
  recent_comments integer;
begin
  if p_visitor_id is null then
    raise exception 'A visitor ID is required';
  end if;

  clean_name := coalesce(nullif(left(btrim(coalesce(p_display_name, '')), 40), ''), 'Visitor');
  clean_message := btrim(coalesce(p_message, ''));

  if char_length(clean_message) < 2 or char_length(clean_message) > 500 then
    raise exception 'Comment must be between 2 and 500 characters';
  end if;

  select count(*) into recent_comments
  from public.portfolio_comments
  where visitor_id = p_visitor_id
    and created_at > now() - interval '1 hour';

  if recent_comments >= 3 then
    raise exception 'Please wait before submitting another comment';
  end if;

  insert into public.portfolio_visitors (visitor_id)
  values (p_visitor_id)
  on conflict (visitor_id) do nothing;

  insert into public.portfolio_comments (visitor_id, display_name, message, status)
  values (p_visitor_id, clean_name, clean_message, 'pending');
end;
$$;

create or replace function public.get_portfolio_stats()
returns json
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select json_build_object(
    'visitors', (select count(*) from public.portfolio_visitors),
    'likes', (select count(*) from public.portfolio_likes),
    'comments', (select count(*) from public.portfolio_comments),
    'shares', (select count(*) from public.portfolio_shares)
  );
$$;

create or replace function public.get_approved_portfolio_comments()
returns table (
  id bigint,
  display_name text,
  message text,
  created_at timestamptz
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select c.id, c.display_name, c.message, c.created_at
  from public.portfolio_comments as c
  where c.status = 'approved'
  order by c.created_at desc
  limit 20;
$$;

revoke all on function public.record_portfolio_visit(uuid) from public;
revoke all on function public.toggle_portfolio_like(uuid) from public;
revoke all on function public.is_portfolio_liked(uuid) from public;
revoke all on function public.record_portfolio_share(uuid) from public;
revoke all on function public.submit_portfolio_comment(uuid, text, text) from public;
revoke all on function public.get_portfolio_stats() from public;
revoke all on function public.get_approved_portfolio_comments() from public;

grant execute on function public.record_portfolio_visit(uuid) to anon, authenticated;
grant execute on function public.toggle_portfolio_like(uuid) to anon, authenticated;
grant execute on function public.is_portfolio_liked(uuid) to anon, authenticated;
grant execute on function public.record_portfolio_share(uuid) to anon, authenticated;
grant execute on function public.submit_portfolio_comment(uuid, text, text) to anon, authenticated;
grant execute on function public.get_portfolio_stats() to anon, authenticated;
grant execute on function public.get_approved_portfolio_comments() to anon, authenticated;

-- Review comments in Table Editor. Approve one with:
-- update public.portfolio_comments set status = 'approved' where id = 1;


-- PUBLIC SITE IS VIEW-ONLY: visitor-facing counters and reactions are read-only.
-- Keep the public read functions, but deny every visitor write operation.
revoke execute on function public.record_portfolio_visit(uuid) from public, anon, authenticated;
revoke execute on function public.is_portfolio_liked(uuid) from public, anon, authenticated;
revoke execute on function public.toggle_portfolio_like(uuid) from public, anon, authenticated;
revoke execute on function public.record_portfolio_share(uuid) from public, anon, authenticated;
revoke execute on function public.submit_portfolio_comment(uuid, text, text) from public, anon, authenticated;
