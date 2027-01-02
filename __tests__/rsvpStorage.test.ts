jest.mock("@react-native-async-storage/async-storage", () => ({
    __esModule: true,
    default: {
        getItem: jest.fn(),
        setItem: jest.fn(),
    },
}));

import AsyncStorage from "@react-native-async-storage/async-storage";

import {
    readRsvps,
    rsvpStorageKey,
    writeRsvps,
} from "@/services/storage/rsvpStorage";

const storage = AsyncStorage as jest.Mocked<typeof AsyncStorage>;

describe("RSVP persistence", () => {
    beforeEach(() => jest.clearAllMocks());

    it("persists and restores unique event IDs", async () => {
        storage.setItem.mockResolvedValue(undefined);
        storage.getItem.mockResolvedValue(
            JSON.stringify(["event-1", "event-1", "event-2"]),
        );

        await writeRsvps(["event-1", "event-1", "event-2"]);

        expect(storage.setItem).toHaveBeenCalledWith(
            rsvpStorageKey,
            JSON.stringify(["event-1", "event-2"]),
        );

        await expect(readRsvps()).resolves.toEqual(["event-1", "event-2"]);
    });

    it("returns an empty list when storage is empty", async () => {
        storage.getItem.mockResolvedValue(null);

        await expect(readRsvps()).resolves.toEqual([]);
    });
});