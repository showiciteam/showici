-- David Jomphe: performer page created by ShowIci from the Soirées Fantastiques interview (Dec 2026).
-- Unclaimed (no owner): the artist can claim it from his profile page. Run after migration 011. Safe to run more than once.
-- Photos: Georges Dutil (salut final), Guy Charbonneau (scene). Videos to add once he sends them.
insert into public.performers (id, owner, source, name, act_type, genres, repertoire, base_city, location, members, languages, bio,
  website, instagram, facebook, cover_path, published, available)
values ('64f125a7-a640-4447-89c2-2fce59491c68', null, 'showici', 'David Jomphe', 'Magician',
  array['Close-up / strolling', 'Stage magic', 'Mentalism', 'Comedy magic'], 'Adults', 'Montréal',
  st_makepoint(-73.5673, 45.5017)::geography, 1, array['Français', 'English'],
  'Magicien et producteur des Soirées Fantastiques, David Jomphe est hautboïste de formation, diplômé du Conservatoire de musique de Montréal et de l''Université de Montréal. Spécialiste des pièces de monnaie en magie de proximité et du mentalisme sur scène, il a un style complètement loufoque: il aime rire de lui-même, exagérer et mentir avec aplomb. Il se produit en français et en anglais pour des événements privés et corporatifs.',
  'https://djmagicien.com', 'https://www.instagram.com/djmagicien/', 'https://www.facebook.com/djmagicien',
  '/spotlight/david-jomphe-salut-final.webp', true, true)
on conflict (id) do nothing;

insert into public.performer_photos (performer_id, storage_path, is_cover, position)
select '64f125a7-a640-4447-89c2-2fce59491c68', v.path, v.cover, v.pos
from (values
  ('/spotlight/david-jomphe-salut-final.webp', true, 0),
  ('/spotlight/david-jomphe-scene.webp', false, 1)
) as v(path, cover, pos)
where not exists (select 1 from public.performer_photos where performer_id = '64f125a7-a640-4447-89c2-2fce59491c68');
