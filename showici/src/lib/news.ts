import type { Lang } from "./lang";
import type { Tone } from "./types";

export interface NewsArticleText {
  category: string;
  title: string;
  /** Title shown in search results and link previews. */
  seoTitle: string;
  /** Meta description. */
  description: string;
  dek: string;
  date: string;
  read: string;
  /** Byline, e.g. "The ShowIci team". */
  author: string;
  keywords: string[];
  /** Description of the article picture, for screen readers. */
  imageAlt?: string;
  /** Caption under the article picture, with the photo credit. */
  imageCaption?: string;
  /** A section can end with a photo (alt text + caption with credit). */
  sections: { heading?: string; paragraphs: string[]; photo?: { src: string; alt: string; caption: string } }[];
  tagline: string;
}

export interface NewsArticle extends Record<Lang, NewsArticleText> {
  slug: string;
  /** ISO date, for search engines and the sitemap. */
  published: string;
  tone: Tone;
  /** Article picture in /public, also used for link previews. */
  image?: string;
}

/** Published News articles, newest first. Each one lives at /news/<slug> (French) and /en/news/<slug> (English). */
export const NEWS_ARTICLES: NewsArticle[] = [
  {
    slug: "spectacles-quebec-janvier-2027",
    published: "2026-12-22",
    tone: "ph-1",
    image: "/images/spectacles-quebec-janvier-2027.webp",
    fr: {
      category: "Agenda",
      title: "De Montréal à Gaspé: musique et spectacles partout au Québec en janvier 2027",
      seoTitle: "Spectacles au Québec en janvier 2027: de Montréal à Gaspé",
      description: "Igloofest, Nuits Blanches à Bromont, YétiFest, Voïvod avec l’OSSLSJ, Fred Pellerin, Koriass, Matt Lang et plus: les spectacles à voir partout au Québec en janvier 2027, région par région.",
      dek: "En janvier, au Québec, il fait froid. Tout le monde le sait. Ce qu’on sait moins, c’est à quel point ça bouge. Des DJ jouent sur les quais gelés et au pied des pentes, les violons remplissent les salles communautaires et les groupes du coin prennent d’assaut les parcs. Du Vieux-Port de Montréal à Gaspé, en passant par Baie-Comeau et Rouyn-Noranda, voici qui monte sur scène ce mois-ci, des grosses pointures aux perles de nos régions.",
      date: "22 décembre 2026",
      read: "7 min de lecture",
      author: "L’équipe ShowIci",
      imageAlt: "Affiche ShowIci: spectacles au Québec en janvier 2027, de Montréal à Gaspé",
      keywords: ["spectacles janvier 2027", "sorties Québec janvier", "Igloofest 2027", "Nuits Blanches Bromont", "YétiFest Valleyfield", "Voïvod OSSLSJ", "spectacles en région", "musique au Québec"],
      sections: [
        {
          heading: "Montréal: danser sur la glace",
          paragraphs: [
            "Igloofest (14 janvier au 6 février). Pendant 12 soirées, des milliers de personnes dansent dehors au quai Jacques-Cartier, dans le Vieux-Port. KAYTRANADA ouvre le festival dans sa ville natale, et des noms montréalais comme Tiga, Lia Plutonic, Isla Den, TDJ et Lou Phelps partagent l’affiche avec Fatboy Slim et deadmau5. Le 21 janvier, arrivez de bonne heure: Lia Plutonic joue à 19 h 30 et Tiga à 20 h 30, avant que Fatboy Slim prenne le relais à 21 h 30.",
            "Igloofête (16, 23 et 30 janvier). Pas trop couche-tard? Ces samedis, de 13 h à 17 h, le Vieux-Port se transforme en party gratuit en plein après-midi, avec des DJ aux platines, des bagels chauds et des jeux géants. La programmation des DJ reste à confirmer.",
          ],
        },
        {
          heading: "Cantons-de-l’Est: des DJ sur les pentes",
          paragraphs: [
            "Nuits Blanches à Bromont (2, 9 et 23 janvier). Ces soirs-là, on skie à Bromont jusqu’à 1 h du matin, et le party vous suit jusqu’en bas. Un DJ fait danser le bas des pentes de 18 h à 23 h, et un chanteur réchauffe l’ambiance au Bistro-bar La Débarque. Le 16 janvier, comment debord ouvre pour Les Louanges lors d’un spectacle après-ski extérieur, dès 19 h 30. Les jeudis, les Jeudis Shows donnent la scène à des artistes de la relève: Arnaud Emar (14 janvier), Thomas Ariell (21 janvier) et William Gravel (28 janvier).",
          ],
        },
        {
          heading: "Laurentides: l’après-ski à Tremblant",
          paragraphs: [
            "BLK WinterFest: Afro Ski + Après (31 janvier). Le plus grand festival d’hiver afro au Québec lance sa 5e édition à Tremblant. Organisée par le collectif montréalais Routes to Rootz, la journée commence par du ski et de la planche à neige, et se termine par un party après-ski avec des DJ en direct. C’est réservé aux adultes: une belle sortie entre amis.",
          ],
        },
        {
          heading: "Montérégie: un yéti et du bon vieux rock",
          paragraphs: [
            "YétiFest (30 et 31 janvier). Le festival d’hiver gratuit de Salaberry-de-Valleyfield s’installe au parc Delpha-Sauvé pour sa 8e édition. Le samedi, Les Broken Hearts jouent dès midi, un DJ prend le relais en après-midi et Rock & Roll Parade monte sur scène à 18 h 30. Après le spectacle de drones, le DJ continue jusqu’à 21 h. Le dimanche, les percussionnistes de Kumpa’nia animent un atelier, puis donnent un spectacle. C’est gratuit, c’est dehors et c’est assez bruyant pour oublier le froid. Amenez les enfants!",
          ],
        },
        {
          heading: "Saguenay–Lac-Saint-Jean: le retour au bercail",
          paragraphs: [
            "Voïvod avec l’Orchestre symphonique du Saguenay–Lac-Saint-Jean (30 janvier). Voïvod est né à Jonquière en 1982 et a fait le tour du monde avec son métal de science-fiction. Le groupe revient maintenant à la maison pour jouer avec l’orchestre de sa région, au Théâtre du Palais municipal de La Baie. Des légendes d’ici et des musiciens d’ici, réunis sur la même scène.",
          ],
        },
        {
          heading: "Ville de Québec: apprendre à danser en une soirée",
          paragraphs: [
            "Veillée de danse traditionnelle (23 janvier). Une fois par mois, le Centre Jean-Guy-Drolet se transforme en gros party de cuisine. Benoît Bourque est au câll pendant que Paul Marchand (guitare), Daniel Lemieux (violon) et Stéphane Landry (accordéon) jouent. Il y a un cours pour débutants à 19 h 30, vous pouvez venir seul et c’est gratuit pour les 11 ans et moins.",
          ],
        },
        {
          heading: "Sur scène en région",
          paragraphs: [
            "Plusieurs des plus belles soirées de janvier se passent dans les salles de nos régions, loin des grands centres.",
            "Laurentides: Souldia à Saint-Jérôme (15 janvier). Le rappeur présente son spectacle Monstre au Théâtre Gilles-Vigneault. Si vous connaissez le rap québécois seulement par la radio, c’est le soir pour l’entendre en vrai, fort et près de chez vous.",
            "Outaouais: Fred Pellerin à Gatineau (17 janvier). Le conteur et chanteur bien-aimé de Saint-Élie-de-Caxton monte sur la scène de la Salle Odyssée. Personne ne raconte une histoire comme lui, et on ressort avec l’impression d’avoir grandi dans son village. Une représentation ajoutée à 15 h en fait une belle sortie du dimanche.",
            "Bas-Saint-Laurent: Koriass à Rimouski (21 janvier). Le rappeur s’arrête à Rimouski avec sa tournée Sept ans de malheur, présentée par Spect’Art Rimouski. C’est un spectacle debout à l’Espace Scène debout: arrivez de bonne heure si vous voulez être en avant.",
            "Lanaudière: Dominique Fils-Aimé à Joliette (22 janvier). La chanteuse jazz et soul présente The Sunshine Tour au Centre culturel Desjardins. Sa voix peut faire taire une salle pleine, et c’est la façon la plus chaleureuse de passer un vendredi soir de janvier.",
            "Côte-Nord: FLIP Fabrique à Baie-Comeau (22 janvier). La compagnie de cirque de Québec présente Rattrape-moi, son spectacle du 15e anniversaire, plein d’acrobaties et de jonglerie, au Centre des arts de Baie-Comeau.",
            "Chaudière-Appalaches: Stephen Barry Band à Lévis (22 janvier). Un des grands groupes de blues au Québec célèbre ses 50 ans de scène et joue son nouvel album à L’Anglicane. Cinquante ans, c’est rare, et l’entendre dans une petite église transformée en salle de spectacle, c’est une chance qui ne se représentera peut-être pas.",
            "Centre-du-Québec: Matt Lang à Victoriaville (23 janvier). Le chanteur country présente son spectacle Ain’t That Bad au Carré 150. Si vous aimez le country qui fesse et les refrains qu’on chante à tue-tête, c’est votre samedi soir.",
            "Gaspésie: Jonny Arsenault à Gaspé (23 janvier). Le Gaspésien Jonny Arsenault lance la série de chansons d’hiver à Gaspé avec Les aurores, un spectacle qui se promène entre le rock, le folk et le blues.",
            "Mauricie: Viviane Audet à Shawinigan (24 janvier). Du piano, de la musique et des histoires sur Maria, son village natal, dans un spectacle intitulé Le piano et le torrent. Un doux dimanche après-midi, pour tous ceux qui aiment les chansons qui ont une histoire.",
            "Abitibi-Témiscamingue: Mélodies nomades à Rouyn-Noranda (26 janvier). Jeunesses Musicales Canada, qui fait tourner de jeunes musiciens classiques, présente CordaVox Duo dans des œuvres de Ravel, Britten et Evangelista au Théâtre du cuivre. Une belle occasion d’entendre la relève classique de près, un mardi soir où la ville est tranquille.",
          ],
        },
        {
          heading: "Pourquoi c’est important",
          paragraphs: [
            "L’hiver garde les scènes au chaud. Il donne aux musiciens, aux DJ, aux calleurs et aux artistes de cirque d’ici un endroit où jouer, à une période de l’année où les contrats sont rares. Et il nous donne, à nous, une raison de décoller du divan. Quand vous achetez un billet ou que vous arrivez tôt pour la première partie, vous ne faites pas juste vous amuser: vous aidez un artiste à décrocher son prochain contrat.",
          ],
        },
        {
          heading: "En bref",
          paragraphs: [
            "Igloofest: du 14 janvier au 6 février · quai Jacques-Cartier, Vieux-Port de Montréal · KAYTRANADA, Tiga, Fatboy Slim, deadmau5, Lia Plutonic, Isla Den, TDJ, Lou Phelps et plus · à partir de 49 $ plus taxes · 18 ans et plus en janvier · le 22 janvier avec KETTAMA affiche complet · [Billets](https://igloofest.ca/fr/passes-et-billets)",
            "Igloofête: 16, 23 et 30 janvier, de 13 h à 17 h · Vieux-Port de Montréal · DJ (programmation à venir) · gratuit · [Programmation](https://igloofest.ca/fr/nouvelles/igloofete-2027)",
            "Nuits Blanches à Bromont: 2, 9 et 23 janvier, de 17 h à 1 h · Bromont, montagne d’expériences · DJ et chanteur sur place · prévente à partir de 49 $ pour les adultes et 31 $ pour les 6 à 12 ans · incluses avec les abonnements de saison admissibles · spectacles à part: [Les Louanges avec comment debord](https://www.bromontmontagne.com/evenements/apres-ski1/) le 16 janvier et les Jeudis Shows les 14, 21 et 28 janvier · [Calendrier de Bromont](https://www.bromontmontagne.com/evenements/)",
            "BLK WinterFest: Afro Ski + Après: 31 janvier, de 8 h à 19 h · Tremblant, Mont-Tremblant · DJ en direct · adultes seulement · billets sur la page de Tremblant · [Détails](https://www.tremblant.ca/quoi-faire/evenements/blk-winterfest?sc_lang=fr-CA)",
            "YétiFest: 30 janvier, de 10 h à 21 h, et 31 janvier, de 10 h à 16 h · parc Delpha-Sauvé, Salaberry-de-Valleyfield · Les Broken Hearts, Rock & Roll Parade, DJ, Kumpa’nia · gratuit · [Programmation](https://www.ville.valleyfield.qc.ca/evenements/yetifest)",
            "Voïvod avec l’OSSLSJ: 30 janvier, 20 h · Théâtre du Palais municipal, La Baie (Saguenay) · Voïvod et l’Orchestre symphonique du Saguenay–Lac-Saint-Jean · billets sur le site du groupe · [Détails](https://www.voivod.com/en/shows/1327)",
            "Veillée de danse traditionnelle: 23 janvier, de 19 h 30 à 23 h · Centre Jean-Guy-Drolet, ville de Québec · Benoît Bourque, Paul Marchand, Daniel Lemieux, Stéphane Landry · 18 $ en prévente, 20 $ à la porte, de 9 $ à 10 $ pour les 12 à 17 ans, gratuit pour les 11 ans et moins · [Calendrier des veillées](https://cvpv.net/activites/veillees26-27/)",
            "Souldia, Monstre: 15 janvier, 20 h · Théâtre Gilles-Vigneault, Saint-Jérôme · 58 $ · [Billets](https://theatregillesvigneault.com/calendrier/souldia-janvier-2027/)",
            "Fred Pellerin, Au nom du père: 17 janvier, 15 h et 20 h · Salle Odyssée, Gatineau · 60 $ plus frais · [Billets](https://www.maisondelaculture.ca/Salle-Odyssee/spectacles/paroles-musique/fred-pellerin.html)",
            "Koriass, Sept ans de malheur: 21 janvier, 20 h · Espace Scène debout, Spect’Art Rimouski · 36 $, 29 $ pour les étudiants (places limitées) · [Billets](https://spectart.com/programmation/koriass/)",
            "Dominique Fils-Aimé, The Sunshine Tour: 22 janvier, 20 h · Centre culturel Desjardins, Joliette · 46 $ régulier, 40,45 $ pour les membres, 29,25 $ pour les 18 ans et moins · [Billets](https://www.spectaclesjoliette.com/spectacle/dominique-fils-aime-16)",
            "FLIP Fabrique, Rattrape-moi: 22 janvier, 20 h · Centre des arts de Baie-Comeau · [Billetterie](https://centredesartsbc.tuxedobillet.com/Centre%20des%20arts/flip-fabrique_)",
            "Stephen Barry Band, 50 ans de Blues: 22 janvier, 20 h · L’Anglicane, Lévis · 40 $, ou 35 $ pour les 30 ans et moins · [Billets](https://espacedcl.ca/evenements/stephen-barry-band-22-janvier-2027-20h/)",
            "Matt Lang, Ain’t That Bad: 23 janvier, 20 h · Le Carré 150, Victoriaville · 62 $ régulier, 57,50 $ pour les membres · [Billets](https://lecarre150.com/spectacles/matt-lang-aint-that-bad/?rid=13416)",
            "Jonny Arsenault, Les aurores: 23 janvier · Gaspé · présenté par le Centre de Création Diffusion de Gaspé · [Calendrier du diffuseur](https://centredecreationdiffusiondegaspe.com)",
            "Viviane Audet, Le piano et le torrent: 24 janvier, 16 h · Salle Philippe-Filion, Centre des arts de Shawinigan · 41 $ · [Billets](https://spectacleshawinigan.ca/programmation/musique/viviane-audet-le-piano-et-le-torrent-2/)",
            "Mélodies nomades: 26 janvier, 19 h 30 · Théâtre du cuivre, Rouyn-Noranda · CordaVox Duo (Bruno Gauthier-Bellerose, guitare, et Lucie St-Martin, soprano) · [Détails du concert](https://www.jmcanada.ca/fr/concerts/duo-cordavox/)",
            "Avant de partir: la programmation, les heures et les prix peuvent changer. Vérifiez le site de chaque organisateur avant de prendre la route.",
          ],
        },
        {
          heading: "À vous de jouer",
          paragraphs: [
            "Choisissez un spectacle près de chez vous, et un autre un peu plus loin. Ensuite, sortez vos mitaines les plus chaudes et allez-y. Qui allez-vous voir en janvier?",
          ],
        },
      ],
      tagline: "Quand vous arrivez tôt pour la première partie, vous aidez un artiste à décrocher son prochain contrat.",
    },
    en: {
      category: "What’s on",
      title: "From Montréal to Gaspé: Live Music and Shows Across Québec in January 2027",
      seoTitle: "Shows across Québec in January 2027: from Montréal to Gaspé",
      description: "Igloofest, Nuits Blanches at Bromont, YétiFest, Voïvod with the OSSLSJ, Fred Pellerin, Koriass, Matt Lang and more: the shows to see across Québec in January 2027, region by region.",
      dek: "January in Québec is cold. Everyone knows that. What fewer people know is how loud it gets. DJs play on frozen quays and ski hills, fiddles fill community halls, and local bands take over town parks. From the Old Port of Montréal to Gaspé, Baie-Comeau and Rouyn-Noranda, here is who is on stage this January, from the big names to the small-town gems.",
      date: "December 22, 2026",
      read: "7 min read",
      author: "The ShowIci team",
      imageAlt: "ShowIci graphic: shows across Québec in January 2027, from Montréal to Gaspé",
      keywords: ["shows January 2027", "things to do Québec January", "Igloofest 2027", "Nuits Blanches Bromont", "YétiFest Valleyfield", "Voïvod OSSLSJ", "regional shows Québec", "live music Québec"],
      sections: [
        {
          heading: "Montréal: dancing on the ice",
          paragraphs: [
            "Igloofest (January 14 to February 6). For 12 nights, thousands dance outdoors at Quai Jacques-Cartier in the Old Port. KAYTRANADA opens the festival in his home city, and Montréal names like Tiga, Lia Plutonic, Isla Den, TDJ and Lou Phelps share the bill with Fatboy Slim and deadmau5. On January 21, come early for Lia Plutonic at 7:30 p.m. and Tiga at 8:30 p.m. before Fatboy Slim takes over at 9:30 p.m.",
            "Igloofête (January 16, 23 and 30). Not a night owl? On these Saturdays from 1 p.m. to 5 p.m., the Old Port turns into a free afternoon party with DJs spinning all afternoon, warm bagels and giant games. The DJ lineup is still to be announced.",
          ],
        },
        {
          heading: "Eastern Townships: DJs on the slopes",
          paragraphs: [
            "Nuits Blanches at Bromont (January 2, 9 and 23). Bromont skis until 1 a.m. on these nights, and the party follows you down. A DJ plays the lower slopes from 6 p.m. to 11 p.m., and a live singer warms up Bistro-bar La Débarque. On January 16, comment debord opens for Les Louanges at an outdoor après-ski show starting at 7:30 p.m. On Thursdays, the Jeudis Shows give up-and-coming artists the stage: Arnaud Emar (January 14), Thomas Ariell (January 21) and William Gravel (January 28).",
          ],
        },
        {
          heading: "Laurentides: Après-ski at Tremblant",
          paragraphs: [
            "BLK WinterFest: Afro Ski + Après (January 31). Québec’s largest Afro winter festival opens its 5th edition at Tremblant. Organized by the Montréal collective Routes to Rootz, the day starts with skiing and snowboarding and ends with an après-ski party with live DJs. It is adults only, so this one is a night out with friends.",
          ],
        },
        {
          heading: "Montérégie: a yeti and a rock band",
          paragraphs: [
            "YétiFest (January 30 and 31). Salaberry-de-Valleyfield’s free winter festival takes over Parc Delpha-Sauvé for its 8th edition. On Saturday, Les Broken Hearts play from noon, a DJ spins in the afternoon, and Rock & Roll Parade takes the stage from 6:30 p.m. After the drone show, the DJ keeps going until 9 p.m. On Sunday, the percussionists of Kumpa’nia lead a workshop, then play a show. It is free, it is outdoors, and it is loud enough to forget the cold. Bring the kids.",
          ],
        },
        {
          heading: "Saguenay–Lac-Saint-Jean: the hometown show",
          paragraphs: [
            "Voïvod with the Orchestre symphonique du Saguenay–Lac-Saint-Jean (January 30). Voïvod formed in Jonquière in 1982 and took its sci-fi metal around the world. Now the band comes home to play with its own regional orchestra at the Théâtre du Palais municipal in La Baie. Local legends and local musicians, together on one stage.",
          ],
        },
        {
          heading: "Québec City: learn to dance in one night",
          paragraphs: [
            "Veillée de danse traditionnelle (January 23). Once a month, the Centre Jean-Guy-Drolet becomes one big kitchen party. Benoît Bourque calls the steps while Paul Marchand (guitar), Daniel Lemieux (fiddle) and Stéphane Landry (accordion) play. There is a beginners’ lesson at 7:30 p.m., you can come alone, and kids 11 and under get in free.",
          ],
        },
        {
          heading: "On stage in the regions",
          paragraphs: [
            "Some of January’s best nights happen in local halls, far from the big cities.",
            "Laurentides: Souldia in Saint-Jérôme (January 15). The rapper brings his show Monstre to the Théâtre Gilles-Vigneault. If you only know Québec rap from the radio, this is the night to hear it live, loud and close to home.",
            "Outaouais: Fred Pellerin in Gatineau (January 17). The beloved storyteller and singer from Saint-Élie-de-Caxton takes the stage at the Salle Odyssée. Nobody tells a story like him, and you walk out feeling like you grew up in his village too. An added 3 p.m. show makes it an easy Sunday outing.",
            "Bas-Saint-Laurent: Koriass in Rimouski (January 21). The rapper stops in Rimouski with his Sept ans de malheur tour, presented by Spect’Art Rimouski. It is a standing show in the Espace Scène debout, so get there early if you want to be up front.",
            "Lanaudière: Dominique Fils-Aimé in Joliette (January 22). The jazz and soul singer brings The Sunshine Tour to the Centre culturel Desjardins. Her voice can make a full room go quiet, and it is the warmest way to spend a Friday night in January.",
            "Côte-Nord: FLIP Fabrique in Baie-Comeau (January 22). The Québec City circus company brings Rattrape-moi, its 15th-anniversary show of acrobatics and juggling, to the Centre des arts de Baie-Comeau.",
            "Chaudière-Appalaches: Stephen Barry Band in Lévis (January 22). One of Québec’s great blues bands celebrates 50 years on stage and plays its new album at L’Anglicane. Fifty years is a rare milestone, and hearing it in a small converted church is a chance you may not get twice.",
            "Centre-du-Québec: Matt Lang in Victoriaville (January 23). The country singer plays his Ain’t That Bad show at Le Carré 150. If you like your country loud and your choruses easy to sing along to, this is your Saturday night.",
            "Gaspésie: Jonny Arsenault in Gaspé (January 23). Gaspésie’s own Jonny Arsenault kicks off the winter song series in Gaspé with Les aurores, a show that moves between rock, folk and blues.",
            "Mauricie: Viviane Audet in Shawinigan (January 24). Piano, music and stories about her home village of Maria, in a show called Le piano et le torrent. It is a gentle Sunday afternoon, made for anyone who loves songs with a story behind them.",
            "Abitibi-Témiscamingue: Mélodies nomades in Rouyn-Noranda (January 26). Jeunesses Musicales Canada, which tours young classical musicians, brings CordaVox Duo, playing Ravel, Britten and Evangelista, to the Théâtre du cuivre. It is a chance to hear young classical talent up close, on a Tuesday night when the city is quiet.",
          ],
        },
        {
          heading: "Why it matters",
          paragraphs: [
            "Winter keeps the stages warm. It gives local musicians, DJs, callers and circus artists a place to play at a time of year when gigs are hard to find. It also gives the rest of us a reason to leave the couch. When you buy a ticket or show up early for the opening act, you are not just having fun. You are helping an artist get the next gig.",
          ],
        },
        {
          heading: "Key details",
          paragraphs: [
            "Igloofest: January 14 to February 6 · Quai Jacques-Cartier, Old Port of Montréal · KAYTRANADA, Tiga, Fatboy Slim, deadmau5, Lia Plutonic, Isla Den, TDJ, Lou Phelps and more · From $49 plus tax · January nights are 18+ · January 22 with KETTAMA is sold out · [Festival tickets](https://igloofest.ca/en)",
            "Igloofête: January 16, 23 and 30, 1 p.m. to 5 p.m. · Old Port of Montréal · DJs (lineup to be announced) · Free · [Igloofête program](https://igloofest.ca/en/news/igloofete-2027)",
            "Nuits Blanches at Bromont: January 2, 9 and 23, 5 p.m. to 1 a.m. · Bromont, montagne d’expériences · DJ and live singer · Nuit Blanche presale from $49 for adults and $31 for ages 6 to 12 · Included with eligible season passes · Separate shows include [Les Louanges with comment debord](https://www.bromontmontagne.com/evenements/apres-ski1/) on January 16 and the Jeudis Shows on January 14, 21 and 28 · [Bromont calendar](https://www.bromontmontagne.com/en/events/)",
            "BLK WinterFest: Afro Ski + Après: January 31, 8 a.m. to 7 p.m. · Tremblant, Mont-Tremblant · Live DJs · Adults only · Tickets via the Tremblant page · [Event details](https://www.tremblant.ca/things-to-do/events/blk-winterfest)",
            "YétiFest: January 30, 10 a.m. to 9 p.m., and January 31, 10 a.m. to 4 p.m. · Parc Delpha-Sauvé, Salaberry-de-Valleyfield · Les Broken Hearts, Rock & Roll Parade, DJs, Kumpa’nia · Free · [Festival program](https://www.ville.valleyfield.qc.ca/evenements/yetifest)",
            "Voïvod with the OSSLSJ: January 30, 8 p.m. · Théâtre du Palais municipal, La Baie (Saguenay) · Voïvod and the Orchestre symphonique du Saguenay–Lac-Saint-Jean · Tickets via the band’s site · [Show details](https://www.voivod.com/en/shows/1327)",
            "Veillée de danse traditionnelle: January 23, 7:30 p.m. to 11 p.m. · Centre Jean-Guy-Drolet, Québec City · Benoît Bourque, Paul Marchand, Daniel Lemieux, Stéphane Landry · $18 presale, $20 at the door, $9 to $10 for ages 12 to 17, free for 11 and under · [Dance schedule](https://cvpv.net/activites/veillees26-27/)",
            "Souldia, Monstre: January 15, 8 p.m. · Théâtre Gilles-Vigneault, Saint-Jérôme · $58 · [Tickets](https://theatregillesvigneault.com/calendrier/souldia-janvier-2027/)",
            "Fred Pellerin, Au nom du père: January 17, 3 p.m. and 8 p.m. · Salle Odyssée, Gatineau · $60 plus fees · [Tickets](https://www.maisondelaculture.ca/Salle-Odyssee/spectacles/paroles-musique/fred-pellerin.html)",
            "Koriass, Sept ans de malheur: January 21, 8 p.m. · Espace Scène debout, Spect’Art Rimouski · $36, $29 for students (limited availability) · [Tickets](https://spectart.com/programmation/koriass/)",
            "Dominique Fils-Aimé, The Sunshine Tour: January 22, 8 p.m. · Centre culturel Desjardins, Joliette · $46 regular, $40.45 for members, $29.25 for ages 18 and under · [Tickets](https://www.spectaclesjoliette.com/spectacle/dominique-fils-aime-16)",
            "FLIP Fabrique, Rattrape-moi: January 22, 8 p.m. · Centre des arts de Baie-Comeau · [Box office](https://centredesartsbc.tuxedobillet.com/Centre%20des%20arts/flip-fabrique_)",
            "Stephen Barry Band, 50 ans de Blues: January 22, 8 p.m. · L’Anglicane, Lévis · $40, or $35 for ages 30 and under · [Tickets](https://espacedcl.ca/evenements/stephen-barry-band-22-janvier-2027-20h/)",
            "Matt Lang, Ain’t That Bad: January 23, 8 p.m. · Le Carré 150, Victoriaville · $62 regular, $57.50 for members · [Tickets](https://lecarre150.com/spectacles/matt-lang-aint-that-bad/?rid=13416)",
            "Jonny Arsenault, Les aurores: January 23 · Gaspé · Presented by the Centre de Création Diffusion de Gaspé · [Presenter’s calendar](https://centredecreationdiffusiondegaspe.com)",
            "Viviane Audet, Le piano et le torrent: January 24, 4 p.m. · Salle Philippe-Filion, Centre des arts de Shawinigan · $41 · [Tickets](https://spectacleshawinigan.ca/programmation/musique/viviane-audet-le-piano-et-le-torrent-2/)",
            "Mélodies nomades: January 26, 7:30 p.m. · Théâtre du cuivre, Rouyn-Noranda · CordaVox Duo (Bruno Gauthier-Bellerose, guitar, and Lucie St-Martin, soprano) · [Concert details](https://jmcanada.ca/en/concerts/cordavox-duo/)",
            "Before you go: lineups, times and prices can change, so check each organizer’s website before you head out.",
          ],
        },
        {
          heading: "Your turn",
          paragraphs: [
            "Pick one show close to home and one that is a little further away. Then grab your warmest mittens and go. Who are you going to see this January?",
          ],
        },
      ],
      tagline: "When you show up early for the opening act, you are helping an artist get the next gig.",
    },
  },
  {
    slug: "igloofest-2027-vedettes-talents-locaux",
    published: "2026-12-21",
    tone: "ph-2",
    image: "/images/igloofest-2027.webp",
    fr: {
      category: "Festivals",
      title: "Igloofest 2027: les grosses vedettes, les talents d’ici et pourquoi arriver tôt",
      seoTitle: "Igloofest 2027: programmation, artistes d’ici et infos pratiques",
      description: "Igloofest revient au Vieux-Port de Montréal du 14 janvier au 6 février 2027: KAYTRANADA, Fatboy Slim, Tiga, deadmau5, Marie Davidson et plein de talents d’ici. Programmation, horaires et conseils.",
      dek: "Imaginez. C’est janvier, vos cils sont givrés et vous dansez trop pour vous en rendre compte. À côté de vous, quelqu’un porte un habit de neige fluo. KAYTRANADA est sur scène, juste de l’autre côté du fleuve d’où il a grandi, à Saint-Hubert. C’est le soir d’ouverture d’Igloofest, et ça n’arrive qu’une fois.",
      date: "21 décembre 2026",
      read: "5 min de lecture",
      author: "L’équipe ShowIci",
      imageAlt: "Affiche ShowIci pour Igloofest 2027: dates, lieu et quelques artistes de la programmation",
      keywords: ["Igloofest 2027", "Igloofest programmation", "festival hiver Montréal", "Vieux-Port de Montréal", "KAYTRANADA", "DJ montréalais", "musique électronique Montréal", "Igloofête"],
      sections: [
        {
          paragraphs: [
            "Le festival s’installe au Vieux-Port de Montréal du 14 janvier au 6 février 2027: quatre fins de semaine, 12 soirées et une foule immense et très chaleureuse. Né en 2007, Igloofest en est à sa 19e édition. L’hiver dernier, plus de 95 000 festivaliers ont participé à ses événements et activités, avec des vedettes comme DJ Snake et la favorite locale Misstress Barbara. Le thème de cette année: « Face the Beast ». La bête, c’est le froid, et le froid n’a jamais gagné.",
          ],
        },
        {
          heading: "Fin de semaine 1 (14 au 16 janvier): KAYTRANADA rentre à la maison",
          paragraphs: [
            "Le jeudi a des airs de fête de famille. Taima lance la soirée, Lou Phelps suit avec un DJ set, puis son frère KAYTRANADA arrive avec son mélange de house, de funk et de hip-hop. Sur la scène Vidéotron, le collectif montréalais Ferias reçoit silktits, DJ, animatrice radio et organisatrice communautaire d’ici, et le duo britannique Make A Dance.",
            "Le vendredi commence avec The Holy, de Montréal, et son son house et rave plein d’humour, avant Tini Gessler et James Hype. Juste à côté, les trois fondateurs du collectif montréalais AMPER, Prïa, Zac Martel et NAB, se partagent les platines. Ils ont lancé le collectif en 2025. Regardez où ils sont rendus.",
            "Le samedi, Anna Wilder et SAPIAN, 22 ans, ouvrent pour Chris Lorenzo. À ne pas manquer: No Police, de Montréal, qui transforme la trance en pure émotion, et Xia, cofondatrice du collectif local T.I.T.S. SALOME termine la soirée sur leur scène.",
          ],
        },
        {
          heading: "Fin de semaine 2 (21 au 23 janvier): surprise, c’est Tiga!",
          paragraphs: [
            "Le secret est dévoilé: l’invité mystère du jeudi, c’est Tiga! Le fondateur de Turbo Recordings, né à Montréal, joue entre Lia Plutonic, reine locale du disco et de la house soul, et le légendaire Fatboy Slim.",
            "Le vendredi affiche déjà complet. Si vous avez un billet, gardez-le précieusement. syd woz, DJ montréalaise depuis plus de dix ans, ouvre pour Elvis Guetta, Robbie Doherty et KETTAMA. Pep Rally, de Toronto, présente Chippy Nonstop, Nino Brown et Young Teesh.",
            "Le samedi s’ouvre avec un DJ set d’Isla Den, deux amis montréalais qui se sont rencontrés aux études et ont sorti leur premier album en septembre. C’est rêveur, lumineux et fait pour la neige. Les DJ sets de MGNA CRRRTA et du groupe new-yorkais Frost Children, suivis de l’Australienne Ninajirachi, font durer la magie, avec Beamskii, swedm® (Varg²™ et jamesjamesjames) et Mowie B2B the bald girl sur la deuxième scène.",
          ],
        },
        {
          heading: "Fin de semaine 3 (28 au 30 janvier): trance, bass et deadmau5",
          paragraphs: [
            "V!A, Tony Romera et Mosimann se partagent le jeudi. Le vendredi voit grand avec PØPTRT, MUST DIE!, Trivecta et Seven Lions, pendant que DUZA, Moti (CR) et Chris Luno font danser la scène Vidéotron.",
            "Le samedi, c’est la soirée à ne pas manquer. Claireyy a créé son propre party montréalais, Cheap Thrill, et elle ouvre maintenant la grande scène. TDJ, l’artiste montréalais qui aide à ramener la trance, joue ensuite. Puis arrive deadmau5. Sun & Earth reçoit aussi Hicky & Kalo et un DJ set de Rodriguez Jr.",
          ],
        },
        {
          heading: "Fin de semaine 4 (4 au 6 février): une dernière danse",
          paragraphs: [
            "Field Note, habitué des pistes de danse montréalaises, ouvre le jeudi. Marie Davidson, une des artistes électroniques les plus originales de la ville, suit avec un DJ set, avant un DJ set du groupe new-yorkais Fcukers.",
            "Le vendredi, Kolophane, établi à Montréal, apporte son cœur de violoncelliste à la house mélodique. DREYA V et Boris Brejcha suivent, pendant que le collectif KNTC présente Dimitry, Lara Bee et tINI.",
            "Puis, la dernière danse. NAË, le Britannique Taiki Nulight et Subtronics ferment la grande scène. Le collectif montréalais Hauterageous, qui fait rayonner les artistes underground et marginalisés, dit au revoir avec HŸDRA, Siren Mars et Miss Bashful.",
          ],
        },
        {
          heading: "Pourquoi les artistes d’ici comptent",
          paragraphs: [
            "Chaque grande vedette a déjà joué devant une petite salle. À Igloofest, les artistes d’ici jouent devant une foule venue pour les vedettes, qui repart avec un nouveau coup de cœur du coin de la rue. Plusieurs commencent à 19 h 30. Arrivez tôt, et un jour vous pourrez dire que vous les avez vus en premier.",
          ],
        },
        {
          heading: "Avant de partir de la maison",
          paragraphs: [
            "Portez un manteau coupe-vent, des pantalons de neige, des bottes, des mitaines et une tuque. Apportez une pièce d’identité avec photo et une carte de débit ou de crédit: il n’y a pas d’argent comptant sur le site. Les petits sacs d’au plus 35 × 35 × 15,25 cm sont permis. Les sacs à dos de toutes tailles sont interdits, et il n’y a ni vestiaire ni casiers. Entre deux sets, explorez l’Igloovillage et encouragez les habits de neige les plus fous au concours Iglooswag.",
            "Plutôt du genre à sortir le jour? Igloofête est gratuit les 16, 23 et 30 janvier et le 6 février, de 13 h à 17 h, avec des DJ, des bagels chauds et des jeux géants.",
          ],
        },
        {
          heading: "En bref",
          paragraphs: [
            "Dates: du 14 janvier au 6 février 2027, du jeudi au samedi.",
            "Lieu: quai Jacques-Cartier, Vieux-Port de Montréal.",
            "Heures: jeudi, de 19 h 30 à 23 h; vendredi et samedi, de 19 h 30 à 0 h 30.",
            "Âge: 18 ans et plus, sauf le 4 février (16 ans et plus).",
            "Programmation: KAYTRANADA, Fatboy Slim, Tiga, deadmau5, Marie Davidson, TDJ et bien d’autres.",
            "Billets: à partir de 49 $ plus taxes sur igloofest.ca. Le 22 janvier et le passeport 12 soirées affichent complet.",
          ],
        },
        {
          heading: "On se voit dans la neige?",
          paragraphs: [
            "Douze soirées, puis le Vieux-Port retombe dans le silence jusqu’à l’hiver prochain. Choisissez votre soirée, appelez vos amis et sortez vos bas les plus chauds. Quel artiste montréalais allez-vous voir en premier?",
          ],
        },
      ],
      tagline: "Chaque grande vedette a déjà joué devant une petite salle. Arrivez tôt.",
    },
    en: {
      category: "Festivals",
      title: "Igloofest 2027: The Big Stars, the Local Gems and Why You Should Come Early",
      seoTitle: "Igloofest 2027: lineup, local artists and what to know",
      description: "Igloofest returns to the Old Port of Montréal from January 14 to February 6, 2027: KAYTRANADA, Fatboy Slim, Tiga, deadmau5, Marie Davidson and plenty of local talent. Lineup, hours and tips.",
      dek: "Picture this. It is January, your eyelashes are frosty, and you are too busy dancing to notice. Someone beside you is dressed in a neon snowsuit. KAYTRANADA is on stage, just across the river from where he grew up in Saint-Hubert. That is opening night at Igloofest, and it only happens once.",
      date: "December 21, 2026",
      read: "5 min read",
      author: "The ShowIci team",
      imageAlt: "ShowIci graphic for Igloofest 2027: dates, location and some of the artists on the lineup",
      keywords: ["Igloofest 2027", "Igloofest lineup", "Montréal winter festival", "Old Port of Montréal", "KAYTRANADA", "Montréal DJs", "electronic music Montréal", "Igloofête"],
      sections: [
        {
          paragraphs: [
            "The festival takes over the Old Port of Montréal from January 14 to February 6, 2027: four weekends, 12 nights, one very big, very warm crowd. It began in 2007 and is now in its 19th edition. Last winter, Igloofest welcomed more than 95,000 festivalgoers across its events and activities, with stars like DJ Snake and hometown favourite Misstress Barbara. This year’s theme is “Face the Beast”. The beast is the cold, and the cold has never won.",
          ],
        },
        {
          heading: "Weekend 1 (January 14 to 16): KAYTRANADA Comes Home",
          paragraphs: [
            "Thursday feels like a family party. Taima gets things moving, Lou Phelps follows with a DJ set, and then his brother KAYTRANADA brings his mix of house, funk and hip-hop. On the Videotron Stage, Montréal collective Ferias welcomes silktits, a local DJ, radio host and community organizer, and British duo Make A Dance.",
            "Friday starts with Montréal’s own The Holy and his playful house and rave sound, before Tini Gessler and James Hype. Next door, the three founders of Montréal’s AMPER, Prïa, Zac Martel and NAB, share the decks. They only started the collective in 2025. Look where they are now.",
            "On Saturday, Anna Wilder and 22-year-old SAPIAN lead into Chris Lorenzo. Do not miss Montréal’s No Police, who turns trance into pure emotion, or Xia, co-founder of the local T.I.T.S. collective. SALOME finishes the night on their stage.",
          ],
        },
        {
          heading: "Weekend 2 (January 21 to 23): Surprise, It’s Tiga!",
          paragraphs: [
            "The secret is out: Thursday’s mystery guest is Tiga! The Montréal-born founder of Turbo Recordings plays between Lia Plutonic, a local queen of disco and soulful house, and the legendary Fatboy Slim.",
            "Friday is already sold out. If you have a ticket, hold on to it. Montréal-based syd woz, a DJ for over ten years, opens for Elvis Guetta, Robbie Doherty and KETTAMA. Toronto’s Pep Rally brings Chippy Nonstop, Nino Brown and Young Teesh.",
            "Saturday opens with a DJ set by Isla Den, two Montréal friends who met as students and released their first album in September. It is dreamy, bright and made for snow. DJ sets by MGNA CRRRTA and New York’s Frost Children, followed by Australia’s Ninajirachi, keep the glow going, with Beamskii, swedm® (Varg²™ and jamesjamesjames), and Mowie B2B the bald girl on the second stage.",
          ],
        },
        {
          heading: "Weekend 3 (January 28 to 30): Trance, Bass and deadmau5",
          paragraphs: [
            "V!A, Tony Romera and Mosimann share Thursday. Friday goes big with PØPTRT, MUST DIE!, Trivecta and Seven Lions, while DUZA, Moti (CR) and Chris Luno keep the Videotron Stage dancing.",
            "Saturday is one to circle. Claireyy built her own Montréal party, Cheap Thrill, and now she opens the main stage. TDJ, the Montréal artist helping to bring trance back, plays next. Then comes deadmau5. Sun & Earth also hosts Hicky & Kalo and a DJ set by Rodriguez Jr.",
          ],
        },
        {
          heading: "Weekend 4 (February 4 to 6): One Last Dance",
          paragraphs: [
            "Field Note, a regular on Montréal’s dance floors, opens Thursday. Marie Davidson, one of the city’s most original electronic artists, follows with a DJ set before a DJ set by New York’s Fcukers.",
            "On Friday, Montréal-based Kolophane brings the heart of a cellist to melodic house. DREYA V and Boris Brejcha are up next, while the KNTC collective presents Dimitry, Lara Bee and tINI.",
            "Then, the last dance. NAË, Britain’s Taiki Nulight and Subtronics close the main stage. Montréal’s Hauterageous, a collective that lifts up underground and marginalized artists, says goodbye with HŸDRA, Siren Mars and Miss Bashful.",
          ],
        },
        {
          heading: "Why the Local Artists Matter",
          paragraphs: [
            "Every big name once played to a small room. At Igloofest, local artists play to a crowd that came for the stars and leaves with a new favourite from down the street. Many of them start at 7:30 p.m. Come early, and one day you can say you saw them first.",
          ],
        },
        {
          heading: "Before You Leave the House",
          paragraphs: [
            "Wear a windproof coat, snow pants, boots, mittens and a hat. Bring photo ID and a bank card, since there is no cash on site. Small bags measuring no more than 35 × 35 × 15.25 cm are permitted. Backpacks of any size are prohibited, and there is no coat check or locker storage. Between sets, explore the Igloovillage and cheer for the wildest snowsuits in the Iglooswag contest.",
            "More of a daytime person? Igloofête is free on January 16, 23 and 30, and February 6, from 1 p.m. to 5 p.m., with DJs, warm bagels and giant games.",
          ],
        },
        {
          heading: "Key details",
          paragraphs: [
            "Dates: January 14 to February 6, 2027, Thursday to Saturday.",
            "Place: Quai Jacques-Cartier, Old Port of Montréal.",
            "Hours: Thursday, 7:30 p.m. to 11 p.m.; Friday and Saturday, 7:30 p.m. to 12:30 a.m.",
            "Age: 18+, except February 4 (16+).",
            "Lineup: KAYTRANADA, Fatboy Slim, Tiga, deadmau5, Marie Davidson, TDJ and many more.",
            "Tickets: from $49 plus tax at igloofest.ca. January 22 and the 12-night pass are sold out.",
          ],
        },
        {
          heading: "See you in the snow?",
          paragraphs: [
            "Twelve nights, and then the Old Port goes quiet until next winter. Pick your night, call your friends and find your warmest socks. Which Montréal artist will you be dancing to first?",
          ],
        },
      ],
      tagline: "Every big name once played to a small room. Come early.",
    },
  },
  {
    slug: "soirees-fantastiques-4e-edition",
    published: "2026-12-07",
    tone: "ph-3",
    image: "/images/soirees-fantastiques-salle.webp",
    fr: {
      category: "Magie",
      title: "Les Soirées Fantastiques: huit artistes et deux représentations pour la 4e édition",
      seoTitle: "Soirées Fantastiques 2027: spectacle de magie à Montréal",
      description: "Le 7 février 2027, les Soirées Fantastiques présentent deux représentations d’un même spectacle de magie à l’Espace La Risée, à Montréal. Le producteur David Jomphe raconte les coulisses.",
      dek: "Le dimanche 7 février 2027, l’Espace La Risée accueille deux représentations d’un même spectacle de magie, à 14 h et à 19 h 30, précédé d’une heure de magie de proximité dans la salle. Le producteur et magicien David Jomphe nous raconte les coulisses.",
      date: "7 décembre 2026",
      read: "4 min de lecture",
      author: "L’équipe ShowIci",
      imageAlt: "La salle de l’Espace La Risée, prête pour le spectacle",
      imageCaption: "L’Espace La Risée, rue Bélanger. Photo: Marc Deschamps",
      keywords: ["Soirées Fantastiques", "spectacle de magie Montréal", "David Jomphe", "Espace La Risée", "magiciens du Québec", "magie de proximité"],
      sections: [
        {
          heading: "Né pendant la pandémie",
          paragraphs: [
            "Tout a commencé par un spectacle de magie virtuel, en pleine pandémie. L’année suivante, David Jomphe présente un spectacle solo en salle. Le projet grandit jusqu’à devenir les Soirées Fantastiques: cette 4e édition marque donc une sixième année de spectacles.",
            "Le plus grand changement depuis le début, c’est le format. Les deux heures de magie, d’abord entièrement sur scène, sont maintenant précédées d’une heure de magie de proximité, où les artistes circulent parmi les spectateurs.",
          ],
        },
        {
          heading: "Une ambiance cabaret",
          paragraphs: [
            "Pour accueillir de 80 à 100 personnes avec un service de bar, David cherchait une ambiance « un peu moins concert classique et un peu plus cabaret ». Il l’a trouvée à l’Espace La Risée.",
            "Le public? « Absolument tout le monde! » Il y aura des amateurs de magie, et même quelques magiciens dans la salle, mais pas besoin de s’y connaître pour passer un bon moment. « Attention au mal de tête si vous essayez de comprendre tous les tours! »",
          ],
        },
        {
          heading: "Huit artistes, des styles très différents",
          paragraphs: [
            "Pendant l’heure de proximité, David Jomphe fera des tours avec des pièces de monnaie et des objets du quotidien, Annick Dumais travaillera surtout avec des cartes, et Isabelle Stephen s’inspirera des séances de spiritisme.",
            "Sur scène, animée par Patrick Tardif: Yannick Lacroix, expert de la manipulation, Michel Huot, « un créateur de tours extraordinaire », Alexandre Moreaux et sa magie poétique, et Sébastien Crête, qui revient avec le personnage qu’il joue chaque année.",
          ],
          photo: { src: "/images/soirees-fantastiques-salut-final.webp", alt: "Les magiciens saluent le public à la fin du spectacle", caption: "Le salut final d’une édition précédente. Photo: Georges Dutil" },
        },
        {
          heading: "Du hautbois aux pièces de monnaie",
          paragraphs: [
            "Hautboïste de formation, diplômé du Conservatoire de musique de Montréal et de l’Université de Montréal, David Jomphe a eu son déclic devant une vidéo YouTube du magicien Jay Sankey. Le lendemain, il tente le tour dans une fête de famille… et le rate complètement. « Le musicien classique en moi s’est alors dit: plus jamais je ne présenterai un tour sans l’avoir répété maintes et maintes fois. »",
            "Sa spécialité: les pièces de monnaie. Son style sur scène: « complètement loufoque ». Il aime rire de lui-même, exagérer et « mentir avec aplomb ». Devant une centaine de personnes, il passe plutôt au mentalisme: lecture de pensée et prédictions. Créer un nouveau tour peut lui prendre un an, parfois deux.",
            "Ses influences: son mentor Yannick Lacroix et Michel Huot, tous deux sur scène le 7 février, ainsi que Gary Kurtz, David Roth et Juan Tamariz.",
          ],
          photo: { src: "/images/soirees-fantastiques-lacroix-trudel.webp", alt: "Yannick Lacroix et Marc Trudel tiennent des journaux sur scène", caption: "Yannick Lacroix (à gauche) et Marc Trudel. Photo: Georges Dutil" },
        },
        {
          heading: "Le défi d’un spectacle indépendant",
          paragraphs: [
            "Le plus difficile, c’est le budget: payer le mieux possible des magiciens de haut calibre tout en gardant le prix du billet accessible. Et la magie québécoise, selon lui, « gagnerait à être mieux connue »: au-delà des grandes têtes d’affiche, de petits spectacles un peu partout méritent d’être découverts.",
            "Son plus beau souvenir revient chaque année: la haie d’honneur des magiciens à la sortie, quand les spectateurs repartent « le sourire aux lèvres et l’émerveillement dans les yeux ».",
          ],
          photo: { src: "/images/soirees-fantastiques-numero.webp", alt: "Deux spectatrices participent à un numéro de magie sur scène", caption: "Des spectatrices participent à un numéro. Photo: Guy Charbonneau" },
        },
        {
          heading: "En bref",
          paragraphs: [
            "Quand: dimanche 7 février 2027, à 14 h et à 19 h 30 (même spectacle). Portes et magie de proximité dès 13 h et 18 h 30.",
            "Où: Espace La Risée, 1258, rue Bélanger, Montréal. Service de bar sur place.",
            "Billets: 50 $, ou 25 $ pour les 17 ans et moins (taxes et frais en sus). Pas d’âge recommandé: la représentation de 14 h est pratique pour les familles. Billets en vente au: www.vitrinetsf.com",
            "Engager un artiste: les magiciens des Soirées Fantastiques sont disponibles pour des événements privés et corporatifs. David Jomphe: djmagicien.com",
          ],
        },
      ],
      tagline: "« Pour moi, la magie fonctionne un peu comme l’humour. La tension monte, puis l’impossible se produit. »",
    },
    en: {
      category: "Magic",
      title: "Les Soirées Fantastiques: eight artists and two shows for the 4th edition",
      seoTitle: "Soirées Fantastiques 2027: a magic show in Montréal",
      description: "On February 7, 2027, the Soirées Fantastiques present two performances of the same magic show at Espace La Risée in Montréal. Producer David Jomphe takes us behind the scenes.",
      dek: "On Sunday, February 7, 2027, Espace La Risée hosts two performances of the same magic show, at 2 p.m. and 7:30 p.m., each preceded by an hour of close-up magic in the room. Producer and magician David Jomphe takes us behind the scenes.",
      date: "December 7, 2026",
      read: "4 min read",
      author: "The ShowIci team",
      imageAlt: "The room at Espace La Risée, set up for the show",
      imageCaption: "Espace La Risée, on rue Bélanger. Photo: Marc Deschamps",
      keywords: ["Soirées Fantastiques", "magic show Montréal", "David Jomphe", "Espace La Risée", "Québec magicians", "close-up magic"],
      sections: [
        {
          heading: "Born during the pandemic",
          paragraphs: [
            "It all started with a virtual magic show in the middle of the pandemic. The following year, David Jomphe staged a solo show in a theatre. The project kept growing until it became the Soirées Fantastiques: this 4th edition marks a sixth year of shows.",
            "The biggest change since the beginning is the format. The two hours of magic, at first entirely on stage, are now preceded by an hour of close-up magic, with the artists moving among the audience.",
          ],
        },
        {
          heading: "A cabaret feel",
          paragraphs: [
            "To host 80 to 100 people with a bar, David was looking for a room that felt “a little less like a classical concert and a little more like a cabaret.” He found it at Espace La Risée.",
            "Who is it for? “Absolutely everyone!” There will be magic fans, and even a few magicians in the room, but you don’t need to know anything about magic to have a great time. “Watch out for headaches if you try to figure out every trick!”",
          ],
        },
        {
          heading: "Eight artists, very different styles",
          paragraphs: [
            "During the close-up hour, David Jomphe will perform with coins and everyday objects, Annick Dumais will work mostly with cards, and Isabelle Stephen will draw on séances.",
            "On stage, hosted by Patrick Tardif: Yannick Lacroix, an expert in manipulation, Michel Huot, “an extraordinary creator of tricks,” Alexandre Moreaux and his poetic magic, and Sébastien Crête, back with the character he plays every year.",
          ],
          photo: { src: "/images/soirees-fantastiques-salut-final.webp", alt: "The magicians take a bow at the end of the show", caption: "The final bow at a previous edition. Photo: Georges Dutil" },
        },
        {
          heading: "From the oboe to coins",
          paragraphs: [
            "A classically trained oboist who studied at the Conservatoire de musique de Montréal and the Université de Montréal, David Jomphe got hooked after watching a YouTube video by magician Jay Sankey. The next day, he tried the trick at a family party… and botched it completely. “The classical musician in me said: never again will I perform a trick without rehearsing it over and over.”",
            "His specialty: coins. His style on stage: “completely zany.” He likes to laugh at himself, exaggerate and “lie with a straight face.” In front of a hundred people, he switches to mentalism: mind reading and predictions. Creating a new trick can take him a year, sometimes two.",
            "His influences: his mentor Yannick Lacroix and Michel Huot, both on stage on February 7, as well as Gary Kurtz, David Roth and Juan Tamariz.",
          ],
          photo: { src: "/images/soirees-fantastiques-lacroix-trudel.webp", alt: "Yannick Lacroix and Marc Trudel hold up newspapers on stage", caption: "Yannick Lacroix (left) and Marc Trudel. Photo: Georges Dutil" },
        },
        {
          heading: "The challenge of an independent show",
          paragraphs: [
            "The hardest part is the budget: paying top-calibre magicians as well as possible while keeping ticket prices affordable. And magic in Québec, he says, “would benefit from being better known”: beyond the big headliners, small magic shows all over deserve to be discovered.",
            "His favourite memory comes back every year: the magicians lining up at the exit to say goodbye, as people leave “with a smile on their face and wonder in their eyes.”",
          ],
          photo: { src: "/images/soirees-fantastiques-numero.webp", alt: "Two audience members take part in a magic act on stage", caption: "Audience members take part in an act. Photo: Guy Charbonneau" },
        },
        {
          heading: "At a glance",
          paragraphs: [
            "When: Sunday, February 7, 2027, at 2 p.m. and 7:30 p.m. (same show). Doors and close-up magic from 1 p.m. and 6:30 p.m.",
            "Where: Espace La Risée, 1258 rue Bélanger, Montréal. Bar on site.",
            "Tickets: $50, or $25 for ages 17 and under (taxes and fees extra). No recommended age: the 2 p.m. show is handy for families. Tickets on sale at www.vitrinetsf.com",
            "Book an artist: the Soirées Fantastiques magicians are available for private and corporate events. David Jomphe: djmagicien.com",
          ],
        },
      ],
      tagline: "“For me, magic works a bit like comedy. The tension builds, then the impossible happens.”",
    },
  },
  {
    slug: "the-story-behind-showici",
    published: "2026-11-27",
    tone: "ph-1",
    image: "/images/the-story-behind-showici.jpg",
    fr: {
      category: "Communauté",
      title: "ShowIci: parce que le talent d’ici mérite d’être vu",
      seoTitle: "ShowIci: une scène pour le talent d’ici",
      description: "Découvrez l’histoire de ShowIci, une plateforme québécoise qui relie artistes, salles et organisateurs pour faire rayonner le talent d’ici.",
      dek: "ShowIci est né d’un amour de la musique et de l’envie de rendre le talent d’ici plus facile à découvrir. Voici l’histoire du projet, pourquoi il existe et ce que nous espérons bâtir avec la communauté artistique du Québec.",
      date: "27 novembre 2026",
      read: "4 min de lecture",
      author: "L’équipe ShowIci",
      imageAlt: "Le logo ShowIci devant la page d’accueil du site",
      keywords: [
        "artistes locaux Québec",
        "spectacles",
        "musique d’ici",
        "réserver un artiste",
        "ShowIci",
        "scène musicale montréalaise"
      ],
      sections: [
        {
          paragraphs: [
            "Derrière chaque spectacle, il y a une histoire. Derrière chaque artiste, il y a une personne qui mérite qu’on lui donne sa chance.",
            "ShowIci est né d’un amour de la musique, d’une admiration pour les gens créatifs et d’une question qui me trottait dans la tête depuis un bon moment: pourquoi est-ce encore si difficile pour les artistes d’ici de trouver des occasions de se produire?",
            "Le Québec compte une communauté artistique incroyable. Des musiciens qui jouent dans les petits bars de quartier aux humoristes qui peaufinent leur prochain numéro, il y a du talent partout. Pourtant, beaucoup d’entre eux restent peu connus en dehors de leur entourage.",
            "En même temps, des salles cherchent des artistes, des gens organisent des événements privés et des communautés ont envie de vivre quelque chose de différent.",
            "Malgré toute la technologie à notre disposition, mettre ces gens en contact n’est pas toujours simple.",
            "C’est de là qu’est venue l’idée de ShowIci."
          ]
        },
        {
          heading: "D’une idée à quelque chose de concret",
          paragraphs: [
            "ShowIci ne s’est pas fait du jour au lendemain. C’est une idée qui m’habitait depuis longtemps avant que j’aie enfin l’occasion et les outils pour la concrétiser.",
            "Mon parcours professionnel est en technologie, mais ce qui motive ce projet est beaucoup plus personnel. J’ai toujours aimé la musique et les gens qui se consacrent à créer quelque chose que d’autres peuvent apprécier.",
            "Au fil des ans, les progrès technologiques m’ont permis de transformer ce qui n’était qu’une idée en quelque chose de tangible.",
            "Mais la technologie n’est que l’outil. Ce sont les gens qui en sont la raison d’être."
          ]
        },
        {
          heading: "Rendre le talent d’ici plus facile à découvrir",
          paragraphs: [
            "Pensez à tous ces artistes incroyables dont vous n’avez peut-être jamais entendu parler, simplement parce que vous ne saviez pas où les trouver.",
            "Un musicien qui joue à quelques rues de chez vous. Un groupe qui répète chaque semaine en espérant décrocher sa prochaine date. Un humoriste à la recherche d’un nouveau public, ou un magicien qui pourrait rendre un anniversaire inoubliable.",
            "Ces gens font partie de nos communautés.",
            "ShowIci a été créé pour les aider à gagner en visibilité, qu’ils fassent leurs premiers pas sur scène ou qu’ils peaufinent leur art depuis des années.",
            "Les artistes peuvent créer leur propre profil, partager des photos et des vidéos, présenter leur travail et communiquer directement avec les gens qui souhaitent les engager.",
            "Les salles peuvent découvrir de nouveaux talents, promouvoir leurs prochains spectacles et faire connaître leur programmation à un plus large public.",
            "Et pour quiconque organise un mariage, un anniversaire, une activité d’entreprise ou un événement communautaire, trouver des artistes d’ici devient un peu plus facile."
          ]
        },
        {
          heading: "Ce que les artistes gagnent devrait leur revenir",
          paragraphs: [
            "Dès le départ, il était important pour moi de ne pas créer un autre intermédiaire qui prend un pourcentage du cachet des artistes.",
            "Être artiste comporte déjà son lot de défis. Entre les répétitions, l’équipement, les déplacements et les innombrables heures consacrées à développer son art, il y a énormément de travail que le public ne voit pas.",
            "ShowIci ne prend aucune commission sur les réservations.",
            "Les artistes et les organisateurs communiquent directement, négocient eux-mêmes leur cachet et décident de ce qui leur convient le mieux.",
            "La plateforme est là pour faciliter le contact, pas pour s’interposer."
          ]
        },
        {
          heading: "Plus que de la musique",
          paragraphs: [
            "Même si mon amour de la musique est à l’origine de ShowIci, la créativité va bien au-delà de la musique.",
            "Musiciens, groupes, DJ, humoristes, magiciens, danseurs et autres artistes de la scène ont tous leur place ici.",
            "Je voulais aussi que ShowIci reflète la réalité du Québec, c’est pourquoi la plateforme est offerte en français et en anglais.",
            "Basé à Montréal, le projet est ouvert aux artistes et aux salles de partout dans la province. Il y a un talent incroyable bien au-delà de nos grandes villes, et la géographie ne devrait empêcher personne d’être découvert."
          ]
        },
        {
          heading: "Apprendre à connaître les gens derrière les spectacles",
          paragraphs: [
            "Une autre partie du projet qui m’enthousiasme particulièrement, c’est ShowIci À l’affiche.",
            "Au moyen d’entrevues et de conversations avec des artistes et des salles d’ici, je veux leur donner l’occasion de raconter leur histoire.",
            "Comment ont-ils commencé? Qu’est-ce qui les inspire? À quels défis ont-ils fait face? Sur quoi travaillent-ils en ce moment?",
            "Parfois, connaître l’histoire derrière un artiste nous fait apprécier son spectacle encore davantage.",
            "La participation est sans frais et sans engagement. C’est simplement une autre façon d’offrir un peu plus de visibilité au talent d’ici et de célébrer les gens qui font de notre communauté artistique ce qu’elle est."
          ]
        },
        {
          heading: "Un projet qui continue de grandir",
          paragraphs: [
            "ShowIci n’est pas un projet terminé, et je ne prétends pas avoir toutes les réponses.",
            "Je le bâtis en écoutant les commentaires, en faisant des erreurs, en apprenant et en améliorant les choses au fur et à mesure.",
            "Certaines des meilleures idées viennent des conversations avec les artistes et les propriétaires de salles eux-mêmes. Après tout, c’est pour eux que cette plateforme est conçue.",
            "Je ne veux pas que ShowIci devienne un autre site où l’on crée un profil pour ensuite l’oublier. Je veux que ce soit utile. Un endroit où l’on revient parce qu’il aide à découvrir des talents, à trouver des occasions ou simplement à profiter de ce qui se passe dans sa propre communauté."
          ]
        },
        {
          heading: "Encourager la scène d’ici, ça commence par être là",
          paragraphs: [
            "Pas besoin d’être artiste ou propriétaire de salle pour faire partie de ce projet.",
            "Allez voir un spectacle près de chez vous. Découvrez un nouveau groupe. Partagez le profil d’un artiste. Visitez une salle qui présente des spectacles. Parlez à vos amis d’un artiste que vous avez aimé.",
            "Ces petits gestes comptent plus qu’on ne le pense.",
            "Derrière chaque spectacle d’ici, il y a des gens qui ont investi leur temps, leur énergie et leur passion pour faire vivre une expérience aux autres.",
            "ShowIci, c’est ma façon de contribuer à cette communauté.",
            "Il reste encore beaucoup de travail, mais voir cette idée devenir réalité m’a donné encore plus de raisons de continuer.",
            "Et je n’ai pas l’intention de m’arrêter maintenant."
          ]
        }
      ],
      tagline: "Découvrez local. Encouragez local. Vivez local."
    },
    en: {
      category: "Community",
      title: "ShowIci: Because Local Talent Deserves to Be Seen",
      seoTitle: "ShowIci: Giving Québec’s Local Talent a Stage",
      description: "Discover the story behind ShowIci, a Québec platform connecting local artists, venues and event organizers while supporting local talent.",
      dek: "ShowIci started with a love of music and a desire to make local talent easier to discover. Here’s the story behind the project, why it exists and what we hope to build together with Québec’s artistic community.",
      date: "November 27, 2026",
      read: "4 min read",
      author: "The ShowIci team",
      imageAlt: "The ShowIci logo over the ShowIci homepage",
      keywords: [
        "Québec local artists",
        "live entertainment",
        "local music",
        "artist bookings",
        "ShowIci",
        "Montréal music scene"
      ],
      sections: [
        {
          paragraphs: [
            "Behind every performance, there is a story. Behind every artist, there is someone who deserves an opportunity.",
            "ShowIci started with a love of music, an appreciation for creative people and a question that had been on my mind for quite some time: why is it still so difficult for local artists to find opportunities to perform?",
            "Québec has an incredible artistic community. From musicians performing in small neighbourhood bars to comedians working on their next routine, there are talented people everywhere. Yet so many of them remain relatively unknown outside their immediate circles.",
            "At the same time, there are venues looking for entertainment, people organizing private events and communities looking for something different to experience.",
            "Somehow, despite all the technology available to us, connecting these people isn't always easy.",
            "That's where the idea for ShowIci came from."
          ]
        },
        {
          heading: "From an idea to something real",
          paragraphs: [
            "ShowIci didn't happen overnight. It was an idea that stayed with me for a long time before I finally had the opportunity and the tools to bring it to life.",
            "My professional background is in technology, but the motivation behind this project is something much more personal. I've always appreciated music and the people who dedicate themselves to creating something that others can enjoy.",
            "Over the years, advances in technology have made it possible for me to take what was once an idea and turn it into something tangible.",
            "But technology is only the tool. The people are the reason."
          ]
        },
        {
          heading: "Making local talent easier to discover",
          paragraphs: [
            "Think about how many incredible artists you may never have heard of simply because you didn't know where to find them.",
            "A musician performing just a few streets away from your home. A band rehearsing every week, hoping to find its next opportunity. A comedian looking for a new audience or a magician who could make someone's birthday unforgettable.",
            "These people are part of our communities.",
            "ShowIci was created to help them become more visible, whether they're taking their first steps as performers or have spent years developing their craft.",
            "Artists can create their own profiles, share photographs and videos, introduce their work and connect directly with people interested in booking them.",
            "Venues can discover new talent, promote upcoming performances and introduce their programming to a wider audience.",
            "And for anyone organizing a wedding, a birthday, a corporate gathering or a community event, discovering local entertainment becomes a little easier."
          ]
        },
        {
          heading: "What artists earn should belong to them",
          paragraphs: [
            "One thing that was important to me from the beginning was not creating another intermediary that takes a percentage of an artist's performance fee.",
            "Being an artist already comes with enough challenges. Between rehearsals, equipment, transportation and the countless hours spent developing a craft, there is a lot of work that audiences rarely see.",
            "ShowIci does not take commissions on bookings.",
            "Artists and organizers communicate directly, negotiate their own fees and decide what works best for them.",
            "The platform exists to facilitate that connection, not to stand in the middle of it."
          ]
        },
        {
          heading: "More than music",
          paragraphs: [
            "Although my love of music was one of the inspirations behind ShowIci, creativity goes far beyond music.",
            "Musicians, bands, DJs, comedians, magicians, dancers and other live performers all have a place here.",
            "I also wanted ShowIci to reflect the reality of Québec, which is why the platform is available in both French and English.",
            "Based in Montréal, the project is open to artists and venues throughout the province. Incredible talent exists far beyond our largest cities, and geography shouldn't be a barrier to being discovered."
          ]
        },
        {
          heading: "Getting to know the people behind the performances",
          paragraphs: [
            "Another part of this project that I'm particularly excited about is ShowIci Spotlight.",
            "Through interviews and conversations with local artists and venues, I want to give people an opportunity to share their stories.",
            "How did they get started? What inspires them? What challenges have they faced? What are they working on next?",
            "Sometimes, knowing the story behind an artist makes you appreciate their performance even more.",
            "There are no fees or obligations to participate. It's simply another way to give local talent some additional visibility and celebrate the people who make our artistic community what it is."
          ]
        },
        {
          heading: "A project that is still growing",
          paragraphs: [
            "ShowIci is not a finished project, and I don't pretend to have all the answers.",
            "I'm building it, listening to feedback, making mistakes, learning and improving things along the way.",
            "Some of the most valuable ideas come from conversations with artists and venue owners themselves. After all, they're the people this platform is being built for.",
            "I don't want ShowIci to become another website where people create a profile and eventually forget about it. I want it to be something useful. Something people come back to because it helps them discover talent, find opportunities or simply enjoy what is happening in their own community."
          ]
        },
        {
          heading: "Supporting local starts with showing up",
          paragraphs: [
            "You don't have to be an artist or a venue owner to be part of this project.",
            "Attend a local show. Discover a new band. Share an artist's profile. Visit a venue hosting live entertainment. Tell your friends about a performer you enjoyed.",
            "These small actions matter more than we sometimes realize.",
            "Behind every local performance are people who have invested their time, energy and passion into creating an experience for others.",
            "ShowIci is my way of contributing to that community.",
            "There's still a lot of work ahead, but seeing this idea become a reality has given me even more reasons to keep going.",
            "And I don't want to stop now."
          ]
        }
      ],
      tagline: "Discover local. Support local. Experience local."
    }
  },
];

// Keep the newest article first, so it is the featured one on the News page.
NEWS_ARTICLES.sort((a, b) => b.published.localeCompare(a.published));

export const getNewsArticle = (slug: string) => NEWS_ARTICLES.find((a) => a.slug === slug);
