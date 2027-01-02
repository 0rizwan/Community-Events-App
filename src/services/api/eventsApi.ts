export const EVENTS_API_URL = "https://mocki.io/v1/d9897750-0bec-4d24-966f-49fb8676e7bf";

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
