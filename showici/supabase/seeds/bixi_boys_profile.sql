-- Bixi Boys: performer page created by ShowIci from the Spotlight interview kit (Dec 2026). Consent signed by Alexandre Boccardi.
-- Unclaimed (no owner): the band can claim it from its profile page. Run after migration 011. Safe to run more than once.
-- Photos: Rose-Anne Farley. EP launch confirmed for Jan 22, 2027 (Casa del Popolo).
insert into public.performers (id, owner, source, name, act_type, genres, repertoire, base_city, location, members, languages, bio,
  website, instagram, facebook, tiktok, music_url, cover_path, published, available)
values ('6785f1ff-fa05-437b-ad31-c67679b0aa84', null, 'showici', 'Bixi Boys', 'Duo',
  array['Pop', 'Rock'], 'Originals', 'Montréal',
  st_makepoint(-73.5673, 45.5017)::geography, 2, array['Français'],
  'Bixi Boys est un duo québécois de pop à saveur post-punk formé d''Alexandre Boccardi et de Julien Landry. Après plus de 10 ans à jouer ensemble sur les scènes de Québec puis de Montréal, ils se consacrent à leurs propres chansons. Empruntant au rock psychédélique, au jangle pop, à l''alt rock et au post-punk, leurs chansons offrent des textes émotionnellement vifs et des mélodies accrocheuses. Leur premier EP, Gazon, paraît en janvier 2027.',
  'https://bixiboys.bandcamp.com/', 'https://www.instagram.com/bixiboys', 'https://www.facebook.com/BixiBoys',
  'https://www.tiktok.com/@bixib0ys', 'https://open.spotify.com/artist/5YB8nQbaCBRR9tw4qbuT9e',
  '/spotlight/bixi-boys-le-ciel.webp', true, true)
on conflict (id) do nothing;

insert into public.performer_photos (performer_id, storage_path, is_cover, position)
select '6785f1ff-fa05-437b-ad31-c67679b0aa84', v.path, v.cover, v.pos
from (values
  ('/spotlight/bixi-boys-le-ciel.webp', true, 0),
  ('/spotlight/bixi-boys-officielle.webp', false, 1),
  ('/spotlight/bixi-boys-groupe.webp', false, 2)
) as v(path, cover, pos)
where not exists (select 1 from public.performer_photos where performer_id = '6785f1ff-fa05-437b-ad31-c67679b0aa84');

-- Band logo in the round profile image.
update public.performers set logo_path = '/spotlight/bixi-boys-logo.webp' where id = '6785f1ff-fa05-437b-ad31-c67679b0aa84';
