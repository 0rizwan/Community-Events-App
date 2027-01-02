import { fireEvent, render, screen } from "@testing-library/react-native";
import { useState } from "react";

import { EventCard } from "@/components/EventCard";
import type { CommunityEvent } from "@/types/event";

const baseEvent: CommunityEvent = {
    id: "event-1",
    title: "Community meetup",
    category: "Tech",
    startsAt: "2027-02-10T18:00:00.000Z",
    location: "Community Hall",
    attendeeCount: 10,
};

function EventCardHarness() {
    const [going, setGoing] = useState(false);

    const event = {
        ...baseEvent,
        attendeeCount: baseEvent.attendeeCount + (going ? 1 : 0),
    };

    return (
        <EventCard
            event={event}
            isRsvped={going}
            onToggleRsvp={() => setGoing((value) => !value)}
            onPress={() => undefined}
        />
    );
}

describe("EventCard RSVP", () => {
    it("updates the RSVP label and attendee count when toggled", async () => {
        await render(<EventCardHarness />);

        await fireEvent.press(
            screen.getByRole("button", { name: "RSVP to event" }),
        );

        expect(screen.getByText(/11\\s+attending/)).toBeTruthy();
        expect(screen.getByText("✓ Going")).toBeTruthy();

        await fireEvent.press(screen.getByRole("button", { name: "Cancel RSVP" }));

        expect(screen.getByText(/10\\s+attending/)).toBeTruthy();
        expect(screen.getByText("＋ RSVP")).toBeTruthy();
    });
});