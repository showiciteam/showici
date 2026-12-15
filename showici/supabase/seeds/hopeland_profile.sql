-- HOPELΛND: performer page created by ShowIci from the Spotlight interview (Dec 2026). Approved by Thomas Archambault on Dec 15.
-- Unclaimed (no owner): the band can claim it from its profile page. Safe to run more than once.
-- Band photo: Don Cartel Studio (@doncartelstudio). Album cover: design by Thomas Archambault.
insert into public.performers (id, owner, source, name, act_type, genres, repertoire, base_city, location, members, languages, bio,
  website, instagram, facebook, tiktok, music_url, cover_path, published, available)
values ('a63304e2-dbf7-476e-8e09-980fc3e2ce20', null, 'showici', 'HOPELΛND', 'Band',
  array['Rock', 'Pop-punk'], 'Originals', 'Montréal',
  st_makepoint(-73.5673, 45.5017)::geography, 4, array['Français', 'English'],
  'Groupe montréalais de rock alternatif et de pop-punk aux influences des années 2000, né du parcours solo de l''auteur-compositeur-interprète Thomas Archambault. Des refrains fédérateurs, des textes introspectifs et une musique portée par l''espoir, le courage et la résilience. Album Lost & Found paru en novembre 2026.',
  'https://www.hopelandmusic.com', 'https://www.instagram.com/hopelandmusic/', 'https://www.facebook.com/iamhopeland',
  'https://www.tiktok.com/@hopelandmusic', 'https://open.spotify.com/artist/4dmiRj3hMAtdpiUTZ6s8zD',
  '/spotlight/hopeland-groupe.webp', true, true)
on conflict (id) do nothing;

insert into public.performer_photos (performer_id, storage_path, is_cover, position)
select 'a63304e2-dbf7-476e-8e09-980fc3e2ce20', v.path, v.cover, v.pos
from (values
  ('/spotlight/hopeland-groupe.webp', true, 0),
  ('/spotlight/hopeland-lost-and-found.webp', false, 1)
) as v(path, cover, pos)
where not exists (select 1 from public.performer_photos where performer_id = 'a63304e2-dbf7-476e-8e09-980fc3e2ce20');

insert into public.performer_videos (performer_id, youtube_url, title, featured, position)
select 'a63304e2-dbf7-476e-8e09-980fc3e2ce20', v.url, v.title, v.featured, v.pos
from (values
  ('https://www.youtube.com/watch?v=kWuy4VpFhgo', 'HOPELΛND – Say Goodbye, live à La Cale (Montréal)', true, 0),
  ('https://www.youtube.com/watch?v=Z0YE3YawoKI', 'HOPELΛND – HUMΛN', false, 1)
) as v(url, title, featured, pos)
where not exists (select 1 from public.performer_videos where performer_id = 'a63304e2-dbf7-476e-8e09-980fc3e2ce20');

-- Contact we corresponded with during the interview: a claim from this email is approved automatically.
insert into public.performer_contacts (performer_id, email, note)
values ('a63304e2-dbf7-476e-8e09-980fc3e2ce20', 'tomarchambault44@gmail.com', 'Thomas Archambault, Spotlight interview')
on conflict (performer_id) do nothing;
