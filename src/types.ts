/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TimelineEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD format or readable date
  description: string;
  imageUrl: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
}

export interface Quote {
  id: string;
  text: string;
  author?: string;
}

export interface ReasonToLove {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon reference
}

export interface LoveSettings {
  partnerName: string;
  anniversaryDate: string; // ISO date-time string "2025-11-28T00:00:00"
  heroPhrase: string;
  heroImageUrl: string;
  letterTitle: string;
  letterParagraphs: string[];
  musicUrl: string;
  musicTitle: string;
  musicArtist: string;
  timelineEvents: TimelineEvent[];
  galleryImages: GalleryImage[];
  reasons: ReasonToLove[];
  quotes: Quote[];
  surpriseTitle: string;
  surpriseMessage: string;
  surpriseImageUrl: string;
}
