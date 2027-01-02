# Community Events App

A cross-platform community events application built with Expo, React Native and TypeScript.

## Current implementation

The application foundation includes:

- Expo Router routes for Discover, Event Detail, My Events and Host Profile.
- Responsive event cards: one column below 768px and two columns from 768px.
- Category filter controls for Music, Sports, Tech, Food and Other.
- Context API + `useReducer` for event and RSVP state.
- AsyncStorage persistence for RSVP event IDs.
- Reusable event cards, empty states and image fallbacks.
- Web route paths at `/event/{id}` and native scheme `eventsapp://event/{id}`.
- Reducer, storage and EventCard RSVP tests.

## Data sources

The app supports two independently selectable sources that normalize into the
same `CommunityEvent` model:

- **Mocki API** (default): `GET https://mocki.io/v1/a29f4230-c72c-4b81-976d-e2025f093cf9`
- **Bundled JSON**: `src/data/sample.json`

The source is selected with `EXPO_PUBLIC_EVENTS_SOURCE=api` or
`EXPO_PUBLIC_EVENTS_SOURCE=local`. API mode falls back to the bundled JSON by
default if the request or payload validation fails. The Discover screen displays
the active source, including when fallback is used. Set
`EXPO_PUBLIC_EVENTS_FALLBACK=false` to disable fallback.

Copy `.env.example` to `.env` to configure these values, then restart Expo
after changing them.

The supplied records include event identity, title, category, date, location,
attendee count, host name and cover image. They do not include descriptions,
host biographies/avatars, or attendee profiles/avatars. The app therefore
shows explicit unavailable-content messages instead of inventing those details.
The provided event dates are all in 2025/early 2026, so they are historical as
of January 2027; the upcoming My Events section will remain empty for these
records unless the source is updated with future events.

## Requirements

- Node.js LTS
- npm
- Expo-compatible iOS Simulator, Android emulator/device, or web browser

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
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
npm test
```

## Technical decisions

### Navigation

Expo Router owns navigation and route definitions live under `src/app/`. Dynamic event and host routes use route parameters. The `eventsapp` scheme is configured in `app.json`; Expo Router maps the same route to native deep links and web paths.

### State management

Context API + `useReducer` keeps event data and RSVP state in one predictable application store. Reducer actions make attendee-count changes deterministic and prevent duplicate RSVP IDs. Screens consume state through the `useEvents` hook.

### Persistence

AsyncStorage stores only RSVP event IDs, not a duplicate copy of event data. The app restores IDs before allowing RSVP changes to be persisted, avoiding the common startup race where an initial empty state overwrites saved RSVPs.

### Component architecture

Route components compose focused reusable components such as `EventCard`, `Screen` and `EmptyState`. Source-specific parsing and network access stay outside UI components.

### Responsive layout

The Discover feed switches between one and two columns using the 768px breakpoint. Card width is derived from the available layout width.

## Verification status

Tests and Expo checks must be executed in an environment with dependencies installed. The current development container cannot reach GitHub or the npm registry, so no test, typecheck, lint or web-build result is claimed yet. The lockfile must be regenerated with the final Expo-compatible dependency resolution before using `npm ci`.
