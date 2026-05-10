# Lab 1: Form Basics

## Overview

This lab introduces the fundamentals of Angular Signal Forms. You'll learn how to create basic forms using the new Signal-based API, understand the core concepts, and set up your first form with signal-driven reactivity.

## Learning Goals

- Understand the basic building blocks of Signal Forms
- Create a signal-based form using `form(signal(initialState))`
- Connect input fields to form controls using the `[field]` directive
- Display form values reactively
- Inspect form state properties (valid, dirty, disabled, touched)
- Implement form reset functionality

## Key Concepts

- **Signal Forms**: A new reactive approach to forms in Angular using signals
- **Form State**: Understanding how form state is represented and accessed
- **Field Binding**: Connecting template inputs to form fields
- **Reactivity**: How changes propagate through the signal-based system

## Getting Started

Open the file `conference-form.model.ts` (in the `form/` folder) and work through the TODO items to build a conference registration form step by step.

## What You'll Build

A conference form with:
- Name input field
- Date range picker (start/end dates)
- Online event toggle
- Conditional URL/location fields
- Description textarea
- Form state visualization
- Reset functionality
