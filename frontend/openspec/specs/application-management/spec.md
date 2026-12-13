# Application Management Specification

## Purpose

This capability provides the complete frontend lifecycle for job applications: overview, creation, detail viewing, editing, deletion, and operation feedback.

## Requirements

### Requirement: Application overview remains the central page
The main applications route SHALL preserve the existing table and add an "Add Application" action above it. Table rows SHALL retain company, job title, location, status, and date columns and SHALL include an Actions column. The frontend SHALL preserve backend-managed ordering and SHALL NOT add sorting controls or future feature columns.

#### Scenario: Applications are available
- **WHEN** the overview request succeeds and returns applications
- **THEN** the page shows the Add Application button and one row per application with table fields and View, Edit, and Delete actions

#### Scenario: No applications exist
- **WHEN** the overview request succeeds and returns an empty collection
- **THEN** the page shows a clear empty state and the Add Application button

#### Scenario: Applications are loading or loading fails
- **WHEN** the overview request is in progress or fails
- **THEN** the page shows an appropriate loading or accessible error state

### Requirement: Users can create an application
The create flow SHALL use a native form, default the application date to today in local time, and allow company, job title, date, location, and notes to be submitted. The initial status SHALL be assigned by the backend. Datetime-local values SHALL be sent as local `LocalDateTime` values without converting them to UTC.

#### Scenario: Create succeeds
- **WHEN** the user submits valid create data
- **THEN** the application is created and the overview refreshes or transitions to a success state showing the new application

#### Scenario: Create validation fails
- **WHEN** the backend returns field-specific validation errors
- **THEN** the form shows each message beside or below its corresponding field and retains the entered values

### Requirement: Users can view complete application details
The detail view SHALL display all application fields returned by the backend, including notes and fields not shown in the table.

#### Scenario: Application exists
- **WHEN** the user chooses View for an application
- **THEN** the page shows the complete application details

#### Scenario: Application no longer exists
- **WHEN** a detail or operation request returns not found
- **THEN** the page shows the backend general error message and does not show stale application content

### Requirement: Users can edit an application
The edit flow SHALL load existing application data and submit a complete update. Company, job title, date, and status are required; location and notes are optional. Clearing either optional field SHALL clear its stored backend value. Datetime-local values SHALL be sent as local `LocalDateTime` values without converting them to UTC.

#### Scenario: Edit succeeds
- **WHEN** the user submits an update with company, job title, date, and status and optional location or notes left blank
- **THEN** the application is updated and a success state is shown

#### Scenario: An optional field is cleared
- **WHEN** the user clears location or notes and saves the full update
- **THEN** the corresponding stored value is cleared by the backend

#### Scenario: A required update field is missing
- **WHEN** the user submits an update without company, job title, date, or status
- **THEN** the form prevents submission and identifies the required field

#### Scenario: Edit validation fails
- **WHEN** the backend returns field-specific validation errors
- **THEN** the form preserves entered values and displays validation messages alongside their fields

### Requirement: Users can delete an application with confirmation
The delete action SHALL call native `window.confirm()` and SHALL request deletion only when the user confirms.

#### Scenario: Delete is confirmed
- **WHEN** the user confirms deletion for an existing application
- **THEN** the application is deleted and the overview refreshes or removes the deleted row

#### Scenario: Delete is cancelled
- **WHEN** the user cancels the confirmation
- **THEN** no delete request is sent and the application remains unchanged

### Requirement: CRUD operations provide clear feedback
Create, edit, delete, and detail operations SHALL expose loading feedback and SHALL show success or accessible error feedback as applicable.

#### Scenario: An operation is in progress
- **WHEN** a create, edit, detail, or delete request is pending
- **THEN** the UI shows loading feedback and prevents duplicate submissions where applicable

#### Scenario: An operation succeeds
- **WHEN** an operation completes successfully
- **THEN** the UI shows a brief success state appropriate to the operation
