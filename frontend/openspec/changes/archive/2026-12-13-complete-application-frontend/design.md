# Design

## Context

See proposal.md for motivation and the application-management and api-error-handling specs for requirements. The frontend already has React Router, a feature folder under `src/application/`, Axios, and Bootstrap. The backend contract is:

- `GET /api/applications`: sorted list, `200`
- `GET /api/applications/{id}`: application detail, `200` or `404`
- `POST /api/applications`: create, `201` or `400`
- `PUT /api/applications/{id}`: full update, `200`, `400`, or `404`
- `DELETE /api/applications/{id}`: delete, `204` or `404`

Backend field limits are 150 characters for company/job title/location and 2000 for notes. Company, job title, and date are required for create; company, job title, date, and status are required for update. Location and notes are optional for both. Create requests do not accept status; the entity default remains `APPLIED`. Status values are `APPLIED`, `ACCEPTED`, `REJECTED`, and `CANCELED`.
`PUT` maps all update request fields onto the existing entity. Optional location and notes can therefore be cleared by explicitly sending `null`.

## Goals / Non-Goals

**Goals:**
- Preserve the existing applications overview and add create/view/edit/delete flows.
- Keep overview-page composition separate from the application table component so a future dashboard section can be added above it without restructuring the table.
- Reuse the existing Axios instance and application feature structure.
- Reuse one application form for create and edit modes.
- Separate centralized API error interpretation from UI presentation.
- Keep table structure ready for later Documents, Interviews, and Offers columns.

**Non-Goals:**
- Implement Documents, Interviews, Offers, sorting controls, authentication, multi-user behavior, or deployment.
- Implement statistics, charts, placeholder dashboard sections, or statistics API calls.
- Add generic form engines or custom UI libraries.
- Change backend endpoints or database behavior.

## Decisions

- Use nested routes under the existing application feature: `/` for the overview, `/applications/new` for create, `/applications/:id` for detail, and `/applications/:id/edit` for edit.
- Keep the existing table columns and append an Actions column in this change. Do not add or reserve future feature columns now.
- Keep the overview page responsible for page-level composition and the application table responsible for listing/table actions. The future overview may compose a statistics/dashboard section above the table, but this change adds no statistics component, placeholder, or API call.
- Use a single `ApplicationForm` in `src/application/` with create and edit props. Create initializes date to today's local datetime and omits status; edit populates the DTO, requires company/job title/date/status, and includes the status select.
- Treat the `datetime-local` control value as a local datetime string. Build the default using local date/time parts and submit the control value without `Date.toISOString()` or UTC conversion so it matches Spring `LocalDateTime`.
- Submit the full PUT payload. Send `null` for cleared optional location or notes, rather than omitting the keys or sending values that preserve the stored content.
- Use Bootstrap alerts, buttons, table, and form classes. Loading and submissions use simple text or disabled controls; no custom CSS or animation is needed.
- Use native React form state and controlled fields. Field validation messages remain local to the form and come from the centralized Axios error shape.
- Use native `window.confirm()` for delete confirmation; do not build a modal or confirmation component for this feature.
- Refresh or navigate back to `/` after successful create/delete and show success feedback there. Edit and detail success/error behavior should remain in their respective routes.
- Expand `src/application/applicationDto.ts` with create, update, and status types matching backend request and response contracts.
- Extend `src/application/applicationApi.ts` with list, get, create, update, and delete functions using the configured Axios instance.
- Define a small shared error shape: `ApiError { message: string; fieldErrors?: Record<string, string> }`.
- Keep Axios configured for the API base URL and timeout. Use one shared function to normalize caught `unknown` values: preserve non-empty backend messages, accept field maps only for HTTP 400 with a non-empty object of string values, and provide clear network/timeout messages or a safe fallback. Do not normalize the same failure in both an Axios interceptor and a feature catch handler.
- In components, catch errors as `unknown`, pass them to the shared normalizer, and present only its message or field errors. Components do not inspect Axios response data or cast caught errors.

## Error Handling

- The shared normalizer SHALL preserve a recognized backend general message instead of replacing it with generic text.
- Field-validation payloads SHALL remain in a field map with the original field names.
- No-response failures SHALL produce a frontend connection message.
- Timeout failures SHALL produce a frontend timeout message.
- Unsupported payloads and non-Axios failures SHALL produce one safe fallback message.
- The normalized `ApiError` SHALL contain only a message and optional field errors; components SHALL present these values and SHALL NOT parse Axios response payloads.

## Risks / Trade-offs

- Separate create/edit routes add pages but preserve direct navigation and browser history → Use a small route set and shared form rather than modal state.
- Axios interceptor changes may affect future features and existing calls → Keep the result shape small and preserve a safe fallback for unknown payloads.
- A UTC conversion can shift the user's selected datetime → Submit the local `datetime-local` string unchanged and verify the request payload has no timezone suffix or offset conversion.
- Unexpected error payloads can be malformed or unsafe → Validate the supported response structure and use a generic safe fallback for all other cases.

## Assumptions

- Create and edit screens are route-based, using the paths specified above.
- Success feedback may be transient and does not require a toast dependency.
- The backend's delete endpoint is successful with `204 No Content`.
- The backend sorts list results; the frontend does not sort or add sort controls.
