import { adaptApiEvents } from "@/adapters/apiEventAdapter";

const sourceEvent = {
  id: "evt-001",
  title: "Dubai Tech Meetup",
  category: "Tech",
  description: "A developer community meetup.",
  date: "2027-01-15T18:00:00Z",
  location: "Dubai Internet City",
  attendeeCount: 142,
  host: {
    id: "host-001",
    name: "GDG Dubai",
    bio: "A developer community.",
  },
  imageUrl: "https://example.com/event.jpg",
};

describe("adaptApiEvents", () => {
  it("normalizes the root array and nested host into the app event model", () => {
    const [event] = adaptApiEvents([sourceEvent]);

    expect(event).toMatchObject({
      id: "evt-001",
      title: "Dubai Tech Meetup",
      startsAt: "2027-01-15T18:00:00.000Z",
      description: "A developer community meetup.",
      host: {
        id: "host-001",
        name: "GDG Dubai",
        bio: "A developer community.",
      },
    });
  });

  it("keeps a shared host ID across multiple events", () => {
    const events = adaptApiEvents([
      sourceEvent,
      { ...sourceEvent, id: "evt-002", title: "Second meetup" },
    ]);

    expect(events[0].host?.id).toBe(events[1].host?.id);
  });

  it("rejects an object wrapper instead of the required root array", () => {
    expect(() => adaptApiEvents({ events: [sourceEvent] })).toThrow(
      "The events data must be a JSON array.",
    );
  });
});
