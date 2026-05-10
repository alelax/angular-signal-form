# Signal Forms Workshop

<p align="center">
  <img src="logo.png" alt="Signal Forms Workshop" width="100%">
</p>

Welcome to the Signal Forms Workshop! This repository is a comprehensive hands-on workshop designed to teach Angular developers how to work with Angular's new Signal-based Forms API.

## Workshop Structure

This workshop is organized into progressive labs, each focusing on a specific aspect of Signal Forms. Each lab contains:
- **exercise/** - Starter code with TODO comments for participants to complete
- **solution/** - Fully working implementation for reference

### How to Use This Workshop

1. Navigate to the lab directory you want to work on
2. Start with the `exercise` folder and follow the TODOs
3. If you get stuck or want to see the complete implementation, refer to the `solution` folder
4. Each lab builds upon concepts from previous labs, so it's recommended to complete them in order

## Labs Overview

### lab-01-form-basics
**Topic:** Form Basics
**Description:** Introduction to Signal Forms fundamentals. Learn how to create basic forms using the new Signal-based API, understand the core concepts, and set up your first form with signal-driven reactivity.

### lab-02-built-in-validators
**Topic:** Built-in Validators
**Description:** Explore Angular's built-in validators in the context of Signal Forms. Learn how to apply common validation rules like required fields, min/max length, pattern matching, and email validation using the Signal Forms API.

### lab-03-custom-validators
**Topic:** Custom Validators
**Description:** Learn to create custom validators for Signal Forms. Implement business-specific validation logic, understand validator functions, and learn how to provide meaningful error messages for custom validation rules.

### lab-04-form-submit
**Topic:** Form Submission
**Description:** Master form submission handling with Signal Forms. Learn how to process form data, handle submission states, implement submit buttons with proper disabled states, and work with form submission events.

### lab-05-metadata
**Topic:** Meta Tags
**Description:** Understand and implement meta information in forms. Learn how to add and utilize metadata for form fields, implement field-level configuration, and leverage meta tags for dynamic form behavior.

### lab-06-subforms-and-form-arrays
**Topic:** Subforms and Form Arrays
**Description:** Dive into nested forms and dynamic form arrays. Learn how to create complex form structures with nested form groups, implement dynamic lists of form controls, and manage hierarchical form data with Signal Forms.

### lab-07-edit-form
**Topic:** Edit Forms
**Description:** Implement edit functionality for existing data. Learn how to populate forms with existing values, handle update operations, manage form state during edits, and implement save/cancel workflows.

### lab-08-mapper
**Topic:** Data Mapping
**Description:** Learn to map between form values and domain models. Understand how to transform form data to match your application's data structures, implement data transformation pipelines, and maintain clean separation between form state and business logic.

### lab-09-custom-form-controls
**Topic:** Custom Form Controls
**Description:** Build custom form controls that integrate seamlessly with Signal Forms. Learn how to create reusable form components that work with the Signal Forms API, enabling sophisticated UI controls.

### lab-10-legacy-form-migration
**Topic:** Legacy Form Migration
**Description:** Learn how to integrate existing Angular Reactive Forms into Signal Forms. Migrate legacy forms gradually without rewriting all your validators and form logic at once.

### lab-11-signal-forms-config
**Topic:** Signal Forms Configuration
**Description:** Configure Signal Forms globally using `provideSignalFormsConfig`. Enable CSS status classes for form styling and create custom class mappings for your design system.

### lab-12-standard-schema
**Topic:** Standard Schema
**Description:** Integrate Standard Schema validation with Signal Forms. Generate schemas from backend API contracts and use them for frontend validation, ensuring consistency between client and server.

## Requirements

- Node.js (v18 or higher recommended)
- Angular CLI
- Basic understanding of Angular and TypeScript

## Getting Started

Each lab can be run independently:

```bash
cd [lab-directory]/exercise  # or /solution
npm install
npm start
```

The application will typically start on `http://localhost:4200`.

## Additional Resources

- [Angular Documentation](https://angular.dev)
- [Angular Forms Guide](https://angular.dev/guide/forms)

## Contributing

This workshop is maintained as an educational resource. If you find any issues or have suggestions for improvements, please feel free to contribute.

## License

This is a commercial workshop product. All rights reserved.

**Restrictions:**
- This material may not be redistributed, shared, or copied without explicit permission
- This workshop is intended solely for authorized participants who have purchased access
- No part of this workshop may be reproduced or reused in any form without written consent

For licensing inquiries, please contact the workshop organizers.

---

Happy learning! 🚀
