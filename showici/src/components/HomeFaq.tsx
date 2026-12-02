import type { Lang } from "@/lib/lang";

type Qa = { q: string; a: string };

/** Questions venues, planners and artists ask most. Also published as FAQPage structured data on the home page. */
export const HOME_FAQ: Record<Lang, { title: string; items: Qa[] }> = {
  fr: {
    title: "Questions fréquentes",
    items: [
      {
        q: "Comment trouver un artiste pour mon bar, ma salle ou mon événement ?",
        a: "Cherchez par type d’artiste (groupe, musicien solo, DJ, humoriste, magicien…) et par région, consultez les profils avec photos et vidéos, puis écrivez directement à l’artiste par ShowIci.",
      },
      {
        q: "ShowIci prend-il une commission sur les cachets ?",
        a: "Non. ShowIci met les salles, les organisateurs et les artistes en contact. Les ententes et les paiements se font directement entre vous, sans commission.",
      },
      {
        q: "Je suis un artiste. Comment me faire découvrir par les salles ?",
        a: "Créez votre profil d’artiste : photos, vidéos, styles et distance que vous êtes prêt à parcourir. Les salles et les organisateurs de votre région peuvent ensuite vous trouver et vous écrire.",
      },
      {
        q: "Ma salle est déjà sur ShowIci. Comment la réclamer ?",
        a: "Ouvrez la page de votre salle et choisissez « Réclamer cette salle ». Si votre courriel correspond au site web de la salle, c’est confirmé sur-le-champ; sinon, notre équipe vérifie la demande.",
      },
      {
        q: "Puis-je trouver un artiste pour un événement privé ?",
        a: "Oui. Mariages, anniversaires, fêtes de bureau ou quinceañeras : décrivez votre événement dans la section Événements privés et trouvez des artistes d’ici qui s’y déplacent.",
      },
      {
        q: "Quelles régions ShowIci couvre-t-il ?",
        a: "Tout le Québec, à commencer par le Grand Montréal. Vous pouvez chercher par ville et par rayon, par exemple Montréal dans un rayon de 50 km.",
      },
    ],
  },
  en: {
    title: "Frequently asked questions",
    items: [
      {
        q: "How do I find an artist for my bar, venue or event?",
        a: "Search by type of act (band, solo musician, DJ, comedian, magician…) and by region, browse profiles with photos and videos, then message the artist directly through ShowIci.",
      },
      {
        q: "Does ShowIci take a commission on fees?",
        a: "No. ShowIci puts venues, event planners and artists in touch. Agreements and payments happen directly between you, with no commission.",
      },
      {
        q: "I’m an artist. How do venues find me?",
        a: "Create your performer profile with photos, videos, styles and how far you’re willing to travel. Venues and event planners in your area can then find you and get in touch.",
      },
      {
        q: "My venue is already on ShowIci. How do I claim it?",
        a: "Open your venue’s page and choose “Claim this venue”. If your email matches the venue’s website, it’s confirmed right away; otherwise our team reviews the request.",
      },
      {
        q: "Can I find an artist for a private event?",
        a: "Yes. Weddings, birthdays, office parties or quinceañeras: describe your event in the Private events section and find local artists who travel to you.",
      },
      {
        q: "Which areas does ShowIci cover?",
        a: "All of Québec, starting with Greater Montréal. You can search by city and radius, for example Montréal within 50 km.",
      },
    ],
  },
};

export function faqLd(lang: Lang) {
  return {
    "@type": "FAQPage",
    inLanguage: lang === "fr" ? "fr-CA" : "en-CA",
    mainEntity: HOME_FAQ[lang].items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

/** FAQ on the home page. Answers are always visible, so they count as page content for search engines and AI crawlers. */
export function HomeFaq({ lang }: { lang: Lang }) {
  const { title, items } = HOME_FAQ[lang];
  return (
    <section className="wrap py-14" aria-labelledby="faq-title">
      <h2 id="faq-title" className="h-display mb-6 text-[28px] text-ink sm:text-[34px]">{title}</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {items.map(({ q, a }) => (
          <div key={q} className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <h3 className="font-display text-[17px] font-bold leading-snug text-ink">{q}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-slate">{a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
