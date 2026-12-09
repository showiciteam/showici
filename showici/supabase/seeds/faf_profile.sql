-- Faf: performer page created by ShowIci from the Spotlight interview (Dec 2026).
-- Unclaimed (no owner): the artist can claim it from his profile page. Run after migration 011. Safe to run more than once.
-- Photos: portrait (courtesy of Faf), on stage (Ulysse Lachance-Landreville). Swap in the full-size originals when available.
insert into public.performers (id, owner, source, name, act_type, genres, repertoire, base_city, location, members, languages, bio,
  website, cover_path, published, available)
values ('c41ef800-163c-4676-b7c7-ea491f92cb61', null, 'showici', 'Faf', 'Stand-up comedy',
  array['One-liners'], 'Mature (18+)', 'Beauce',
  st_makepoint(-70.6697, 46.1188)::geography, 1, array['Français'],
  'Fier humoriste beauceron, Faf fait rayonner la scène humoristique alternative en région depuis près de 15 ans. Pionnier de la nouvelle vague d''humour noir, il enchaîne des one-liners intelligents et sans censure. Il a présenté plus de 100 fois son spectacle autoproduit Bientôt Cancellé, avec 10 000 billets vendus, et a joué en première partie de Mike Ward et de Jean-François Mercier. Il se produit partout au Québec.',
  'https://www.fafhumoriste.com', '/spotlight/faf-portrait.webp', true, true)
on conflict (id) do nothing;

insert into public.performer_photos (performer_id, storage_path, is_cover, position)
select 'c41ef800-163c-4676-b7c7-ea491f92cb61', v.path, v.cover, v.pos
from (values
  ('/spotlight/faf-portrait.webp', true, 0),
  ('/spotlight/faf-scene.webp', false, 1)
) as v(path, cover, pos)
where not exists (select 1 from public.performer_photos where performer_id = 'c41ef800-163c-4676-b7c7-ea491f92cb61');

-- Dec 9, 2026: full-size stage photo (Ulysse Lachance-Landreville) becomes the cover.
update public.performers set cover_path = '/spotlight/faf-scene.webp' where id = 'c41ef800-163c-4676-b7c7-ea491f92cb61';
update public.performer_photos set is_cover = (storage_path = '/spotlight/faf-scene.webp'),
  position = case when storage_path = '/spotlight/faf-scene.webp' then 0 else 1 end
where performer_id = 'c41ef800-163c-4676-b7c7-ea491f92cb61';
