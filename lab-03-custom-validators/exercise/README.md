# Lab 3: Custom Validators

## Overview

This lab teaches you how to create custom validators for Signal Forms. You'll implement business-specific validation logic, including synchronous validators, async validators with HTTP calls, and cross-field validators.

## Learning Goals

- Create custom synchronous validators with specific error shapes
- Implement async validators using `validateHttp` and `validateAsync`
- Handle HTTP-based validation with proper error handling
- Implement cross-field (multi-field) validators
- Optimize async validation with debouncing
- Understand when async validators run (after sync validators pass)

## Key Concepts

- **Custom Validators**: Writing validation functions for business-specific rules
- **Async Validation**: Validating against backend APIs
- **Cross-field Validation**: Validators that consider multiple fields together
- **Debouncing**: Reducing unnecessary network requests during rapid input
- **Pending State**: Showing feedback while async validation is in progress

## Getting Started

Open the file `conference-form.validators.ts` (in the `form/` folder) and work through the TODO items to implement custom validation logic.

## What You'll Build

Custom validation including:
- `mustStartWithUpperCase` - ensures conference names start with uppercase
- `uniqueName` - async HTTP validator checking name availability
- `startDateMustBeBeforeEndDate` - cross-field date validation
- Debounced async validation to minimize backend requests
- Visual feedback during async validation (pending state)
