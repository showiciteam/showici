-- Albino: performer page created by ShowIci from the Spotlight interview (Nov 2026).
-- Unclaimed (no owner): the band can claim it from its profile page. Run after migration 011. Safe to run more than once.
-- YouTube videos to add once the band sends them.
insert into public.performers (id, owner, source, name, act_type, genres, repertoire, base_city, location, members, bio,
  website, instagram, facebook, music_url, cover_path, published, available)
values ('5bc3d12d-1a48-483b-bdc7-1caf57cb5ba8', null, 'showici', 'Albino', 'Band',
  array['Rock'], 'Originals', 'Montréal',
  st_makepoint(-73.5673, 45.5017)::geography, 4,
  'Albino is a Montréal rock band that first came together in 2011 and played across Montréal, Ottawa and everywhere in between. After a ten-year break, the band reunited in 2026 and signed a one-album deal with Rexius Records. Now a four-piece, with Ray Silver on bass and Snow Black on lead guitar, Albino writes and plays original rock. The album comes out on February 26, 2027, with a launch show at Turbo Haus the next night.',
  'https://www.albino-909.com', 'https://www.instagram.com/albinoproject909', 'https://facebook.com/albinoproject909',
  'https://open.spotify.com/artist/6HRRyXuifG6Ow7AZBpu2Xt', '/spotlight/albino-cafe-ligne-verte.webp', true, true)
on conflict (id) do nothing;

insert into public.performer_photos (performer_id, storage_path, is_cover, position)
select '5bc3d12d-1a48-483b-bdc7-1caf57cb5ba8', v.path, v.cover, v.pos
from (values
  ('/spotlight/albino-cafe-ligne-verte.webp', true, 0),
  ('/spotlight/albino-band.webp', false, 1),
  ('/spotlight/albino-studio-drums.webp', false, 2),
  ('/spotlight/albino-live.webp', false, 3),
  ('/spotlight/albino-stairs.webp', false, 4),
  ('/spotlight/albino-studio-910-2011.webp', false, 5)
) as v(path, cover, pos)
where not exists (select 1 from public.performer_photos where performer_id = '5bc3d12d-1a48-483b-bdc7-1caf57cb5ba8');
