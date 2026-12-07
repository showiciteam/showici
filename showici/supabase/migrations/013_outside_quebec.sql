-- 013: artists ShowIci lists from just outside Québec (e.g. Ottawa). Set by ShowIci only; artists can't pick it,
-- and registration only accepts a home base in Québec. They show in "Tout le Québec" with a "Hors Québec" badge
-- and under the "Hors Québec" region filter.

alter table public.performers add column if not exists outside_quebec boolean not null default false;

-- Artists can insert and update their own row: only ShowIci (SQL editor / service role) may set this flag.
create or replace function public.keep_outside_quebec() returns trigger language plpgsql as $$
begin
  if current_user in ('authenticated', 'anon') then
    new.outside_quebec := case when tg_op = 'UPDATE' then old.outside_quebec else false end;
  end if;
  return new;
end $$;

drop trigger if exists keep_outside_quebec on public.performers;
create trigger keep_outside_quebec before insert or update on public.performers
  for each row execute function public.keep_outside_quebec();

do $$
declare d text;
begin
  d := pg_get_viewdef('public.performers_view'::regclass);
  if d !~ 'outside_quebec' then
    d := regexp_replace(rtrim(d, '; ' || chr(10)), '\s+FROM\s+performers\s+p\s', ', p.outside_quebec FROM performers p ');
    execute 'create or replace view public.performers_view as ' || d;
  end if;
end $$;

notify pgrst, 'reload schema';
