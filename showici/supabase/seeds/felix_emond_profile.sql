-- Félix Emond: performer page created by ShowIci from the Spotlight interview (Dec 2026).
-- Unclaimed (no owner): the artist can claim it from his profile page. Run after migration 011. Safe to run more than once.
-- Videos and show dates to add once the artist sends them.
insert into public.performers (id, owner, source, name, act_type, genres, base_city, location, members, languages, bio,
  website, instagram, facebook, tiktok, music_url, cover_path, published, available)
values ('3f3998c1-b6f6-4859-a6b2-6e742e2ee845', null, 'showici', 'Félix Emond', 'Stand-up comedy',
  array['Observational'], 'Trois-Rivières',
  st_makepoint(-72.5477, 46.3432)::geography, 1, array['Français'],
  'Humoriste de la nouvelle génération originaire de Trois-Rivières, Félix Emond fait de l''humour depuis l''âge de 18 ans. Cet « observateur comique » autodidacte écrit ses numéros avec son père et dit tout haut ce que les gens pensent tout bas. Il lance sa propre soirée d''humour dans sa ville et publie régulièrement des vidéos en ligne.',
  'https://linktr.ee/felixemond', 'https://www.instagram.com/felixemondhumoriste/', 'https://www.facebook.com/EmondLeFou',
  'https://www.tiktok.com/@felixemondhumoriste', 'https://www.youtube.com/channel/UCK4VLuy6q5DqwmXnU2CHD_A',
  '/spotlight/felix-emond-theatre.webp', true, true)
on conflict (id) do nothing;

insert into public.performer_photos (performer_id, storage_path, is_cover, position)
select '3f3998c1-b6f6-4859-a6b2-6e742e2ee845', v.path, v.cover, v.pos
from (values
  ('/spotlight/felix-emond-theatre.webp', true, 0),
  ('/spotlight/felix-emond-cabine.webp', false, 1),
  ('/spotlight/felix-emond-festival.webp', false, 2),
  ('/spotlight/felix-emond-jardin.webp', false, 3)
) as v(path, cover, pos)
where not exists (select 1 from public.performer_photos where performer_id = '3f3998c1-b6f6-4859-a6b2-6e742e2ee845');
