export type Tone = "ph-1" | "ph-2" | "ph-3" | "ph-4" | "ph-5";

export interface Performer {
  id: string;
  name: string;
  /** When the profile was created (live data only). */
  createdAt?: string;
  initials: string;
  actType: string;
  genres: string[];
  repertoire: "Covers" | "Originals" | "Both";
  base: string;
  travelKm: number;
  distanceKm: number;
  eventTypes: string[];
  languages: string[];
  members: number;
  setLength: string;
  feeRange: string;
  rating: number;
  reviewCount: number;
  verified: boolean;
  available: boolean;
  bio: string;
  videos: { title: string; length: string; featured?: boolean; url?: string }[];
  tone: Tone;
  map: { x: string; y: string };
  /** Real coordinates (live data). Performers are placed at their home city, never an exact address. */
  lat?: number;
  lng?: number;
  /** Live data only. */
  ownerId?: string;
  /** False for performers ShowIci listed (e.g. Spotlight interviews) that the artist hasn't claimed yet. */
  claimed?: boolean;
  photos?: string[];
  links?: { label: string; url: string }[];
  /** Header banner and logo uploaded separately from the gallery. */
  cover?: string;
  /** Vertical framing of the banner photo: 0 = top, 50 = centre, 100 = bottom. */
  coverPosition?: number;
  /** Listed by ShowIci from just outside Québec (e.g. Ottawa). */
  outsideQuebec?: boolean;
  logo?: string;
}

export interface Venue {
  id: string;
  name: string;
  /** When the venue was added or claimed (live data only). */
  createdAt?: string;
  type: string;
  area: string;
  city: string;
  distanceKm: number;
  capacity: string;
  books: string[];
  genres: string[];
  nights: string;
  leadTime: string;
  feeRange: string;
  equipment: string[];
  openToNewActs: boolean;
  rating: number;
  description: string;
  tone: Tone;
  map: { x: string; y: string };
  /** Real coordinates (live data). Performers are placed at their home city, never an exact address. */
  lat?: number;
  lng?: number;
  /** Live data only. */
  ownerId?: string;
  street?: string;
  photos?: string[];
  links?: { label: string; url: string }[];
  /** False for venues ShowIci listed from public sources that no owner has claimed yet. */
  claimed?: boolean;
  phone?: string;
  /** "osm:n123" when the listing started from OpenStreetMap data (credited on the page). */
  sourceRef?: string;
  /** Logo uploaded by the venue (live data). */
  /** Vertical framing of the main photo in the page header: 0 = top, 50 = centre, 100 = bottom. */
  coverPosition?: number;
  logo?: string;
  /** YouTube videos of the room, featured first is not guaranteed: use `featured`. */
  videos?: { title: string; featured?: boolean; url: string }[];
}

export interface Show {
  id: string;
  performerId: string;
  venueId: string;
  title: string;
  genre: string;
  dayLabel: string;
  day: string;
  date: string;
  longDate: string;
  doors: string;
  time: string;
  entry: string;
  tone: Tone;
  ticketUrl?: string;
  /** The event poster, when the venue or act uploaded one. */
  poster?: string;
  /** Live data only. */
  description?: string;
  descriptionFr?: string;
  descriptionEn?: string;
  startsAt?: string;
  /** When the show was posted (used as the ticket offer's validFrom date). */
  createdAt?: string;
  /** The act's name as typed by the venue, when it isn't linked to a ShowIci profile. */
  performerName?: string;
  durationMin?: number;
  /** True while the act a venue picked hasn't accepted the booking yet (shown publicly as "Artist TBA"). */
  artistTba?: boolean;
}

export interface Review {
  id: string;
  author: string;
  context: string;
  rating: number;
  body: string;
  tags: string[];
  date: string;
}

export interface BigEvent {
  id: string;
  category: string;
  name: string;
  venue: string;
  day: string;
  date: string;
  time: string;
  price: string;
  tone: Tone;
  url: string;
  /** Live (Ticketmaster) data only. */
  image?: string;
  city?: string;
  lat?: number;
  lng?: number;
  month?: string;
  /** YYYY-MM-DD, local date of the (first) show. */
  startDate?: string;
  /** How many other dates the same show has at the same venue. */
  moreDates?: number;
}

export interface EventRequest {
  id: string;
  type: string;
  date: string;
  city: string;
  guests: string;
  wants: string;
  budget: string;
  language: string;
  note: string;
  postedAgo: string;
  replies: string;
  tone: Tone;
  /** Profile id of the planner who posted it (live data only). */
  plannerId?: string;
}

export interface Story {
  slug: string;
  category: string;
  city: string;
  title: string;
  dek: string;
  date: string;
  read: string;
  photo: string;
  tone: Tone;
  video: boolean;
  /** ISO publication date. Stories are listed newest first, so the newest one is featured everywhere. */
  published?: string;
  /** Real interview content. Stories without it are sample cards that render placeholders. */
  article?: StoryArticle;
  /** Waiting for the artist's approval: reachable by direct link only, not listed and not indexed. */
  draft?: boolean;
}

export interface StoryArticleText {
  category: string;
  title: string;
  dek: string;
  date: string;
  read: string;
  quote: string;
  qa: { q: string; a: string | string[] }[];
}

export interface StoryArticle {
  en: StoryArticleText;
  fr: StoryArticleText;
  artist: string;
  /** Genre · role · city line on the follow card. */
  tagline?: { en: string; fr: string };
  /** The artist's ShowIci performer profile, when there is one. */
  performerId?: string;
  videos: { url: string; en: string; fr: string }[];
  photos: { src: string; en: string; fr: string; credit?: string }[];
  links: { label: string; url: string }[];
}

export interface NewsPost {
  id: string;
  category: string;
  title: string;
  dek: string;
  date: string;
  tone: Tone;
}

export interface Thread {
  id: string;
  name: string;
  initials: string;
  when: string;
  last: string;
  tone: Tone;
  /** Live data only: the other person's profile id and a short description (role, event). */
  otherId?: string;
  subtitle?: string;
  /** Live data only: the newest message is from the other person and arrived after you last opened the thread. */
  unread?: boolean;
}

export interface Message {
  id: string;
  fromMe: boolean;
  text: string;
  kind?: "text" | "proposal" | "notice";
}
