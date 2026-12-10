# Spec Delta

## Purpose

This capability presents existing job application records on the frontend's main page so users can review their applications in one place.

## ADDED Requirements

### Requirement: Applications are listed on the main route
The frontend SHALL display the applications page when the user navigates to `/`.

#### Scenario: Open the main route
- **WHEN** the user navigates to `/`
- **THEN** the page displays the Job Application Tracker heading and applications table

### Requirement: Applications are displayed in a table
The applications table SHALL show the company, job title, location, status, and date for every application returned by the existing applications API.

#### Scenario: Applications are returned
- **WHEN** the applications API returns one or more applications
- **THEN** the table displays one row per application with its company, job title, location, status, and date

### Requirement: Application loading failures use consistent, user-friendly messages
The applications page SHALL show an accessible, user-friendly message when applications cannot be loaded, without exposing raw technical error details.

#### Scenario: The API returns an error response
- **WHEN** the applications API returns an unsuccessful HTTP response
- **THEN** the page displays a consistent, user-friendly error message and does not expose raw response details

#### Scenario: The API cannot be reached
- **WHEN** the applications API request fails without receiving a response
- **THEN** the page displays a user-friendly connection error and does not expose raw technical details
