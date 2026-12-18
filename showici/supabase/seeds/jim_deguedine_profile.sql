-- Jim Déguédine: performer page created by ShowIci from the Spotlight interview (Dec 2026). Consent signed Dec 5, 2026 (contact: François-Xavier Galiléo).
-- Unclaimed (no owner): the artist can claim it from his profile page. Run after migration 011. Safe to run more than once.
-- Base: one foot in Estrie, the other in Montérégie (confirmed Dec 16). Photos from his press page: stage photo by Marc-André Giguère (FestiVoix); portrait taken by an audience member (no credit).
insert into public.performers (id, owner, source, name, act_type, genres, repertoire, base_city, location, members, languages, bio,
  website, facebook, music_url, cover_path, published, available)
values ('397b6dea-4655-465e-9192-015efacdacf6', null, 'showici', 'Jim Déguédine', 'Solo musician',
  array['Rock', 'Folk / trad québécois'], 'Originals', 'Estrie / Montérégie',
  st_makepoint(-73.5181, 45.5312)::geography, 1, array['Français'],
  'One man slap band de folk funky, Jim Déguédine joue à lui seul la batterie (aux pieds), la basse, la guitare et la voix: l''union déjantée entre Primus et la chanson québécoise. Comparé par la critique à Fred Fortin, aux Colocs, à Charlebois et à RBO, il a partagé la scène avec Mononc'' Serge, Anonymus, Bloodshot Bill et Orloge Simard. Actif sur les scènes du Québec depuis 2006, il joue sur des instruments qu''il a fabriqués lui-même.',
  'https://jimdeguedine.wixsite.com/jimdeguedine', 'https://www.facebook.com/jimdeguedine/', 'https://jimdeguedine.bandcamp.com/',
  '/spotlight/jim-deguedine-scene.webp', true, true)
on conflict (id) do nothing;

insert into public.performer_photos (performer_id, storage_path, is_cover, position)
select '397b6dea-4655-465e-9192-015efacdacf6', v.path, v.cover, v.pos
from (values
  ('/spotlight/jim-deguedine-scene.webp', true, 0),
  ('/spotlight/jim-deguedine-portrait.webp', false, 1)
) as v(path, cover, pos)
where not exists (select 1 from public.performer_photos where performer_id = '397b6dea-4655-465e-9192-015efacdacf6');

insert into public.performer_videos (performer_id, youtube_url, title, featured, position)
select '397b6dea-4655-465e-9192-015efacdacf6', 'https://www.youtube.com/watch?v=HSslF4NZeBc', 'Gertrand Gingras', true, 0
where not exists (select 1 from public.performer_videos where performer_id = '397b6dea-4655-465e-9192-015efacdacf6');

-- Contact we corresponded with during the interview: a claim from this email is approved automatically.
insert into public.performer_contacts (performer_id, email, note)
values ('397b6dea-4655-465e-9192-015efacdacf6', 'jimdeguedine@gmail.com', 'Jim Déguédine, Spotlight interview')
on conflict (performer_id) do nothing;
