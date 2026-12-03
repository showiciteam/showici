-- 012: artists and venues choose how their banner photo is framed (0 = top, 50 = centre, 100 = bottom).
-- Pages use 35 (a little above centre) when nothing is set. Applied to the live database on 2026-12-03.

alter table public.performers add column if not exists cover_position smallint
  check (cover_position between 0 and 100);
alter table public.venues add column if not exists cover_position smallint
  check (cover_position between 0 and 100);

-- The public views list their columns: add the new one at the end, keeping everything else as it is.
do $$
declare d text;
begin
  d := pg_get_viewdef('public.performers_view'::regclass);
  if d !~ 'cover_position' then
    d := regexp_replace(rtrim(d, '; ' || chr(10)), '\s+FROM\s+performers\s+p\s', ', p.cover_position FROM performers p ');
    execute 'create or replace view public.performers_view as ' || d;
  end if;
  d := pg_get_viewdef('public.venues_view'::regclass);
  if d !~ 'cover_position' then
    d := regexp_replace(rtrim(d, '; ' || chr(10)), '\s+FROM\s+venues\s+v\s', ', v.cover_position FROM venues v ');
    execute 'create or replace view public.venues_view as ' || d;
  end if;
end $$;

notify pgrst, 'reload schema';
