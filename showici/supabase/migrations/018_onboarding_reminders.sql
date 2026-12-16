-- Daily onboarding reminders (sent in French, from notifications@showici.com, replies to info@showici.com).
--   * 'profile': confirmed artists/venues who haven't created (or claimed) anything yet
--       -> "create your profile / add your venue, or claim it" (from ~1 day after sign-up, every 3 days, at most 3).
--   * 'confirm': people who signed up but never confirmed their email
--       -> link to showici.com/login?confirm=1 where they get a fresh confirmation link (every 2 days, at most 3).
-- Only accounts from the last 30 days are reminded. Every email sent is logged in reminder_log.
-- Runs every day at 10:00 (Québec time) with pg_cron.

create table if not exists public.reminder_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users on delete cascade,
  kind text not null check (kind in ('profile', 'confirm')),
  sent_at timestamptz not null default now()
);
create index if not exists reminder_log_user on public.reminder_log (user_id, kind, sent_at);
alter table public.reminder_log enable row level security;
drop policy if exists "admin reads reminders" on public.reminder_log;
create policy "admin reads reminders" on public.reminder_log for select using (public.is_admin());
revoke insert, update, delete on public.reminder_log from anon, authenticated;

-- The branded email around a reminder's text.
create or replace function public.reminder_email_html(p_body text, p_button_label text, p_button_url text)
returns text language sql immutable as $$
  select
    '<div style="background:#f4f4f2;padding:24px 0;font-family:Arial,Helvetica,sans-serif">'
    || '<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:10px;overflow:hidden">'
    || '<div style="background:#0B0B0D;padding:18px 24px"><img src="https://www.showici.com/logo-light.png" alt="ShowIci" height="44" style="display:block;height:44px"></div>'
    || '<div style="padding:26px 28px;color:#191919;font-size:16px;line-height:1.55">' || p_body
    || '<p style="margin:28px 0"><a href="' || p_button_url || '" style="background:#D7141F;color:#ffffff;text-decoration:none;font-weight:bold;padding:13px 24px;border-radius:8px;display:inline-block">' || p_button_label || '</a></p>'
    || '<p>Une question? Répondez simplement à ce courriel.</p>'
    || '<p>À bientôt sur la scène d''ici,<br>L''équipe ShowIci</p></div>'
    || '<div style="padding:16px 28px;border-top:1px solid #eeeeee;color:#777777;font-size:12px;line-height:1.5">'
    || 'ShowIci ne vous demandera jamais votre mot de passe ni un paiement par courriel.<br>ShowIci, Montréal (Québec) H2T 1C2</div>'
    || '</div></div>';
$$;

-- Sends the reminders that are due. Pass p_users to remind specific people right away (ignores the timing rules).
-- Returns who got what. p_dry = true only lists them, without sending.
create or replace function public.send_onboarding_reminders(p_users uuid[] default null, p_dry boolean default false)
returns table (user_id uuid, kind text, display_name text, role text)
language plpgsql security definer set search_path = public, extensions as $$
#variable_conflict use_column
declare
  r record;
  v_key text;
  v_first text;
  v_subject text;
  v_html text;
