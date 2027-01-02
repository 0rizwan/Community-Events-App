import type { CommunityEvent, EventsLoadStatus } from "@/types/event";

export interface EventsState {
  events: CommunityEvent[];
  rsvpedEventIds: string[];
  rsvpsHydrated: boolean;
  storageReady: boolean;
  status: EventsLoadStatus;
  error: string | null;
  storageError: string | null;
}

export type EventsAction =
  | { type: "LOAD_START" }
  | { type: "LOAD_SUCCESS"; events: CommunityEvent[] }
  | { type: "LOAD_ERROR"; message: string }
  | { type: "RSVP_TOGGLE"; eventId: string }
  | { type: "RESTORE_RSVPS"; eventIds: string[] }
  | { type: "STORAGE_ERROR"; message: string };

export const initialEventsState: EventsState = {
  events: [],
  rsvpedEventIds: [],
  rsvpsHydrated: false,
  storageReady: false,
  status: "idle",
  error: null,
  storageError: null,
};

export function eventsReducer(
  state: EventsState,
  action: EventsAction,
): EventsState {
  switch (action.type) {
    case "LOAD_START":
      return {
        ...state,
        status: "loading",
        error: null,
      };

    case "LOAD_SUCCESS":
      return {
        ...state,
        events: action.events.map((event) =>
          state.rsvpedEventIds.includes(event.id)
            ? {
              ...event,
              attendeeCount: event.attendeeCount + 1,
            }
            : event,
        ),
        status: action.events.length ? "success" : "empty",
        error: null,
      };

    case "LOAD_ERROR":
      return {
        ...state,
        status: "error",
        error: action.message,
      };

    case "RESTORE_RSVPS": {
      const ids = [...new Set(action.eventIds)];
      const before = new Set(state.rsvpedEventIds);
      const after = new Set(ids);

      return {
        ...state,
        rsvpedEventIds: ids,
        rsvpsHydrated: true,
        storageReady: true,
        events: state.events.map((event) => {
          const was = before.has(event.id);
          const is = after.has(event.id);

          return was === is
            ? event
            : {
              ...event,
              attendeeCount: Math.max(
                0,
                event.attendeeCount + (is ? 1 : -1),
              ),
            };
        }),
      };
    }

    case "RSVP_TOGGLE": {
      if (!state.rsvpsHydrated) return state;

      const joined = state.rsvpedEventIds.includes(action.eventId);

      return {
        ...state,
        rsvpedEventIds: joined
          ? state.rsvpedEventIds.filter((id) => id !== action.eventId)
          : [...state.rsvpedEventIds, action.eventId],
        events: state.events.map((event) =>
          event.id !== action.eventId
            ? event
            : {
              ...event,
              attendeeCount: Math.max(
                0,
                event.attendeeCount + (joined ? -1 : 1),
              ),
            },
        ),
      };
    }

    case "STORAGE_ERROR":
      return {
        ...state,
        storageError: action.message,
        rsvpsHydrated: true,
        storageReady: false,
      };

    default:
      return state;
  }
}

export function selectMyEvents(state: EventsState): CommunityEvent[] {
  return state.events.filter((event) =>
    state.rsvpedEventIds.includes(event.id),
  );
}