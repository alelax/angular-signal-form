# Lab 10: Legacy Form Migration

## Overview

This lab teaches you how to integrate existing Angular Reactive Forms (FormControl and FormGroup) into Signal Forms. You'll learn how to migrate legacy forms gradually without rewriting all your validators and form logic at once.

## Learning Goals

- Integrate legacy `FormControl` instances into Signal Forms
- Integrate legacy `FormGroup` instances into Signal Forms
- Use the `compatForm` function to wrap legacy forms
- Bind legacy controls with the `[formField]` directive
- Handle `CompatValidationError` objects from legacy validators
- Access form values and errors from mixed legacy/signal forms
- Use computed signals to extract values from legacy controls

## Key Concepts

- **compatForm**: Function that wraps a form model containing legacy controls
- **CompatValidationError**: Error type returned by legacy Angular validators
- **Legacy Integration**: Combining Reactive Forms controls with Signal Forms
- **Gradual Migration**: Migrating forms incrementally without a complete rewrite

## Getting Started

Open the file `conference-form.ts` and start with TODO 1 in the component class to understand the legacy FormControl structure, then work through the TODO sequence to implement the complete integration.

## What You'll Build

A conference form that demonstrates:
- Integration of a legacy `FormControl` with custom validators
- Integration of a legacy `FormGroup` with multiple controls
- Binding legacy controls to template inputs
- Displaying validation errors from legacy validators
- Extracting values from mixed forms using computed signals
- Complete form submission with legacy controls
