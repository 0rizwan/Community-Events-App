export const EVENTS_API_URL = "https://mocki.io/v1/9b290369-cc4a-43e0-b7bd-54dbf2e9fadc";

const REQUEST_TIMEOUT_MS = 10_000;

export async function fetchEvents(): Promise<unknown> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(EVENTS_API_URL, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Events API request failed (${response.status}).`);
    }

    return (await response.json()) as unknown;
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error("Events API request timed out. Please check your connection.");
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}
