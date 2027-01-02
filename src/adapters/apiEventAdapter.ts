import {
  EVENT_CATEGORIES,
  type CommunityEvent,
  type EventCategory,
  type EventHost,
} from "@/types/event";

export interface ApiEventRecord {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  attendeeCount: number;
  hostName: string;
  imageUrl?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function normalizeCategory(value: string): EventCategory {
  const normalized = value.trim().toLowerCase();
  const match = EVENT_CATEGORIES.find(
    (category) => category.toLowerCase() === normalized,
  );
  return match ?? "Other";
}

function hostFromName(name: string): EventHost {
  const id = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return { id: id || "community-host", name: name.trim() };
}

function normalizeRecord(value: unknown): CommunityEvent | null {
  if (!isRecord(value)) return null;

  const { id, title, category, date, location, attendeeCount, hostName, imageUrl } =
    value;

  if (
    !requiredString(id) ||
    !requiredString(title) ||
    !requiredString(category) ||
    !requiredString(date) ||
    Number.isNaN(Date.parse(date)) ||
    !requiredString(location) ||
    typeof attendeeCount !== "number" ||
    !Number.isFinite(attendeeCount) ||
    attendeeCount < 0 ||
    !requiredString(hostName)
  ) {
    return null;
  }

  return {
    id: id.trim(),
    title: title.trim(),
    category: normalizeCategory(category),
    startsAt: new Date(date).toISOString(),
    location: location.trim(),
    attendeeCount: Math.floor(attendeeCount),
    host: hostFromName(hostName),
    ...(requiredString(imageUrl) ? { imageUrl: imageUrl.trim() } : {}),
  };
}

export function adaptApiEvents(payload: unknown): CommunityEvent[] {
  if (!Array.isArray(payload)) {
    throw new Error("The events API response must be a JSON array.");
  }

  const events = payload
    .map(normalizeRecord)
    .filter((event): event is CommunityEvent => event !== null);

  if (payload.length > 0 && events.length === 0) {
    throw new Error("The events API returned no valid event records.");
  }

  const ids = new Set<string>();
  for (const event of events) {
    if (ids.has(event.id)) {
      throw new Error(`The events API contains a duplicate event ID: ${event.id}.`);
    }
    ids.add(event.id);
  }

  return events;
}
