-- Claims on profiles ShowIci created from an interview.
-- We keep the email we corresponded with (private, never shown on the site). A claim made from that
-- same, confirmed email is approved at once and the claimant gets the usual "profile is now yours" email.

create table if not exists public.performer_contacts (
  performer_id uuid primary key references public.performers(id) on delete cascade,
  email text not null,
  note text,
  created_at timestamptz not null default now()
);
alter table public.performer_contacts enable row level security;
drop policy if exists "admin manages performer contacts" on public.performer_contacts;
create policy "admin manages performer contacts" on public.performer_contacts for all using (public.is_admin()) with check (public.is_admin());

create or replace function public.claim_performer(p_performer uuid, p_name text, p_role text, p_phone text default null, p_message text default null)
returns text language plpgsql security definer set search_path = public as $$
declare
  v_me uuid := auth.uid();
  v_email text;
  v_confirmed timestamptz;
  v_perf performers%rowtype;
  v_site text;
  v_mail text;
  v_inbox text;
  v_free text[] := array['gmail.com','hotmail.com','outlook.com','live.com','yahoo.com','yahoo.ca','icloud.com','me.com','videotron.ca','bell.net','sympatico.ca','videotron.qc.ca','protonmail.com','proton.me','aol.com','msn.com','hotmail.ca','outlook.fr','gmx.com'];
  v_platforms text[] := array['facebook.com','instagram.com','linktr.ee','linktree.com','google.com','business.site','wixsite.com','squarespace.com','tiktok.com','x.com','twitter.com','youtube.com','spotify.com','bandcamp.com','soundcloud.com','ticketmaster.ca','eventbrite.ca','eventbrite.com'];
begin
  if v_me is null then raise exception 'Please sign in first'; end if;
  select u.email, u.email_confirmed_at into v_email, v_confirmed from auth.users u where u.id = v_me;
  select * into v_perf from performers where id = p_performer for update;
  if not found then raise exception 'Profile not found'; end if;
  if v_perf.owner is not null then raise exception 'This profile has already been claimed. If it is yours, contact us.'; end if;
  if exists (select 1 from performers where owner = v_me) then
    raise exception 'Your account already has a performer profile. Contact us and we''ll merge them.';
  end if;
  if exists (select 1 from performer_claims where performer_id = p_performer and claimant = v_me and status = 'pending') then
    raise exception 'Your claim for this profile is already waiting for review.';
  end if;

  -- A profile ShowIci built from an interview: a claim from the email we already corresponded with is approved at once.
  if v_confirmed is not null and v_email is not null
     and exists (select 1 from performer_contacts c where c.performer_id = p_performer and lower(c.email) = lower(v_email)) then
    perform give_performer(p_performer, v_me);
    insert into performer_claims (performer_id, claimant, email, name, role, phone, message, status, auto_approved, decided_at)
      values (p_performer, v_me, v_email, trim(p_name), trim(p_role), nullif(trim(p_phone), ''), nullif(trim(p_message), ''), 'approved', true, now());
    perform notify_email(v_email, 'Your ShowIci profile is now yours',
      'Good news! Your claim for <b>' || replace(v_perf.name, '<', '&lt;') || '</b> was approved. You can now edit your profile, add photos and videos, and get messages from venues and event planners.'
      || '<p><a href="https://www.showici.com/register/performer" style="display:inline-block;background:#14213D;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:10px;font-weight:bold">Edit my profile</a></p>');
    select trim(both '"' from value::text) into v_inbox from app_settings where key = 'contact_inbox';
    perform notify_email(v_inbox, 'Performer claim approved automatically: ' || v_perf.name,
      '<b>' || replace(trim(p_name), '<', '&lt;') || '</b> claimed <b>' || replace(v_perf.name, '<', '&lt;') || '</b> with ' || v_email
      || ', the contact email on file for this profile, so the claim was approved automatically.', v_email);
    return 'approved';
  end if;

  v_site := bare_domain(v_perf.website);
  v_mail := bare_domain(v_email);
  if v_confirmed is not null and v_site is not null and v_mail is not null
     and not (v_mail = any(v_free)) and not (v_site = any(v_platforms))
     and not exists (select 1 from unnest(v_platforms) d where v_site like '%.' || d)
     and (v_mail = v_site or v_site like '%.' || v_mail or v_mail like '%.' || v_site) then
    perform give_performer(p_performer, v_me);
    insert into performer_claims (performer_id, claimant, email, name, role, phone, message, status, auto_approved, decided_at)
      values (p_performer, v_me, v_email, trim(p_name), trim(p_role), nullif(trim(p_phone), ''), nullif(trim(p_message), ''), 'approved', true, now());
    return 'approved';
  end if;

  insert into performer_claims (performer_id, claimant, email, name, role, phone, message)
    values (p_performer, v_me, v_email, trim(p_name), trim(p_role), nullif(trim(p_phone), ''), nullif(trim(p_message), ''));
  select trim(both '"' from value::text) into v_inbox from app_settings where key = 'contact_inbox';
  perform notify_email(v_inbox, 'Performer claim to review: ' || v_perf.name,
    '<b>' || replace(trim(p_name), '<', '&lt;') || '</b> (' || replace(trim(p_role), '<', '&lt;') || ') wants to claim the performer profile <b>' || replace(v_perf.name, '<', '&lt;') || '</b>.<br>'
    || 'Email: ' || v_email || coalesce('<br>Phone: ' || replace(nullif(trim(p_phone), ''), '<', '&lt;'), '')
    || coalesce('<br>Artist website: ' || v_perf.website, '')
    || coalesce('<p style="white-space:pre-line;background:#F5F0E6;padding:12px;border-radius:8px">' || replace(nullif(trim(p_message), ''), '<', '&lt;') || '</p>', '')
    || '<p><a href="https://www.showici.com/admin/claims?kind=performer">Review in ShowIci admin</a></p>', v_email);
  return 'pending';
end $$;
revoke all on function public.claim_performer(uuid, text, text, text, text) from public, anon;
grant execute on function public.claim_performer(uuid, text, text, text, text) to authenticated;
