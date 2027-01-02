import {
    eventsReducer,
    initialEventsState,
    selectMyEvents,
} from "@/features/events/store/eventsReducer";
import type { CommunityEvent } from "@/types/event";

const event: CommunityEvent = {
    id: "event-1",
    title: "Community meetup",
    category: "Tech",
    startsAt: "2027-02-10T18:00:00.000Z",
    location: "Community Hall",
    attendeeCount: 10,
};

describe("RSVP store", () => {
    it("adds and removes an RSVP and keeps My Events in sync", () => {
        const restored = eventsReducer(initialEventsState, {
            type: "RESTORE_RSVPS",
            eventIds: [],
        });

        const loaded = eventsReducer(restored, {
            type: "LOAD_SUCCESS",
            events: [event],
        });

        const joined = eventsReducer(loaded, {
            type: "RSVP_TOGGLE",
            eventId: event.id,
        });

        expect(selectMyEvents(joined)).toEqual([
            { ...event, attendeeCount: 11 },
        ]);

        const reloaded = eventsReducer(joined, {
            type: "LOAD_SUCCESS",
            events: [event],
        });

        expect(selectMyEvents(reloaded)[0].attendeeCount).toBe(11);

        const left = eventsReducer(reloaded, {
            type: "RSVP_TOGGLE",
            eventId: event.id,
        });

        expect(selectMyEvents(left)).toEqual([]);
        expect(left.events[0].attendeeCount).toBe(10);
    });

    it("restores saved RSVP IDs after startup", () => {
        const restored = eventsReducer(initialEventsState, {
            type: "RESTORE_RSVPS",
            eventIds: [event.id, event.id],
        });

        const loaded = eventsReducer(restored, {
            type: "LOAD_SUCCESS",
            events: [event],
        });

        expect(loaded.rsvpedEventIds).toEqual([event.id]);
        expect(selectMyEvents(loaded)[0].attendeeCount).toBe(11);
    });
});