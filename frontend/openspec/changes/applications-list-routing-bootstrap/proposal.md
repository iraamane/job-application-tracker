# Proposal

## Why

The applications list currently uses native `fetch` and is rendered without React Router route configuration or Bootstrap table styling. Aligning it with the frontend's configured Axios client, router, and Bootstrap will establish a consistent foundation for the main page, which can later include application statistics.

## What Changes

- Render the applications main page at `/` using React Router.
- Fetch and display applications through the configured Axios instance while preserving the existing fields and presenting API failures with consistent, user-friendly messages.
- Centralize API error normalization in the configured Axios instance so features do not duplicate error-processing logic.
- Apply basic Bootstrap table styling to the applications table.
- Keep version 1 single-user, without authentication, multi-user support, or deployment; leave statistics unimplemented and make no backend changes.

## Capabilities

### New Capabilities

- `applications-list`: Display the applications list on the main route using data from the existing applications API.

### Modified Capabilities

None.

## Impact

- Frontend routing and application entry point (`src/main.tsx`, `src/App.tsx`).
- Applications list and API access (`src/application/`), using the existing `src/api/axiosInstance.ts`.
- Bootstrap styling for the table; no new dependencies.
- Existing backend `GET /api/applications` contract remains unchanged.
