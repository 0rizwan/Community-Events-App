import { SAMPLE_ATTENDEES } from "@/constants/mockAttendees";
import { getEventAttendeePreviews } from "@/utils/getEventAttendeePreviews";

describe("getEventAttendeePreviews", () => {
    it("returns a stable combination of three to five unique profiles per event", () => {
        const first = getEventAttendeePreviews("event-music-1", SAMPLE_ATTENDEES);
        const repeated = getEventAttendeePreviews("event-music-1", SAMPLE_ATTENDEES);

        expect(first).toHaveLength(repeated.length);
        expect(first.map((person) => person.id)).toEqual(
            repeated.map((person) => person.id)
        );
        expect(first.length).toBeGreaterThanOrEqual(3);
        expect(first.length).toBeLessThanOrEqual(5);
        expect(new Set(first.map((person) => person.id)).size).toBe(first.length);
    });

    it("can produce different combinations for different event IDs", () => {
        const combinations = [
            "event-music-1",
            "event-tech-2",
            "event-food-3",
            "event-sports-4",
            "event-community-5",
        ].map((eventId) =>
            getEventAttendeePreviews(eventId, SAMPLE_ATTENDEES)
                .map((person) => person.id)
                .join(",")
        );

        expect(new Set(combinations).size).toBeGreaterThan(1);
    });
});
