-- Add secure admin comment management and public owner replies.
-- Admin access is restricted to the verified Supabase Auth email below.

alter table public.portfolio_comments
  add column if not exists admin_reply text,
  add column if not exists admin_replied_at timestamptz;

drop function if exists public.get_approved_portfolio_comments();

create function public.get_approved_portfolio_comments()
returns table (
  id bigint,
  display_name text,
  message text,
  created_at timestamptz,
  admin_reply text,
  admin_replied_at timestamptz
)
language sql
stable
security invoker
set search_path = public, pg_temp
as $$
  select c.id, c.display_name, c.message, c.created_at, c.admin_reply, c.admin_replied_at
  from public.portfolio_comments as c
  where c.status = 'approved'
  order by c.created_at desc
  limit 20;
$$;

create or replace function public.admin_list_portfolio_comments()
returns table (
  id bigint,
  visitor_id uuid,
  display_name text,
  message text,
  status text,
  created_at timestamptz,
  admin_reply text,
  admin_replied_at timestamptz
)
language plpgsql
stable
security invoker
set search_path = public, pg_temp
as $$
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'engrrafi866@gmail.com' then
    raise exception 'Not authorized';
  end if;
  return query
    select c.id, c.visitor_id, c.display_name, c.message, c.status,
           c.created_at, c.admin_reply, c.admin_replied_at
    from public.portfolio_comments c
    order by c.created_at desc
    limit 200;
end;
$$;

create or replace function public.admin_reply_to_portfolio_comment(p_comment_id bigint, p_reply text)
returns void
language plpgsql
security invoker
set search_path = public, pg_temp
as $$
declare
  clean_reply text := btrim(coalesce(p_reply, ''));
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'engrrafi866@gmail.com' then
    raise exception 'Not authorized';
  end if;
  if char_length(clean_reply) < 1 or char_length(clean_reply) > 1000 then
    raise exception 'Reply must be between 1 and 1000 characters';
  end if;
  update public.portfolio_comments
    set admin_reply = clean_reply, admin_replied_at = now()
    where id = p_comment_id;
  if not found then
    raise exception 'Comment not found';
  end if;
end;
$$;

create or replace function public.admin_set_portfolio_comment_status(p_comment_id bigint, p_status text)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'engrrafi866@gmail.com' then
    raise exception 'Not authorized';
  end if;
  if p_status not in ('pending', 'approved', 'rejected') then
    raise exception 'Invalid status';
  end if;
  update public.portfolio_comments set status = p_status where id = p_comment_id;
  if not found then
    raise exception 'Comment not found';
  end if;
end;
$$;

create or replace function public.admin_delete_portfolio_comment(p_comment_id bigint)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if coalesce(auth.jwt() ->> 'email', '') <> 'engrrafi866@gmail.com' then
    raise exception 'Not authorized';
  end if;
  delete from public.portfolio_comments where id = p_comment_id;
end;
$$;

revoke all on function public.get_approved_portfolio_comments() from public;
revoke all on function public.admin_list_portfolio_comments() from public, anon;
revoke all on function public.admin_reply_to_portfolio_comment(bigint, text) from public, anon;
revoke all on function public.admin_set_portfolio_comment_status(bigint, text) from public, anon;
revoke all on function public.admin_delete_portfolio_comment(bigint) from public, anon;

grant execute on function public.get_approved_portfolio_comments() to anon, authenticated;
grant execute on function public.admin_list_portfolio_comments() to authenticated;
grant execute on function public.admin_reply_to_portfolio_comment(bigint, text) to authenticated;
grant execute on function public.admin_set_portfolio_comment_status(bigint, text) to authenticated;
grant execute on function public.admin_delete_portfolio_comment(bigint) to authenticated;

-- Restrict the comment table itself with RLS. Admin functions run as invoker,
-- so these policies remain the final authorization boundary.
drop policy if exists "portfolio_comments_public_read_approved" on public.portfolio_comments;
drop policy if exists "portfolio_comments_admin_read" on public.portfolio_comments;
drop policy if exists "portfolio_comments_admin_update" on public.portfolio_comments;
drop policy if exists "portfolio_comments_admin_delete" on public.portfolio_comments;

grant select on public.portfolio_comments to anon, authenticated;
grant update (status, admin_reply, admin_replied_at) on public.portfolio_comments to authenticated;
grant delete on public.portfolio_comments to authenticated;

create policy "portfolio_comments_public_read_approved"
on public.portfolio_comments for select to anon
using (status = 'approved');

create policy "portfolio_comments_admin_read"
on public.portfolio_comments for select to authenticated
using ((select auth.jwt() ->> 'email') = 'engrrafi866@gmail.com');

create policy "portfolio_comments_admin_update"
on public.portfolio_comments for update to authenticated
using ((select auth.jwt() ->> 'email') = 'engrrafi866@gmail.com')
with check ((select auth.jwt() ->> 'email') = 'engrrafi866@gmail.com');

create policy "portfolio_comments_admin_delete"
on public.portfolio_comments for delete to authenticated
using ((select auth.jwt() ->> 'email') = 'engrrafi866@gmail.com');
