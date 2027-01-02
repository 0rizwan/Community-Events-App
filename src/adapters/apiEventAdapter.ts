import {
  EVENT_CATEGORIES,
  type CommunityEvent,
  type EventAttendee,
  type EventCategory,
  type EventHost,
} from "@/types/event";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function normalizeCategory(value: string): EventCategory {
  const normalized = value.trim().toLowerCase();
  return EVENT_CATEGORIES.find(
    (category) => category.toLowerCase() === normalized,
  ) ?? "Other";
}

function normalizeHost(value: unknown): EventHost | null {
  if (!isRecord(value) || !requiredString(value.id) || !requiredString(value.name)) {
    return null;
  }

  return {
    id: value.id.trim(),
    name: value.name.trim(),
    ...(requiredString(value.bio) ? { bio: value.bio.trim() } : {}),
    ...(requiredString(value.avatarUrl) ? { avatarUrl: value.avatarUrl.trim() } : {}),
  };
}

function normalizeAttendees(value: unknown): EventAttendee[] | undefined {
  if (!Array.isArray(value)) return undefined;

  return value
    .filter((person): person is Record<string, unknown> =>
      isRecord(person) && requiredString(person.id) && requiredString(person.name),
    )
    .map((person) => ({
      id: (person.id as string).trim(),
      name: (person.name as string).trim(),
      ...(requiredString(person.avatarUrl) ? { avatarUrl: person.avatarUrl.trim() } : {}),
    }));
}

function normalizeRecord(value: unknown): CommunityEvent | null {
  if (!isRecord(value)) return null;

  const { id, title, category, date, location, attendeeCount, imageUrl, description } = value;
  const host = normalizeHost(value.host);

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
    !host
  ) {
    return null;
  }

  const attendees = normalizeAttendees(value.attendees);

  return {
    id: id.trim(),
    title: title.trim(),
    category: normalizeCategory(category),
    startsAt: new Date(date).toISOString(),
    location: location.trim(),
    attendeeCount: Math.floor(attendeeCount),
    host,
    ...(requiredString(imageUrl) ? { imageUrl: imageUrl.trim() } : {}),
    ...(requiredString(description) ? { description: description.trim() } : {}),
    ...(attendees ? { attendees } : {}),
  };
}

export function adaptApiEvents(payload: unknown): CommunityEvent[] {
  if (!Array.isArray(payload)) {
    throw new Error("The events data must be a JSON array.");
  }

  const events = payload
    .map(normalizeRecord)
    .filter((event): event is CommunityEvent => event !== null);

  if (payload.length > 0 && events.length === 0) {
    throw new Error("The events data contains no valid event records.");
  }

  const ids = new Set<string>();
  for (const event of events) {
    if (ids.has(event.id)) {
      throw new Error(`The events data contains a duplicate event ID: ${event.id}.`);
    }
    ids.add(event.id);
  }

  return events;
}
