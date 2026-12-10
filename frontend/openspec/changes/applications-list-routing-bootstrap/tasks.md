# Tasks

## 1. Route and API Integration

- [x] 1.1 Configure the applications page as the `/` route using the existing React Router provider; verify the heading and list render at `/`.
- [x] 1.2 Replace the applications request with the configured Axios instance while preserving displayed fields; verify requests resolve to the existing `/api/applications` endpoint.
- [x] 1.3 Normalize HTTP and connection failures centrally in the configured Axios instance; verify failures produce consistent, user-friendly messages without exposing raw technical details.

## 2. Table Presentation and Validation

- [x] 2.1 Apply basic Bootstrap table classes and remove only conflicting table-specific CSS; verify the table renders with Bootstrap styling and the existing page layout remains intact.
- [x] 2.2 Run `npm run lint` and `npm run build`; verify both commands complete successfully.
- [x] 2.3 Manually verify successful data retrieval displays the returned application rows, then make the API fail or unavailable and verify the page displays the appropriate friendly error message.
