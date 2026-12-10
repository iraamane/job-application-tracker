# Design

## Context

See proposal.md for motivation and specs/applications-list/spec.md for required behavior. `main.tsx` already provides `BrowserRouter` and imports Bootstrap CSS. The configured Axios instance has base URL `/api`; the backend exposes `GET /api/applications`, and Vite proxies `/api` to the backend. The applications API currently uses native `fetch`, and the table has generic CSS rules that would override Bootstrap table styling.

## Goals / Non-Goals

**Goals:**
- Use React Router to match the main page at `/`.
- Reuse the configured Axios instance for the existing applications endpoint.
- Use Bootstrap's standard table classes without conflicting custom table styles.

**Non-Goals:**
- Add statistics, new API behavior, dependencies, or backend changes.
- Add custom layout or visual polish beyond the existing page styling.
- Add authentication, multi-user support, or deployment as part of version 1.

## Decisions

- Keep the existing `BrowserRouter` provider in `main.tsx` and define the `/` route in `App.tsx`. This uses the already-installed router without adding another provider or routing abstraction.
- Request `/applications` through the configured Axios instance. Its `/api` base URL resolves this to `/api/applications`, matching the existing backend endpoint and Vite proxy. This is preferred over duplicating the base URL in the feature API.
- Normalize API failures once in the configured Axios instance's response error interceptor. Use a short, user-friendly message for server responses and a separate connection message when there is no response; do not expose raw technical details. Feature components can display the normalized `Error.message` without repeating status/network interpretation.
- Apply Bootstrap's `table` and `table-striped` classes to the existing table markup. Remove only the conflicting table-specific CSS rules; retain the existing body and main layout styles.
- Keep fetching and row mapping in the existing applications table component. Its catch block only displays the normalized message, without feature-specific API error parsing.

## Risks / Trade-offs

- Existing generic table CSS can override Bootstrap defaults → Remove the table, header, and cell rules while leaving unrelated page styles intact.
- The Axios base URL is a relative `/api` path → Keep the Vite `/api` proxy unchanged so local requests reach the existing backend.
- A centralized message may be less specific than a feature-specific error → Use clear, actionable messages that are suitable across features and avoid exposing technical details.

## Migration Plan

No data or backend migration is required. Rollback consists of restoring the existing direct page render, native request, and table styling if the route-based presentation needs to be reverted.
