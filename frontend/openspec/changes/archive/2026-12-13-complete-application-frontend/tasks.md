# Tasks

Implementation cadence: complete one numbered group at a time. At each group boundary, mark its tasks complete, report the changes and verification results, then stop and wait for the user's review and approval before starting the next group.

## 1. API Contracts and Error Handling

- [x] 1.1 Model application DTOs, create/update payloads, and status values from the backend contract; verify required versus optional fields match the backend requests.
- [x] 1.2 Implement list, get, create, update, and delete calls with the configured Axios instance; verify endpoint paths, methods, and `204` delete handling.
- [x] 1.3 Define `ApiError` as a message with optional field errors and implement one shared normalizer for backend messages, HTTP 400 field maps, network failures, timeouts, and safe fallbacks without error-kind variants or a separate guard.
- [x] 1.4 Update API error consumers to pass caught `unknown` values to the shared normalizer and present its result without repeated parsing or casts; verify general messages, transport errors, and malformed/non-400 validation-like responses.

## 2. Application Routes and Overview

- [x] 2.1 Add routes for `/`, `/applications/new`, `/applications/:id`, and `/applications/:id/edit`; verify direct navigation works and `/` remains the central overview.
- [x] 2.2 Keep overview-page composition separate from the ApplicationTable responsibility; preserve table fields and backend-managed ordering, and add the Add Application action and View/Edit/Delete row actions. Verify the overview can later place a dashboard above the table without adding statistics, placeholders, API calls, sorting controls, or future feature columns now.
- [x] 2.3 Implement overview loading, empty, success, and accessible error states; verify empty data is distinct from loading/failure and list refresh behavior is ready for successful mutations.

## 3. Shared Form and Create

- [x] 3.1 Implement the reusable native ApplicationForm with controlled values and mode-specific props/callbacks, required company/job title/date fields, optional location/notes, and field-level errors; verify edit mode includes status while create mode cannot submit it.
- [x] 3.2 Implement create with today's local datetime default and no status field; verify submitted datetime has no UTC conversion and validation errors preserve values and appear beside matching fields.
- [x] 3.3 Verify a successful create shows appropriate success feedback and the new application appears in the overview.

## 4. Detail and Edit

- [x] 4.1 Implement complete application details, including notes and status; verify loading, not-found, and general API error states.
- [x] 4.2 Implement edit population and status selection; require company, job title, date, and status while allowing location and notes to be cleared.
- [x] 4.3 Submit a complete PUT payload with `null` for cleared optional fields; verify required-field errors prevent submission, cleared values are represented as null, datetime remains local, and backend validation appears beside fields.
- [x] 4.4 Verify successful edit feedback and updated data are reflected in the detail/overview.

## 5. Delete

- [x] 5.1 Use native `window.confirm()` before deletion; verify cancel sends no request and confirm sends one delete request.
- [x] 5.2 Handle delete loading, success, not-found, and unexpected error feedback; verify successful deletion removes the row from the overview.

## 6. Integration Verification

- [x] 6.1 Run `npm run lint` and `npm run build`; verify both pass after the refactor.
- [x] 6.2 Manually verify list/create/view/edit/delete flows, empty and loading states, and route navigation against the backend.
- [x] 6.3 Manually verify general backend messages, HTTP 400 field errors, malformed and non-400 error payloads, network failures, timeouts, local datetime serialization, and optional-field clearing.
