-- Artists can list their own upcoming shows (any venue, on ShowIci or not).
-- A show an act adds for itself is accepted right away (no booking request), and only that act can remove it.

alter table public.shows add column if not exists added_by uuid references public.profiles on delete set null;

-- Same guard as 006, plus: an act listing its own show needs no request.
create or replace function public.shows_guard_performer()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  v_perf_owner uuid;
  v_venue_owner uuid;
begin
  if new.performer_id is null then
    new.performer_status := 'none';
    return new;
  end if;
  select owner into v_perf_owner from performers where id = new.performer_id;
  if tg_op = 'INSERT' or new.performer_id is distinct from old.performer_id then
    select owner into v_venue_owner from venues where id = new.venue_id;
    -- Booking your own act, or an act listing its own show, needs no request.
    new.performer_status := case
      when v_perf_owner is not null and (v_perf_owner = v_venue_owner or v_perf_owner = auth.uid()) then 'accepted'
      else 'pending' end;
    return new;
  end if;
  if new.performer_status is distinct from old.performer_status
     and auth.uid() is not null and auth.uid() is distinct from v_perf_owner and not public.is_admin() then
    new.performer_status := old.performer_status;
  end if;
  return new;
end $$;
revoke all on function public.shows_guard_performer() from public, anon, authenticated;

-- Adds a show for the signed-in act. The venue is either picked from ShowIci (p_venue) or typed in
-- (name + city); a typed venue that isn't on ShowIci yet is added as an unclaimed venue.
create or replace function public.add_performer_show(
  p_performer uuid,
  p_venue uuid,
  p_venue_name text,
  p_venue_city text,
  p_lat double precision,
  p_lng double precision,
  p_title text,
  p_genre text,
  p_starts_at timestamptz,
  p_doors_at timestamptz,
  p_entry text,
  p_ticket_url text,
  p_description_fr text,
  p_description_en text
) returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare
  v_uid uuid := auth.uid();
  v_name text;
  v_venue uuid;
  v_show uuid;
begin
  if v_uid is null then raise exception 'Please log in first.'; end if;
  select name into v_name from performers where id = p_performer and owner = v_uid;
  if v_name is null then raise exception 'You can only add shows for your own act.'; end if;
  if p_starts_at is null or p_starts_at < now() - interval '12 hours' then raise exception 'Pick an upcoming date.'; end if;
  if p_starts_at > now() + interval '2 years' then raise exception 'Pick a date within the next two years.'; end if;
  if nullif(trim(p_ticket_url), '') is not null and p_ticket_url !~* '^https?://[^ ]+$' then
    raise exception 'The ticket link must be a web address starting with https://';
  end if;

  if p_venue is not null then
    select id into v_venue from venues where id = p_venue;
  end if;
  if v_venue is null then
    if coalesce(trim(p_venue_name), '') = '' or coalesce(trim(p_venue_city), '') = '' then
      raise exception 'Add the venue name and its city.';
    end if;
    select id into v_venue from venues
    where lower(name) = lower(trim(p_venue_name)) and lower(coalesce(city, '')) = lower(trim(p_venue_city))
    limit 1;
    if v_venue is null then
      insert into venues (name, type, city, location, books, published, owner, source)
      values (
        left(trim(p_venue_name), 120), 'Other', left(trim(p_venue_city), 80),
        case when p_lat is not null and p_lng is not null then st_setsrid(st_makepoint(p_lng, p_lat), 4326)::geography end,
        '{}', true, null, 'showici'
      )
      returning id into v_venue;
    end if;
  end if;

  insert into shows (venue_id, performer_id, performer_name, title, genre, starts_at, doors_at, entry, ticket_url,
                     description_fr, description_en, status, added_by)
  values (
    v_venue, p_performer, v_name,
    coalesce(nullif(left(trim(p_title), 120), ''), v_name),
    coalesce(nullif(trim(p_genre), ''), 'Other'),
    p_starts_at, p_doors_at,
    coalesce(nullif(left(trim(p_entry), 120), ''), 'Free entry'),
    nullif(left(trim(p_ticket_url), 500), ''),
    nullif(left(trim(p_description_fr), 3000), ''),
    nullif(left(trim(p_description_en), 3000), ''),
    'live', v_uid
  )
  returning id into v_show;
  return v_show;
end $$;
revoke all on function public.add_performer_show(uuid, uuid, text, text, double precision, double precision, text, text, timestamptz, timestamptz, text, text, text, text) from public, anon;
grant execute on function public.add_performer_show(uuid, uuid, text, text, double precision, double precision, text, text, timestamptz, timestamptz, text, text, text, text) to authenticated;

-- Removes (cancels) one of the act's shows: one it added itself, or one at a venue nobody manages yet.
-- Shows a venue owner posted stay under that venue's control.
create or replace function public.remove_performer_show(p_show uuid)
returns void language plpgsql security definer set search_path = public as $$
begin
  update shows s set status = 'cancelled'
  where s.id = p_show
    and auth.uid() is not null
    and exists (select 1 from performers p where p.id = s.performer_id and p.owner = auth.uid())
    and (s.added_by = auth.uid() or exists (select 1 from venues v where v.id = s.venue_id and v.owner is null));
  if not found then raise exception 'This show is managed by the venue. Ask them to change it.'; end if;
end $$;
revoke all on function public.remove_performer_show(uuid) from public, anon;
grant execute on function public.remove_performer_show(uuid) to authenticated;
