import type { SampleAttendee } from "@/constants/mockAttendees";

/**
 * Selects a stable, event-specific set of 3–5 sample profiles.
 * The event ID is the seed, so React re-renders never reshuffle the avatars.
 */
export function getEventAttendeePreviews(
    eventId: string,
    attendees: readonly SampleAttendee[]
): SampleAttendee[] {
    if (attendees.length === 0) {
        return [];
    }

    const hash = Array.from(eventId).reduce(
        (value, character) =>
            (value * 31 + character.charCodeAt(0)) >>> 0,
        7
    );
    const count = Math.min(attendees.length, 3 + (hash % 3));
    const selected = [...attendees];

    let seed = hash || 1;
    for (let index = selected.length - 1; index > 0; index -= 1) {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        const swapIndex = seed % (index + 1);
        [selected[index], selected[swapIndex]] = [
            selected[swapIndex],
            selected[index],
        ];
    }

    return selected.slice(0, count);
}
