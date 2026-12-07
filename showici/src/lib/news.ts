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
