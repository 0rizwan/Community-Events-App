export interface SampleAttendee {
    id: string;
    name: string;
    avatarUrl: string;
}

/**
 * Presentation-only profiles. These are intentionally not part of event data,
 * RSVP state, attendee counts, or persisted storage.
 */
export const SAMPLE_ATTENDEES: readonly SampleAttendee[] = [
    {
        id: "sample-attendee-1",
        name: "Ava",
        avatarUrl: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        id: "sample-attendee-2",
        name: "Noah",
        avatarUrl: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
        id: "sample-attendee-3",
        name: "Mia",
        avatarUrl: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
        id: "sample-attendee-4",
        name: "Ethan",
        avatarUrl: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
        id: "sample-attendee-5",
        name: "Zara",
        avatarUrl: "https://randomuser.me/api/portraits/women/21.jpg",
    },
];
