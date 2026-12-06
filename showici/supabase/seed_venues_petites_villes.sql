-- ShowIci: venues in smaller Québec towns that had no ShowIci venue yet (Cowansville, La Tuque, Pont-Rouge, Saint-Gabriel (Brandon), Disraeli, L'Isle-aux-Coudres). Public sources (venue and town sites, regional tourism listings, La Vitrine); geocoding © OpenStreetMap contributors.
insert into public.venues (name, type, street, area, city, postal_code, location, description, books, genres, website, phone, source, source_ref, published, owner)
select v.* from (values
('Espace Diffusion','Event hall','331 Chemin Brosseau',null,'Cowansville','J2K 0B4',st_setsrid(st_makepoint(-72.78077,45.22526),4326)::geography,'Performance hall in Cowansville (formerly the Théâtre des Tournesols), presenting music, humour and theatre in Brome-Missisquoi.

Salle de spectacle de Cowansville (anciennement le Théâtre des Tournesols) qui présente musique, humour et théâtre en Brome-Missisquoi.',array['Bands','Solo / duo','Stand-up comedy']::text[],array['pop','folk','Québec francophone']::text[],'https://www.espacediffusion.ca',null,'showici','showici:espace-diffusion-cowansville',true,null::uuid),
('Complexe culturel Félix-Leclerc','Event hall','725 Boulevard Ducharme',null,'La Tuque','G9X 3B4',st_setsrid(st_makepoint(-72.78525,47.43376),4326)::geography,'La Tuque''s performing arts centre, run by Culture La Tuque, with a full season of touring music, humour and theatre.

Le complexe culturel de La Tuque, géré par Culture La Tuque, avec une saison complète de chanson, d''humour et de théâtre en tournée.',array['Bands','Solo / duo','Stand-up comedy']::text[],array['pop','rock','Québec francophone']::text[],'https://culturelatuque.com','819 523-2600','showici','showici:complexe-culturel-felix-leclerc-la-tuque',true,null),
('Moulin Marcoux','Event hall','1 Boulevard Notre-Dame',null,'Pont-Rouge','G3H 3K4',st_setsrid(st_makepoint(-71.69922,46.75631),4326)::geography,'Historic mill turned performance hall and maison de la culture in Pont-Rouge, booking Québec bands and songwriters.

Moulin historique devenu salle de spectacle et maison de la culture à Pont-Rouge, qui accueille groupes et auteurs-compositeurs québécois.',array['Bands','Solo / duo']::text[],array['folk','rock','Québec francophone']::text[],'https://moulinmarcoux.com',null,'showici','showici:moulin-marcoux-pont-rouge',true,null),
('Salle Jean-Coutu (Centre sportif et culturel de Brandon)','Event hall','155 Rue Saint-Gabriel',null,'Saint-Gabriel','J0K 2N0',st_setsrid(st_makepoint(-73.37818,46.29032),4326)::geography,'Cabaret-style hall in the Centre sportif et culturel de Brandon, with a yearly season of Québec song and humour.

Salle de style cabaret au Centre sportif et culturel de Brandon, avec une saison annuelle de chanson québécoise et d''humour.',array['Solo / duo','Bands','Stand-up comedy']::text[],array['pop','folk','Québec francophone']::text[],'https://www.spectaclestgabriel.org',null,'showici','showici:salle-jean-coutu-saint-gabriel',true,null),
('Cabaret des arts','Event hall','310 Rue Laurier',null,'Disraeli','G0N 1E0',st_setsrid(st_makepoint(-71.359,45.90413),4326)::geography,'Small cabaret hall in Disraeli where the town''s cultural committee presents a season of Québec music and shows.

Petite salle cabaret à Disraeli où le comité culturel de la ville présente une saison de musique québécoise et de spectacles.',array['Solo / duo','Bands']::text[],array['folk','country','Québec francophone']::text[],null,'418 449-2771','showici','showici:cabaret-des-arts-disraeli',true,null),
('Havre musical de l''Islet','Event hall','71 Chemin de l''Islet',null,'L''Isle-aux-Coudres','G0A 1X0',st_setsrid(st_makepoint(-70.43046,47.37015),4326)::geography,'Hotel and concert venue on Isle-aux-Coudres, with weekly concerts from spring to fall, including a jazz series.

Hôtel et lieu de concerts à L''Isle-aux-Coudres, avec des concerts chaque semaine du printemps à l''automne, dont une série jazz.',array['Solo / duo','Bands']::text[],array['jazz','folk','Québec francophone']::text[],'https://havremusicaldelislet.ca','418 438-2423','showici','showici:havre-musical-de-l-islet-isle-aux-coudres',true,null)
) as v(name, type, street, area, city, postal_code, location, description, books, genres, website, phone, source, source_ref, published, owner)
where not exists (select 1 from public.venues x where x.source_ref = v.source_ref or lower(x.name) = lower(v.name));
