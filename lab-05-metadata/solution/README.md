# Lab 5: Meta Tags

## Overview

This lab explores the metadata system in Signal Forms. You'll learn how to attach and read metadata on form fields, enabling dynamic UI hints, field-level configuration, and enhanced user experiences.

## Learning Goals

- Create metadata keys using `createMetadataKey`
- Attach metadata to form fields using the `metadata` helper
- Use `metadata` for values that combine from multiple sources
- Understand metadata reduce functions for aggregating values
- Read metadata in components to drive dynamic UI
- Build reusable field hint components

## Key Concepts

- **Metadata Keys**: Typed keys for storing field-level information
- **Metadata Helpers**: Functions to attach metadata in schemas
- **Aggregation**: Combining metadata values from multiple validators
- **Field Hints**: UI components that display validation requirements dynamically

## Getting Started

Open the file `conference-form.metadata.ts` (in the `form/` folder) and work through the TODO items to implement the metadata system.

## What You'll Build

A metadata-driven form experience including:

- `CONFERENCE_NAME_MUST_BE_UNIQUE` metadata displayed as hints
- `EXISTING_CONFERENCES_COUNT` with reduce function aggregation
- `MUST_START_WITH_UPPERCASE` metadata from validators
- Reusable `FieldHintsComponent` showing:
  - Minimum/maximum length requirements
  - Custom validation requirements (e.g., "Must begin with upper case")
- Dynamic Material hints based on field metadata
