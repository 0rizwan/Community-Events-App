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

## Data integration status

The replacement API and local JSON sources are pending from the assignment team. No event records have been fabricated or bundled as production content. The repository currently uses an explicitly empty repository implementation so the app can be developed without coupling screens to an unverified schema.

When the corrected sources arrive, implement independent source adapters that validate their payloads and normalize them to the canonical `CommunityEvent` model in `src/types/event.ts`. The source selection belongs in `src/services/data-sources/`; screens and components must remain source-agnostic.

The event model supports optional descriptions, host profiles and attendee details. The UI displays clear fallback copy when a source does not provide those optional details.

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
