# Lab 2: Built-in Validators

## Overview

This lab explores Angular's built-in validators in the context of Signal Forms. You'll learn how to apply common validation rules and provide meaningful error messages to users.

## Learning Goals

- Create form schemas with built-in validators
- Apply validators like `required`, `minLength`, `maxLength`, and custom patterns
- Provide custom error messages for validators
- Display validation errors in the template using `mat-error`
- Implement conditional validation based on form state
- Control field disabled states programmatically
- Understand the difference between `errors()` and `errorSummary`

## Key Concepts

- **Form Schema**: Defining validation rules separately from form creation
- **Validator Messages**: Customizing error messages with static strings or functions
- **Conditional Validation**: Applying validators based on other field values
- **Disabled State**: Controlling when fields are disabled and providing reasons

## Getting Started

Open the file `conference-form.schema.ts` (in the `form/` folder) and work through the TODO items to add validation to the conference form.

## What You'll Build

Enhanced form validation including:
- Required field validation with custom messages
- Length constraints on text fields
- Conditional required validation (URL when online, location when offline)
- Disabled field states with explanatory reasons
- Error display for each form field
