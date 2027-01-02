import { adaptApiEvents } from "@/adapters/apiEventAdapter";
import { adaptLocalEvents } from "@/adapters/localEventAdapter";
import localEvents from "@/data/sample.json";
import { fetchEvents } from "@/services/api/eventsApi";
import type { CommunityEvent } from "@/types/event";

export type EventsSource = "api" | "local";

const configuredSource: EventsSource =
  process.env.EXPO_PUBLIC_EVENTS_SOURCE === "local" ? "local" : "api";
const allowLocalFallback = process.env.EXPO_PUBLIC_EVENTS_FALLBACK !== "false";

export interface EventsRepository {
  readonly sourceName: string;
  getEvents(): Promise<CommunityEvent[]>;
}

function loadLocalEvents(): CommunityEvent[] {
  return adaptLocalEvents(localEvents);
}

export function createEventsRepository(): EventsRepository {
  let activeSourceName =
    configuredSource === "local" ? "Local JSON" : "Mocki API";

  return {
    get sourceName() {
      return activeSourceName;
    },

    async getEvents() {
      if (configuredSource === "local") {
        activeSourceName = "Local JSON";
        return loadLocalEvents();
      }

      try {
        const events = adaptApiEvents(await fetchEvents());
        activeSourceName = "Mocki API";
        return events;
      } catch (error) {
        if (!allowLocalFallback) throw error;

        const events = loadLocalEvents();
        activeSourceName = "Local JSON (API fallback)";
        return events;
      }
    },
  };
}

export const eventsRepository = createEventsRepository();
