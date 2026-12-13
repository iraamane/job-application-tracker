# Proposal

## Why

The frontend can currently list and display applications, but it does not support the complete application lifecycle exposed by the backend. Completing create, view, edit, and delete flows will turn the existing table into a usable single-user application tracker while preserving its current overview behavior.

## What Changes

- Add an "Add Application" entry point above the existing applications table.
- Add View, Edit, and Delete actions to every application row.
- Add create and edit forms using a shared application form component where practical.
- Add an application detail view and require native `window.confirm()` before deletion.
- Add loading, empty, success, and user-facing error states for application operations.
- Add one shared error-normalization function that turns backend messages, HTTP 400 field-validation maps, network failures, timeouts, and unexpected responses into a simple `{ message, fieldErrors? }` shape. Keep error presentation in feature components.
- Preserve backend-managed default sorting and the existing table fields.
- Submit complete PUT updates with required company, job title, date, and status; send explicit nulls to clear optional location and notes.
- Do not add statistics, charts, dashboard placeholders or API calls, Documents, Interviews, Offers, sorting controls, authentication, multi-user support, or deployment behavior. Keep the overview page and application table as separate component responsibilities for a future dashboard section.
- Implement in numbered task groups; after each group, stop and wait for user review and approval before continuing.

## Capabilities

### New Capabilities

- `application-management`: CRUD, application overview actions, form behavior, detail display, and operation states.
- `api-error-handling`: Centralized, type-safe extraction and normalization of backend and transport errors for reusable frontend features.

### Modified Capabilities

None.

## Impact

- Frontend application feature: routes, table actions, create/edit/detail screens or dialogs, shared form fields, delete confirmation, and operation feedback.
- Shared API error handling: a small `ApiError` shape and one normalization function used by feature error handlers.
- Existing backend `GET`, `POST`, `PUT`, and `DELETE /api/applications` contracts remain unchanged.
- No backend, database, dependency, Documents, Interviews, Offers, or sorting changes.
