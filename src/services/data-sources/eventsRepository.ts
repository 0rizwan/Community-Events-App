import type { CommunityEvent } from "@/types/event";

export interface EventsRepository {
    readonly sourceName: string;
    getEvents(): Promise<CommunityEvent[]>;
}

/** A deliberate empty source until the corrected assignment data is supplied. */
export const pendingEventsRepository: EventsRepository = {
    sourceName: "Awaiting event data source",

    async getEvents() {
        return [];
    },
};