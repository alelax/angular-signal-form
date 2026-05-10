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
*/
export const conferenceSchema = (path: SchemaPathTree<ConferenceFormModel>) => {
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

  NEXT: Switch to conference-form-validators.ts and continue with TODO 12 to update the validator signature
   */
  uniqueName(path.name);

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
}
