/* TODO 1: Implement a custom validator `mustStartWithUpperCase`

  In Lab 02, you used built-in validators like required, minLength, and maxLength.
  Now you'll learn how to create your own custom validators for business-specific rules!

  Custom validators use the `validate()` helper from '@angular/forms/signals'.

  The validate() function takes two parameters:
  - First parameter: the field path (SchemaPath) to validate
  - Second parameter: a callback function that contains your validation logic

  Your task: Create a validator that ensures a value starts with an uppercase letter.

  Implementation steps:
  1. Create and export a function named `mustStartWithUpperCase`
  2. Accept a parameter: `path: SchemaPath<string>`
  3. Inside the function, call `validate(path, (ctx) => { ... })`
  4. In the callback:
     - Get the current value using `ctx.value()`
     - Test if it starts with an uppercase letter using: /^[A-Z]/.test(value)
     - If valid (starts with uppercase), return `null` (no error)
     - If invalid, return an error object with this shape:
       {
         kind: 'uppercase',
         message: 'The value must start with an upper case letter'
       }

  NEXT: switch to conference-form.schema.ts and continue with TODO 2
*/

import {SchemaPath, validate} from '@angular/forms/signals';

export function mustStartWithUpperCase(path: SchemaPath<string>) {
  validate(path, (ctx) => {
    const value = ctx.value();
    const isValid = /^[A-Z]/.test(value);
    if (isValid) {
      return null; // No error
    }
    return {
      kind: 'uppercase',
      message: 'The value must start with an upper case letter'
    }
  });
}
