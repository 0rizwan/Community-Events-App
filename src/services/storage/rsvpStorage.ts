import AsyncStorage from "@react-native-async-storage/async-storage";

const RSVP_STORAGE_KEY = "@community-events/rsvps/v1";

export async function readRsvps(): Promise<string[]> {
  const raw = await AsyncStorage.getItem(RSVP_STORAGE_KEY);

  if (!raw) return [];

  const parsed: unknown = JSON.parse(raw);

  if (!Array.isArray(parsed)) return [];

  return [
    ...new Set(
      parsed.filter((item): item is string => typeof item === "string"),
    ),
  ];
}

export async function writeRsvps(ids: string[]): Promise<void> {
  await AsyncStorage.setItem(
    RSVP_STORAGE_KEY,
    JSON.stringify([...new Set(ids)]),
  );
}

export const rsvpStorageKey = RSVP_STORAGE_KEY;