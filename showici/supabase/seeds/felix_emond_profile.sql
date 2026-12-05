-- Félix Emond: performer page created by ShowIci from the Spotlight interview (Dec 2026).
-- Unclaimed (no owner): the artist can claim it from his profile page. Run after migration 011. Safe to run more than once.
-- Show dates to add once the artist sends them. No direct email or Linktree on the page: visitors contact him through ShowIci.
insert into public.performers (id, owner, source, name, act_type, genres, base_city, location, members, languages, bio,
  website, instagram, facebook, tiktok, music_url, cover_path, published, available)
values ('3f3998c1-b6f6-4859-a6b2-6e742e2ee845', null, 'showici', 'Félix Emond', 'Stand-up comedy',
  array['Observational'], 'Trois-Rivières',
  st_makepoint(-72.5477, 46.3432)::geography, 1, array['Français'],
  'Humoriste de la nouvelle génération originaire de Trois-Rivières, Félix Emond fait de l''humour depuis l''âge de 18 ans. Cet « observateur comique » autodidacte écrit ses numéros avec son père et dit tout haut ce que les gens pensent tout bas. Il lance sa propre soirée d''humour dans sa ville et publie régulièrement des vidéos en ligne.',
  null, 'https://www.instagram.com/felixemondhumoriste/', 'https://www.facebook.com/EmondLeFou',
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

insert into public.performer_videos (performer_id, youtube_url, title, featured, position)
select '3f3998c1-b6f6-4859-a6b2-6e742e2ee845', v.url, v.title, v.featured, v.pos
from (values
  ('https://www.youtube.com/watch?v=ULHZtf5g4P8', 'Premier 20 minutes de stand-up', true, 0),
  ('https://www.youtube.com/watch?v=d7x_Fowhz9U', 'La jupe', false, 1),
  ('https://www.youtube.com/watch?v=vRjcttTnnv0', 'L''appartement', false, 2),
  ('https://www.youtube.com/watch?v=bfSvrr_LKvA', 'Le poisson rouge (Gong Show, Trois-Rivières)', false, 3)
) as v(url, title, featured, pos)
where not exists (select 1 from public.performer_videos where performer_id = '3f3998c1-b6f6-4859-a6b2-6e742e2ee845');

-- Dec 5, 2026: Linktree removed from the live row (it exposes his direct email).
update public.performers set website = null where id = '3f3998c1-b6f6-4859-a6b2-6e742e2ee845' and website = 'https://linktr.ee/felixemond';

-- Dec 5, 2026: bio updated with the artist's answers (open mic, travels anywhere, corporate events, own equipment).
update public.performers set bio = 'Humoriste de la nouvelle génération originaire de Trois-Rivières, Félix Emond fait de l''humour depuis l''âge de 18 ans. Cet « observateur comique » autodidacte dit tout haut ce que les gens pensent tout bas. Il anime L''Open mic du District Golf à Trois-Rivières et se déplace partout pour des soirées d''humour et des événements corporatifs, avec son propre matériel (prix à discuter).'
where id = '3f3998c1-b6f6-4859-a6b2-6e742e2ee845';
