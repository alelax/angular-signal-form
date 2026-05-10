# Lab 7: Edit Form

## Overview

This lab focuses on implementing edit functionality for existing data. You'll learn how to reuse form components for both create and edit scenarios, load existing data into forms, and handle update operations.

## Learning Goals

- Set up routes with dynamic parameters for edit pages
- Enable component input binding in the Angular router
- Load and populate forms with existing data from an API
- Conditionally display UI elements based on create vs edit mode
- Handle both create and update API operations
- Apply validators conditionally based on edit context

## Key Concepts

- **Route Parameters**: Using `:id` to identify which item to edit
- **Component Input Binding**: Automatically binding route params to component inputs
- **Edit Context**: Passing context information to schemas for conditional validation
- **Form Reuse**: Using the same form component for create and edit

## Getting Started

Open the file `conference.routes.ts` and work through the TODO items to implement form editing.

## What You'll Build

A complete create/edit workflow including:
- Edit route with `/:id` parameter
- Router link navigation to edit specific items
- Loading conference data and populating the form
- Dynamic "Submit" vs "Update" button text
- Conditional async validation (skip name check if unchanged)
- Schema factory function with `EditContext` support
- `applyWhen` for conditional validator application
