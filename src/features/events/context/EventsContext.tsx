import type { PropsWithChildren } from "react";
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useReducer,
} from "react";

import { pendingEventsRepository } from "@/services/data-sources/eventsRepository";
import { readRsvps, writeRsvps } from "@/services/storage/rsvpStorage";
import type { CommunityEvent, EventCategory } from "@/types/event";

import {
    eventsReducer,
    initialEventsState,
    selectMyEvents,
} from "../store/eventsReducer";

interface EventsContextValue {
    events: CommunityEvent[];
    rsvpedEventIds: string[];
    rsvpsHydrated: boolean;
    status: typeof initialEventsState.status;
    error: string | null;
    storageError: string | null;
    sourceName: string;
    toggleRsvp: (id: string) => void;
    refreshEvents: () => Promise<void>;
    getEvent: (id: string) => CommunityEvent | undefined;
    getEventsByCategory: (category: EventCategory | "All") => CommunityEvent[];
    myEvents: CommunityEvent[];
}

const EventsContext = createContext<EventsContextValue | null>(null);

export function EventsProvider({ children }: PropsWithChildren) {
    const [state, dispatch] = useReducer(eventsReducer, initialEventsState);

    const refreshEvents = useCallback(async () => {
        dispatch({ type: "LOAD_START" });

        try {
            dispatch({
                type: "LOAD_SUCCESS",
                events: await pendingEventsRepository.getEvents(),
            });
        } catch (error) {
            dispatch({
                type: "LOAD_ERROR",
                message:
                    error instanceof Error
                        ? error.message
                        : "Unable to load events.",
            });
        }
    }, []);

    useEffect(() => {
        let active = true;

        void readRsvps()
            .then((ids) => {
                if (active) {
                    dispatch({ type: "RESTORE_RSVPS", eventIds: ids });
                }
            })
            .catch((error: unknown) => {
                if (active) {
                    dispatch({
                        type: "STORAGE_ERROR",
                        message:
                            error instanceof Error
                                ? error.message
                                : "Saved RSVPs could not be restored.",
                    });
                }
            });

        void refreshEvents();

        return () => {
            active = false;
        };
    }, [refreshEvents]);

    useEffect(() => {
        if (!state.storageReady) return;

        void writeRsvps(state.rsvpedEventIds).catch((error: unknown) =>
            dispatch({
                type: "STORAGE_ERROR",
                message:
                    error instanceof Error
                        ? error.message
                        : "Your RSVP changes could not be saved.",
            }),
        );
    }, [state.rsvpedEventIds, state.storageReady]);

    const toggleRsvp = useCallback(
        (id: string) => dispatch({ type: "RSVP_TOGGLE", eventId: id }),
        [],
    );

    const value = useMemo<EventsContextValue>(
        () => ({
            events: state.events,
            rsvpedEventIds: state.rsvpedEventIds,
            rsvpsHydrated: state.rsvpsHydrated,
            status: state.status,
            error: state.error,
            storageError: state.storageError,
            sourceName: pendingEventsRepository.sourceName,
            toggleRsvp,
            refreshEvents,
            getEvent: (id) => state.events.find((event) => event.id === id),
            getEventsByCategory: (category) =>
                category === "All"
                    ? state.events
                    : state.events.filter((event) => event.category === category),
            myEvents: selectMyEvents(state),
        }),
        [state, toggleRsvp, refreshEvents],
    );

    return (
        <EventsContext.Provider value={value}>
            {children}
        </EventsContext.Provider>
    );
}

export function useEvents() {
    const value = useContext(EventsContext);

    if (!value) {
        throw new Error("useEvents must be used inside EventsProvider.");
    }

    return value;
}