export const EVENT_CATEGORIES = [
  "Music",
  "Sports",
  "Tech",
  "Food",
  "Other",
] as const;

export type EventCategory = (typeof EVENT_CATEGORIES)[number];

export interface EventAttendee {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface EventHost {
  id: string;
  name: string;
  bio?: string;
  avatarUrl?: string;
}

export interface CommunityEvent {
  id: string;
  title: string;
  category: EventCategory;
  startsAt: string;
  location: string;
  attendeeCount: number;
  imageUrl?: string;
  description?: string;
  host?: EventHost;
  attendees?: EventAttendee[];
}

export type EventsLoadStatus =
  | "idle"
  | "loading"
  | "success"
  | "empty"
  | "error";