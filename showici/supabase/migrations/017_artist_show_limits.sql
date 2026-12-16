-- Guardrails on artist-added shows (016):
-- * at most 10 shows a day per artist, and at most 3 new venues a day;
-- * venues an artist types in are flagged for review and stay out of venue search until ShowIci approves them
--   (their shows still appear; approve with: update venues set needs_review = false where id = '...').
-- Also: the media bucket only takes JPEG, PNG and WebP images up to 10 MB.

alter table public.venues add column if not exists needs_review boolean not null default false;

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
  if (select count(*) from shows where added_by = v_uid and created_at > now() - interval '1 day') >= 10 then
    raise exception 'You can add up to 10 shows a day. Try again tomorrow.';
  end if;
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
      if (select count(*) from venues v join shows s on s.venue_id = v.id
          where s.added_by = v_uid and v.needs_review and v.created_at > now() - interval '1 day') >= 3 then
        raise exception 'You can add up to 3 new venues a day. Pick one from the list, or try again tomorrow.';
      end if;
      insert into venues (name, type, city, location, books, published, owner, source, needs_review)
      values (
        left(trim(p_venue_name), 120), 'Other', left(trim(p_venue_city), 80),
        case when p_lat is not null and p_lng is not null then st_setsrid(st_makepoint(p_lng, p_lat), 4326)::geography end,
        '{}', true, null, 'showici', true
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

create or replace function public.venues_nearby(p_lat double precision, p_lng double precision, p_radius_km double precision)
returns setof jsonb language sql stable as $function$
  select to_jsonb(vv) || jsonb_build_object(
    'distance_km', st_distance(vv.location, st_makepoint(p_lng, p_lat)::geography) / 1000)
  from venues_view vv
  where st_dwithin(vv.location, st_makepoint(p_lng, p_lat)::geography, p_radius_km * 1000)
    and not exists (select 1 from venues v where v.id = vv.id and v.needs_review)
  order by st_distance(vv.location, st_makepoint(p_lng, p_lat)::geography);
$function$;

update storage.buckets
set file_size_limit = 10485760, allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp']
where id = 'media';
