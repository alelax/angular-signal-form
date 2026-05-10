import { Signal } from '@angular/core';
import {
  applyEach,
  debounce,
  maxLength,
  minLength,
  required,
  SchemaPathTree,
} from '@angular/forms/signals';

import { scheduleSchema } from '../../../pattern/schedule-form/schedule-form-schema';

import { ConferenceFormModel } from './conference-form.model';
import {
  uniqueName,
  mustStartWithUpperCase,
  startDateMustBeBeforeEndDate,
} from './conference-form.validators';

/* TODO 10: Convert the schema to a factory function to accept the conferenceId

You discovered the validation problem in TODO 9. Now let's fix it by passing context to validators!

The problem recap:
- The uniqueName validator needs to know if we're editing
- It needs the current conference ID to exclude it from uniqueness check
- But schemas are defined at module level (no access to component data)

The old approach (from previous labs):
export const conferenceSchema = (path: SchemaPathTree<ConferenceFormModel>) => {
  // validators...
};

This doesn't work for edit mode because:
- Schema is created once at module load
- Can't access the conferenceId from the route
- Can't pass dynamic context to validators

The solution: Schema factory functions
Instead of exporting a schema directly, export a function that CREATES a schema:
- Factory accepts parameters (like conferenceId)
- Returns the schema function
- Schema can use the passed parameters

Your task:
Convert the schema to a factory function that accepts conferenceId.

Implementation:
export function createConferenceSchema(conferenceId: Signal<string | undefined>) {
  return (path: SchemaPathTree<ConferenceFormModel>) => {
    // validators can now use conferenceId
  };
}

Breaking this down:
- export function: Named export (not const)
- createConferenceSchema: Factory function name
- (conferenceId: Signal<string | undefined>): Parameter
  - conferenceId: The signal from TODO 4
  - Signal<string | undefined>: Type from Angular
  - Reactive: Updates when route changes
- return (path: SchemaPathTree<ConferenceFormModel>) => { ... }
  - Returns the actual schema function
  - Schema function has access to conferenceId via closure
  - Can pass conferenceId to validators

How it's used:
Before (previous labs):
conferenceForm = form(this.#conferenceFormModel, conferenceSchema);

After (this lab):
conferenceForm = form(this.#conferenceFormModel, createConferenceSchema(this.conferenceId));

The factory pattern:
1. Component calls createConferenceSchema(this.conferenceId)
2. Factory creates and returns schema function
3. Schema function has conferenceId in its closure
4. Validators can access conferenceId
5. Schema can pass it to uniqueName

Why use a Signal parameter?
- conferenceId is already a signal from TODO 4
- Validators can read the current value: conferenceId()
- Reactive: If conferenceId changes, validators see the new value
- Type-safe: TypeScript ensures correct usage

The closure benefit:
JavaScript closures allow inner functions to access outer scope:
function outer(param) {
  return function inner() {
    // inner can access param!
  }
}

In our case:
- createConferenceSchema (outer) receives conferenceId
- Schema function (inner) can use conferenceId
- Validators called within schema can access conferenceId

This pattern is common when validators need context:
- Edit forms: Pass the item ID
- Multi-step forms: Pass the current step
- Conditional validation: Pass feature flags
- Dynamic rules: Pass configuration

NEXT: Continue with TODO 11 to pass conferenceId to the validator
*/
export function createConferenceSchema(conferenceId: Signal<string | undefined>) {
  return (path: SchemaPathTree<ConferenceFormModel>) => {
    required(path.name, {
      message: 'Please enter a conference name.',
    });
    minLength(path.name, 3, {
      message: (ctx) => `Please enter at least ${ctx.fieldTree().minLength!()} characters.`,
    });
    maxLength(path.name, 30, {
      message: (ctx) => `Please enter maximum ${ctx.fieldTree().maxLength!()} characters.`,
    });
    mustStartWithUpperCase(path.name);

    /* TODO 11: Pass the conferenceId signal to the validator

    You created the factory function in TODO 10. Now pass conferenceId to the validator!

    The pattern:
    The schema factory has access to conferenceId via its parameter.
    Now the schema can pass it along to validators that need it.

    Your task:
    Update the uniqueName call to include conferenceId as a second parameter.

    Implementation:
    uniqueName(path.name, conferenceId);

    Breaking this down:
    - path.name: First parameter (same as before)
      - The field path to validate
      - Required by all validators
    - conferenceId: Second parameter (new!)
      - The signal from the factory function
      - Contains the current conference ID (or undefined)
      - Validator can read it: conferenceId()

    Expected compilation error:
    After adding this, TypeScript will complain:
    "Expected 1 argument, but got 2"

    This is because uniqueName currently only accepts one parameter (path).
    You'll fix this in TODO 12 by updating the validator signature!

    Why this matters:
    The validator needs the ID to build the correct API request:
    - Create mode (no ID): GET /name-availability?name=X
    - Edit mode (has ID): GET /name-availability?name=X&excludeId=42

    The backend can then check:
    - Create: "Is name X used by ANY conference?"
    - Edit: "Is name X used by any conference EXCEPT ID 42?"

    Validator context pattern:
    Many validators need additional context:
    - Unique validators: Need the item ID being edited
    - Dependent validators: Need other form values
    - Conditional validators: Need feature flags or config
    - Custom validators: Need service instances or state

    Passing context through schema:
    Schema factory → Schema function → Validator
    1. Component passes context to factory
    2. Factory stores it in closure
    3. Schema passes it to validators
    4. Validators use it in their logic

    Alternative approaches (not used here):
    - Global state: Could use a service, but less explicit
    - Form metadata: Could attach to form, but not type-safe
    - Field metadata: Could use metadata API, but overkill for this

    NEXT: Switch to conference-form-validators.ts and continue with TODO 12 to update the validator signature
     */
    uniqueName(path.name, conferenceId);

    debounce(path.name, 350);

    required(path.date.start, {
      message: 'Please enter a start date.',
    });

    required(path.date.end, {
      message: 'Please enter a end date.',
    });

    startDateMustBeBeforeEndDate(path.date);

    required(path.location, {
      message: 'Please enter a location.',
      when: ({ valueOf }) => valueOf(path.online) === false,
    });

    required(path.url, {
      message: 'Please enter a url.',
      when: ({ valueOf }) => valueOf(path.online) === true,
    });

    applyEach(path.schedule, scheduleSchema);
  };
}
