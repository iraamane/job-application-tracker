# API Error Handling Specification

## Purpose

This capability provides one reusable frontend mechanism for translating Axios failures into safe messages and field-validation data for application and future feature forms.

## Requirements

### Requirement: General backend errors remain visible
The frontend SHALL preserve a non-empty string `message` returned by the backend and present it to the user instead of replacing it with a generic HTTP message.

#### Scenario: Backend general error response
- **WHEN** an API request receives a JSON response containing a non-empty string `message`
- **THEN** the frontend exposes that message for accessible UI presentation

### Requirement: Field validation errors remain associated with fields
The frontend SHALL recognize field-specific validation errors only on HTTP 400 responses whose payload is a non-empty object mapping string field names to string messages.

#### Scenario: Backend field validation response
- **WHEN** an API request receives HTTP 400 with a non-empty JSON object of string field names and messages
- **THEN** the frontend exposes each field and message so the form can render it beside the matching field

#### Scenario: Payload resembles field errors but does not match the contract
- **WHEN** a field-validation-like payload has a non-400 status, is empty, or contains non-string entries
- **THEN** the frontend does not treat it as field validation and instead applies general-message extraction or a safe fallback

### Requirement: Transport failures receive frontend-generated messages
The frontend SHALL generate appropriate user-facing messages for network failures and request timeouts.

#### Scenario: Network failure
- **WHEN** Axios receives no HTTP response because the network or server is unavailable
- **THEN** the frontend provides a clear connection failure message

#### Scenario: Request timeout
- **WHEN** the configured Axios timeout is exceeded
- **THEN** the frontend provides a clear timeout message

### Requirement: Unexpected responses use safe fallbacks
The frontend SHALL use a safe fallback message when an error response is not a supported backend format, without exposing raw payloads or technical implementation details.

#### Scenario: Unexpected error payload
- **WHEN** an API failure contains no recognized general or field-validation format
- **THEN** the frontend provides a safe fallback message without exposing raw response objects or implementation details

### Requirement: Error processing is separate from presentation
The frontend SHALL expose normalized errors as `ApiError { message: string; fieldErrors?: Record<string, string> }`. One shared function SHALL normalize caught values from API requests; feature components SHALL use its result for presentation without duplicating response parsing or blindly casting errors.

#### Scenario: Future feature handles an API error
- **WHEN** another frontend feature receives an API error
- **THEN** it can pass the caught value to the shared normalizer and present the returned message or field errors without feature-specific response parsing
