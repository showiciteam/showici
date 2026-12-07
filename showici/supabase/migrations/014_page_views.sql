-- 014: ShowIci's own visit counter (no cookies). Every public page view is recorded, so the numbers include
-- visitors who decline the Google Analytics banner. Views of artist, venue and show pages are tied to that
-- profile, for future per-profile stats and promoted slots.
--
-- Privacy: the IP address and browser are never stored. They are hashed with a random salt that is replaced
-- every day (Montréal time), so a visitor counts once per day but can't be followed from one day to the next.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.page_views (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  path text not null,
  kind text not null default 'page' check (kind in ('page', 'performer', 'venue', 'show', 'spotlight')),
  ref_id uuid,          -- the artist, venue or show viewed
  ref_slug text,        -- the Spotlight article viewed
  lang text,
  referrer text,        -- the other website the visitor came from, if any
  country text,
  device text,          -- mobile, tablet or desktop
  visitor text not null -- daily anonymous code (see above)
);
create index if not exists page_views_at on public.page_views (at);
create index if not exists page_views_ref on public.page_views (kind, ref_id, at);

alter table public.page_views enable row level security;
drop policy if exists "admin reads page views" on public.page_views;
create policy "admin reads page views" on public.page_views for select using (public.is_admin());
revoke insert, update, delete on public.page_views from anon, authenticated;

-- Today's salt. Readable by nobody but the function below; yesterday's is deleted.
create table if not exists public.view_salts (day date primary key, salt text not null);
alter table public.view_salts enable row level security;
revoke all on public.view_salts from anon, authenticated;

create or replace function public.record_view(p_path text, p_ip text, p_ua text, p_lang text, p_referrer text, p_country text, p_device text)
returns void language plpgsql security definer set search_path = public, extensions as $$
declare
  d date := (now() at time zone 'America/Toronto')::date;
  s text;
  k text := 'page';
  rid uuid;
  rslug text;
  m text[];
begin
  if p_path is null or p_path !~ '^/' or length(p_path) > 300 then return; end if;
  delete from view_salts where day < d;
  insert into view_salts (day, salt) values (d, encode(gen_random_bytes(16), 'hex')) on conflict (day) do nothing;
  select salt into s from view_salts where day = d;

  m := regexp_match(p_path, '^/(?:en/)?(performers|venues|shows)/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})/?$');
  if m is not null then
    k := case m[1] when 'performers' then 'performer' when 'venues' then 'venue' else 'show' end;
    rid := m[2]::uuid;
  end if;
  m := regexp_match(p_path, '^/(?:en/)?spotlight/([a-z0-9-]+)/?$');
  if m is not null then k := 'spotlight'; rslug := m[1]; end if;

  insert into page_views (path, kind, ref_id, ref_slug, lang, referrer, country, device, visitor)
  values (left(p_path, 300), k, rid, rslug, left(p_lang, 2), nullif(left(p_referrer, 200), ''), nullif(left(p_country, 2), ''),
          nullif(left(p_device, 10), ''), left(encode(digest(s || coalesce(p_ip, '') || coalesce(p_ua, ''), 'sha256'), 'hex'), 16));
end $$;
revoke all on function public.record_view(text, text, text, text, text, text, text) from public;
grant execute on function public.record_view(text, text, text, text, text, text, text) to anon, authenticated;

-- Numbers for the admin Visits page (admins only, through the table's policy).
create or replace function public.view_stats(p_weeks int default 12)
returns json language sql stable security invoker set search_path = public as $$
  with v as (
    select *, (at at time zone 'America/Toronto') as local_at from page_views
    where at >= date_trunc('week', now() at time zone 'America/Toronto') - make_interval(weeks => p_weeks - 1)
  )
  select json_build_object(
    'weeks', (select coalesce(json_agg(w order by w.week desc), '[]') from (
      select to_char(date_trunc('week', local_at), 'YYYY-MM-DD') as week, count(*) as views,
             count(distinct (visitor, local_at::date)) as visitors,
             count(*) filter (where kind = 'performer') as artist_views,
             count(*) filter (where kind = 'venue') as venue_views
      from v group by 1) w),
    'today', (select json_build_object('views', count(*), 'visitors', count(distinct visitor)) from v
              where local_at::date = (now() at time zone 'America/Toronto')::date),
    'pages', (select coalesce(json_agg(p), '[]') from (
      select regexp_replace(path, '^/en(/|$)', '/') as path, count(*) as views from v
      where kind = 'page' group by 1 order by 2 desc limit 15) p),
    'performers', (select coalesce(json_agg(p), '[]') from (
      select v.ref_id as id, coalesce(x.name, '(removed)') as name, count(*) as views, count(distinct (visitor, local_at::date)) as visitors
      from v left join performers x on x.id = v.ref_id where v.kind = 'performer' group by 1, 2 order by 3 desc limit 20) p),
    'venues', (select coalesce(json_agg(p), '[]') from (
      select v.ref_id as id, coalesce(x.name, '(removed)') as name, x.city, count(*) as views, count(distinct (visitor, local_at::date)) as visitors
      from v left join venues x on x.id = v.ref_id where v.kind = 'venue' group by 1, 2, 3 order by 4 desc limit 20) p),
    'referrers', (select coalesce(json_agg(p), '[]') from (
      select referrer, count(*) as views from v where referrer is not null group by 1 order by 2 desc limit 10) p),
    'countries', (select coalesce(json_agg(p), '[]') from (
      select coalesce(country, '?') as country, count(*) as views from v group by 1 order by 2 desc limit 8) p),
    'devices', (select coalesce(json_agg(p), '[]') from (
      select coalesce(device, '?') as device, count(*) as views from v group by 1 order by 2 desc) p)
  );
$$;
grant execute on function public.view_stats(int) to authenticated;

notify pgrst, 'reload schema';
