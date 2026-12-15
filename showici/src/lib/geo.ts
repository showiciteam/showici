// Approximate centres for Québec places, used when an address wasn't picked from the suggestions list.
const PLACES: Record<string, [number, number]> = {
  "montréal": [45.5019, -73.5674],
  montreal: [45.5019, -73.5674],
  laval: [45.6066, -73.7124],
  longueuil: [45.5312, -73.5181],
  brossard: [45.4584, -73.4659],
  verdun: [45.4544, -73.5698],
  rosemont: [45.5469, -73.5786],
  plateau: [45.5225, -73.5806],
  "mile end": [45.5236, -73.6005],
  ndg: [45.4716, -73.6145],
  griffintown: [45.4927, -73.5604],
  terrebonne: [45.7000, -73.6473],
  "saint-jérôme": [45.7804, -74.0036],
  "saint-jerome": [45.7804, -74.0036],
  repentigny: [45.7422, -73.4501],
  blainville: [45.6700, -73.8800],
  mirabel: [45.6500, -74.0833],
  "saint-jean-sur-richelieu": [45.3071, -73.2626],
  "saint-hyacinthe": [45.6307, -72.9568],
  granby: [45.4000, -72.7333],
  joliette: [46.0186, -73.4407],
  "québec": [46.8139, -71.2080],
  quebec: [46.8139, -71.2080],
  "québec city": [46.8139, -71.2080],
  "quebec city": [46.8139, -71.2080],
  "ville de québec": [46.8139, -71.2080],
  "lévis": [46.8033, -71.1779],
  levis: [46.8033, -71.1779],
  gatineau: [45.4765, -75.7013],
  sherbrooke: [45.4042, -71.8929],
  "trois-rivières": [46.3432, -72.5477],
  "trois-rivieres": [46.3432, -72.5477],
  drummondville: [45.8833, -72.4833],
  victoriaville: [46.0500, -71.9667],
  shawinigan: [46.5667, -72.7500],
  saguenay: [48.4284, -71.0685],
  chicoutimi: [48.4284, -71.0685],
  alma: [48.5500, -71.6500],
  rimouski: [48.4489, -68.5236],
  "rivière-du-loup": [47.8333, -69.5333],
  "rouyn-noranda": [48.2366, -79.0231],
  "val-d'or": [48.1000, -77.7833],
  "sept-îles": [50.2000, -66.3833],
  "baie-comeau": [49.2167, -68.1500],
  gaspé: [48.8333, -64.4833],
  "mont-tremblant": [46.1167, -74.6000],
  ottawa: [45.4215, -75.6972],
};

/** [lat, lng] for a known Québec place, or null when the name isn't in the list. */
export function knownPlace(place: string): [number, number] | null {
  return PLACES[place.toLowerCase().split(",")[0].trim()] ?? null;
}

/** Returns a PostGIS point string for a city name, defaulting to Montréal. */
export function pointFor(place: string) {
  const key = place.toLowerCase().split(",")[0].trim();
  const [lat, lng] = PLACES[key] ?? PLACES["montréal"];
  return `SRID=4326;POINT(${lng} ${lat})`;
}
