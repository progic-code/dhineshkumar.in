export const MEDIA_CATEGORIES = [
  "Senior Leaders",
  "Rallies",
  "Protests",
  "Campaigns",
  "Community Work",
  "Media",
  "Events",
] as const;

export type MediaCategory = (typeof MEDIA_CATEGORIES)[number];

export type MediaKind = "gallery" | "highlight" | "both";

export interface MediaItem {
  id: string;
  title: string;
  titleTa?: string;
  description: string;
  descriptionTa?: string;
  imageUrl: string;
  storagePath?: string;
  category: MediaCategory;
  kind: MediaKind;
  date: string;
  location: string;
  locationTa?: string;
  featured: boolean;
  createdAt: number;
  updatedAt?: number;
}

export interface EventItem {
  id: string;
  title: string;
  titleTa?: string;
  description: string;
  descriptionTa?: string;
  date: string;
  time: string;
  timeTa?: string;
  location: string;
  locationTa?: string;
  category: string;
  categoryTa?: string;
  status: "upcoming" | "completed";
  imageUrl?: string;
  createdAt: number;
}

export interface PressItem {
  id: string;
  title: string;
  titleTa?: string;
  outlet: string;
  outletTa?: string;
  summary: string;
  summaryTa?: string;
  date: string;
  type: "News" | "Interview" | "Speech" | "Press Release";
  url?: string;
  imageUrl?: string;
  createdAt: number;
}

export interface InitiativeItem {
  id: string;
  title: string;
  titleTa?: string;
  category: string;
  categoryTa?: string;
  summary: string;
  summaryTa?: string;
  impactMetric: string;
  impactMetricTa?: string;
  status: "Ongoing" | "Completed" | "Planned";
  imageUrl?: string;
  createdAt: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: number;
}

export interface TimelineEntry {
  year: string;
  yearTa?: string;
  role: string;
  roleTa?: string;
  description: string;
  descriptionTa?: string;
}

export interface ImpactStat {
  label: string;
  labelTa?: string;
  value: number;
  suffix: string;
}

export interface OrganizationEntry {
  role: string;
  roleTa?: string;
  name: string;
  nameTa?: string;
  description: string;
  descriptionTa?: string;
}

export interface FuturePlanEntry {
  title: string;
  titleTa?: string;
  description: string;
  descriptionTa?: string;
}

export interface SiteProfile {
  name: string;
  nameTa?: string;
  qualification?: string;
  title: string;
  titleTa?: string;
  party: string;
  partyTa?: string;
  constituency: string;
  constituencyTa?: string;
  tagline: string;
  taglineTa?: string;
  shortBio: string;
  shortBioTa?: string;
  fullBio: string;
  fullBioTa?: string;
  quote: string;
  quoteTa?: string;
  heroImageUrl: string;
  avatarImageUrl?: string;
  email: string;
  phone: string;
  whatsapp: string;
  officeAddress: string;
  officeAddressTa?: string;
  officeHours: string;
  officeHoursTa?: string;
  mapEmbedUrl: string;
  social: {
    twitter: string;
    facebook: string;
    instagram: string;
    youtube: string;
  };
  stats: ImpactStat[];
  timeline: TimelineEntry[];
  organizations?: OrganizationEntry[];
  futurePlans?: FuturePlanEntry[];
}
