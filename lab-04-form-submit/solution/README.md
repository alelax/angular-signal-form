# Lab 4: Form Submission

## Overview

This lab covers form submission handling with Signal Forms. You'll learn how to process form data, communicate with a backend API, handle responses, and map validation errors from the server back into the form.

## Learning Goals

- Implement form submission using the `submit` helper
- Understand how submission only proceeds when the form is valid
- Send form data to a backend API
- Handle successful submissions with user feedback
- Catch and process backend validation errors
- Map server-side errors back into the form state
- Display form-level errors using error components

## Key Concepts

- **Submit Helper**: The built-in mechanism for handling form submission
- **Form Validity Gate**: Submission callbacks only run when form is valid
- **Backend Integration**: Connecting forms to REST APIs
- **Error Mapping**: Translating server errors to form errors
- **User Feedback**: Showing success/error notifications with snackbars

## Getting Started

Open the file `conference-form.ts` and work through the TODO items to implement form submission.

## What You'll Build

Complete form submission workflow including:
- Submit button with proper form integration
- API integration using `ConferenceApi` service
- Success notifications and form reset after submission
- Backend error handling with `HttpErrorResponse`
- Server validation errors displayed in the form
- Error summary component integration
