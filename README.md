# Community Events App

A cross-platform community events application built with Expo, React Native and TypeScript.

## Features

- Expo Router screens for Discover, Event Detail, My Events and Host Profile.
- Responsive event grid: one column below 768px, two columns from 768px.
- Music, Sports, Tech, Food and Other category filters.
- Context API + `useReducer` for event and RSVP state.
- AsyncStorage persistence for RSVP event IDs.
- Web event paths at `/event/{id}` and native `eventsapp://event/{id}` links.
- Loading, empty, error and image fallback states.

## Data sources

The app supports two selectable sources, both normalized into the same
`CommunityEvent` model:

- **Mocki API**: `GET https://mocki.io/v1/a29f4230-c72c-4b81-976d-e2025f093cf9`
- **Bundled JSON**: `src/data/sample.json`

Both sources use a root-level JSON array. Each event includes `id`,
`title`, `category`, `description`, `date`, `location`,
`attendeeCount`, `imageUrl`, and a nested `host` object with `id`,
`name`, and optional `bio` / `avatarUrl`. Events from the same host reuse
the same host ID. The adapter maps source `date` to canonical `startsAt`.

Configure `EXPO_PUBLIC_EVENTS_SOURCE=api` or `local`. API mode falls back
to bundled JSON by default when the request or payload validation fails.
The Discover screen displays the active source, including fallback status.
Set `EXPO_PUBLIC_EVENTS_FALLBACK=false` to disable fallback.

Copy `.env.example` to `.env` and restart Expo after changing configuration.

The supplied data contains event descriptions and host biographies, but no
attendee profile records or host avatar URLs. Event Detail shows an honest
unavailable message for attendee profiles rather than inventing people.
RSVP counts are updated locally and RSVP IDs persist through AsyncStorage.

As of January 2, 2027, events dated before that date are past; events dated
January 10, 2027 onward can appear in upcoming events.

## Setup

Requirements: Node.js LTS, npm, and an Expo-compatible simulator/device or browser.

```bash
npm install
npm start
```

Run on each platform:

```bash
npm run ios
npm run android
npm run web
```

Run tests:

```bash
npm test -- --runInBand
```

## Architecture

- **Navigation:** Expo Router; route definitions live under `src/app/`.
- **State:** Context API + `useReducer` keeps event data and RSVP state
  predictable and prevents duplicate RSVP IDs.
- **Persistence:** AsyncStorage stores RSVP event IDs, not duplicate event
  records. Restoration is coordinated before persisting changes.
- **Data layer:** API and local JSON services use adapters outside UI screens.
- **Responsive UI:** Discover uses the 768px breakpoint.

## Verification

After pulling changes, run `npm test -- --runInBand`, `npx tsc --noEmit`,
and `npx expo-doctor`. Verify the remote API and image URLs in the running
app; repository edits alone do not prove the hosted service is reachable.
