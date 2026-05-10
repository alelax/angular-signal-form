# Lab 11: Signal Forms Configuration

## Overview

This lab teaches you how to configure Signal Forms globally using `provideSignalFormsConfig`. You'll learn how to enable CSS status classes for form styling and create custom class mappings for your design system.

## Learning Goals

- Understand why Signal Forms doesn't add status classes by default
- Configure global settings using `provideSignalFormsConfig`
- Enable standard Angular status classes with `NG_STATUS_CLASSES`
- Create custom status class mappings for your design system
- Style form fields based on validation state using CSS

## Key Concepts

- **provideSignalFormsConfig**: Function to configure global Signal Forms settings
- **NG_STATUS_CLASSES**: Pre-built configuration for standard Angular status classes
- **Custom Classes**: Define your own class names and conditions
- **Status Classes**: CSS classes that reflect form field state (valid, invalid, touched, dirty)

## Getting Started

Open the file `conference-form.ts` and start with TODO 1 to explore the form, then follow the TODO sequence through `conference-form.scss` and `app.config.ts` to implement global configuration.

## What You'll Build

A globally configured Signal Forms setup including:
- Conditional error display (only after user interaction)
- Standard Angular status classes (ng-valid, ng-invalid, ng-touched, ng-dirty)
- Custom status classes for your design system
- CSS styling based on form field state
