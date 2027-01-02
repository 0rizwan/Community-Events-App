import type { ApiEventRecord } from "@/adapters/apiEventAdapter";

export const EVENTS_API_URL =
  "https://mocki.io/v1/a29f4230-c72c-4b81-976d-e2025f093cf9";

export async function fetchEvents(): Promise<unknown> {
  const response = await fetch(EVENTS_API_URL, {
    method: "GET",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`Events API request failed (${response.status}).`);
  }

  return (await response.json()) as unknown;
}
