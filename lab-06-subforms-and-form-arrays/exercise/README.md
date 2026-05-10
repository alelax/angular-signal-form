# Lab 6: Subforms and Form Arrays

## Overview

This lab dives into nested forms and dynamic form arrays. You'll learn how to create complex form structures with nested form groups, implement dynamic lists of form controls, and manage hierarchical form data.

## Learning Goals

- Create reusable subform components with `FieldTree` inputs
- Implement form arrays for dynamic lists of items
- Add and remove items from form arrays using `update`
- Apply validation schemas to array items using `applyEach`
- Use component outputs to communicate between parent and child forms
- Manage complex nested form state

## Key Concepts

- **Subforms**: Reusable form components that accept a `FieldTree` as input
- **Form Arrays**: Dynamic collections of form groups or controls
- **FieldTree**: The type representing a form field or group of fields
- **applyEach**: Applying a schema to each item in an array

## Getting Started

Open the file `schedule-form.model.ts` (in the `pattern/schedule-form/` folder) and work through the TODO items to implement subforms and form arrays.

## What You'll Build

A schedule management system including:
- `Schedule` interface with title, start/end time, and description
- Reusable `ScheduleFormComponent` as a subform
- Dynamic addition and removal of schedule items
- Validation schema for schedule items
- Parent-child communication via Angular outputs
- Complete CRUD operations on form array items
