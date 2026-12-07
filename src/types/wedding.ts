export type Language = 'en' | 'mr';
export type ThemeMode = 'light' | 'dark';

export interface LocalizedText {
  en: string;
  mr: string;
}

export interface FestivityEvent {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  date: LocalizedText;
  time: LocalizedText;
  venue: LocalizedText;
  description: LocalizedText;
  motif: 'haldi' | 'pheras';
}

export interface WeddingDetails {
  sanskritHeader: string;
  groomName: LocalizedText;
  groomParentsLine1: LocalizedText;
  groomParentsLine2: LocalizedText;
  brideName: LocalizedText;
  brideParentsLine1: LocalizedText;
  brideParentsLine2: LocalizedText;
  weddingDate: LocalizedText;
  weddingDateIso: string;
  pherasTime: LocalizedText;
  venueName: LocalizedText;
  venueCity: LocalizedText;
  venueFull: LocalizedText;
  mapsShortUrl: string;
  mapsEmbedQuery: string;
  haldiTime: LocalizedText;
}
