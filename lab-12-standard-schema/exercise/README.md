# Lab 12: Standard Schema

## Overview

This lab focuses on integrating Standard Schema validation with Signal Forms. You'll learn how to generate schemas from backend API contracts and use them for frontend validation, ensuring consistency between client and server.

## Learning Goals

- Generate frontend schemas from OpenAPI/backend contracts
- Use `validateStandardSchema` for schema-based validation
- Handle type mismatches between form values and API schemas (e.g., Date vs string)
- Create schema adapters to transform and extend generated schemas
- Improve error messages for better user experience
- Combine schema validation with custom validators

## Key Concepts

- **Standard Schema**: A specification for portable validation schemas
- **Schema Generation**: Creating frontend schemas from API contracts using tools like Orval
- **Schema Adapters**: Transforming schemas to handle type differences and customize validation
- **Type Safety**: Ensuring form types match API expectations

## Getting Started

Open the file `conference-form.schema.ts` (in the `form/` folder) and work through the TODO items to integrate schema-based validation.

## What You'll Build

Schema-driven validation including:
- Generated schemas from OpenAPI contract using `npm run generate:api`
- Schema adapter handling Date to ISO string conversion
- Enhanced required field validation with `trim().min(1)`
- Improved error messages for validation failures
- Integration of custom validators alongside schema validation