begin
  if auth.uid() is not null and not public.is_admin() then raise exception 'Admins only.'; end if;
  select decrypted_secret into v_key from vault.decrypted_secrets where name = 'resend_api_key' limit 1;

  for r in
    with base as (
      select u.id, u.email, u.created_at, u.email_confirmed_at, pr.display_name, pr.role,
        case when u.email_confirmed_at is null then 'confirm' else 'profile' end as kind
      from auth.users u
      join profiles pr on pr.id = u.id
      where pr.role in ('performer', 'venue')
        and u.created_at > now() - interval '30 days'
        and (p_users is null or u.id = any (p_users))
    ),
    needs as (
      select b.* from base b
      where b.kind = 'confirm'
         or (b.role = 'performer'
             and not exists (select 1 from performers p where p.owner = b.id)
             and not exists (select 1 from performer_claims c where c.claimant = b.id and c.status <> 'rejected'))
         or (b.role = 'venue'
             and not exists (select 1 from venues v where v.owner = b.id)
             and not exists (select 1 from venue_claims c where c.claimant = b.id and c.status <> 'rejected'))
    )
    select n.*,
      (select count(*) from reminder_log l where l.user_id = n.id and l.kind = n.kind) as sent_count,
      (select max(sent_at) from reminder_log l where l.user_id = n.id and l.kind = n.kind) as last_sent
    from needs n
  loop
    if p_users is null then
      continue when r.created_at > now() - interval '20 hours';
      continue when r.sent_count >= 3;
      continue when r.last_sent is not null and r.last_sent > now() - case when r.kind = 'confirm' then interval '2 days' else interval '3 days' end;
    end if;

    user_id := r.id; kind := r.kind; display_name := r.display_name; role := r.role;
    if not p_dry and v_key is not null then
      v_first := initcap(split_part(trim(coalesce(r.display_name, '')), ' ', 1));
      v_first := replace(replace(replace(v_first, '&', '&amp;'), '<', '&lt;'), '>', '&gt;');
      if r.kind = 'confirm' then
        v_subject := 'Confirmez votre courriel pour activer votre compte ShowIci';
        v_html := public.reminder_email_html(
          '<p>Bonjour ' || v_first || ',</p>'
          || '<p>Merci de vous être inscrit sur ShowIci! Il ne reste qu''une étape: confirmer votre adresse courriel.</p>'
          || '<p>Le premier lien de confirmation a peut-être expiré. Cliquez ci-dessous pour en recevoir un nouveau, puis cliquez sur le lien dans votre boîte de réception (vérifiez aussi les courriels indésirables).</p>'
          || '<p>Une fois votre courriel confirmé, vous pourrez '
          || case when r.role = 'venue' then 'inscrire votre salle ou la revendiquer si elle est déjà sur ShowIci.' else 'créer votre profil d''artiste ou le revendiquer s''il est déjà sur ShowIci.' end || '</p>',
          'Recevoir un nouveau lien', 'https://www.showici.com/login?confirm=1#confirm');
      elsif r.role = 'venue' then
        v_subject := 'Bienvenue sur ShowIci! Votre salle vous attend';
        v_html := public.reminder_email_html(
          '<p>Bonjour ' || v_first || ',</p>'
          || '<p>Bienvenue sur ShowIci! Votre compte est bien confirmé. Il ne reste qu''une étape pour que les artistes et le public découvrent votre salle: l''inscrire.</p>'
          || '<p><strong>Votre salle est déjà sur ShowIci?</strong> Cherchez-la dans <a href="https://www.showici.com/venues" style="color:#D7141F">la liste des salles</a> et cliquez sur «Revendiquer cette salle».</p>'
          || '<p>Ça prend environ 5 minutes: quelques photos, vos soirées de spectacles et ce que vous recherchez comme artistes.</p>',
          'Inscrire ma salle', 'https://www.showici.com/register/venue');
      else
        v_subject := 'Bienvenue sur ShowIci! Votre profil vous attend';
        v_html := public.reminder_email_html(
          '<p>Bonjour ' || v_first || ',</p>'
          || '<p>Bienvenue sur ShowIci! Votre compte est bien confirmé. Il ne reste qu''une étape pour que les salles et le public puissent vous découvrir: créer votre profil d''artiste.</p>'
          || '<p><strong>Votre profil est déjà sur ShowIci?</strong> Cherchez-le dans <a href="https://www.showici.com/performers" style="color:#D7141F">la liste des artistes</a> et cliquez sur «Revendiquer ce profil».</p>'
          || '<p>Ça prend environ 5 minutes: une photo, une courte description, votre style et vos liens.</p>',
          'Créer mon profil', 'https://www.showici.com/register/performer');
      end if;

      perform net.http_post(
        url := 'https://api.resend.com/emails',
        headers := jsonb_build_object('Authorization', 'Bearer ' || v_key, 'Content-Type', 'application/json'),
        body := jsonb_build_object(
          'from', 'ShowIci <notifications@showici.com>',
          'reply_to', 'info@showici.com',
          'to', jsonb_build_array(r.email),
          'subject', v_subject,
          'html', v_html)
      );
      insert into reminder_log (user_id, kind) values (r.id, r.kind);
    end if;
    return next;
  end loop;
end $$;
revoke all on function public.send_onboarding_reminders(uuid[], boolean) from public, anon, authenticated;

-- Every day at 10:00 Québec time (15:00 UTC in winter, 14:00 UTC in summer: we keep 15:00 UTC).
create extension if not exists pg_cron;
select cron.unschedule('onboarding-reminders') where exists (select 1 from cron.job where jobname = 'onboarding-reminders');
select cron.schedule('onboarding-reminders', '0 15 * * *', 'select count(*) from public.send_onboarding_reminders()');
