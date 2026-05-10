# Lab 8: Data Mapping

## Overview

This lab teaches you how to map between form values and domain models. You'll understand how to transform form data to match your application's data structures and maintain clean separation between form state and business logic.

## Learning Goals

- Understand the need for data transformation between forms and APIs
- Create mapper functions to convert form values to API payloads
- Handle type conversions (e.g., Date objects to ISO strings)
- Transform nested structures and arrays
- Maintain type safety throughout the mapping process

## Key Concepts

- **Data Mapping**: Converting between different data representations
- **Form Value vs API Payload**: Understanding the difference between UI state and API contracts
- **Type Transformation**: Converting types like Date to string formats
- **Clean Architecture**: Separating form concerns from API concerns

## Getting Started

Open the file `conference-form.ts` and start with TODO 1 to understand the problem, then work through the TODO items in `conference-form.model.ts` to implement data mapping.

## What You'll Build

A mapping layer including:
- Mapper functions for form-to-API transformation
- Date conversion to ISO string format
- Nested object mapping
- Array item transformation
- Type-safe mapping with TypeScript
