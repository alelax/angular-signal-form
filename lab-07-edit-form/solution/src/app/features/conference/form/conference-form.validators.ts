import { inject, Signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { SchemaPath, validateAsync, validateHttp, validateTree } from '@angular/forms/signals';
import { MatSnackBar } from '@angular/material/snack-bar';

import { environment } from '../../../../environments/environment';
import { UpdateConferenceDomain } from '../conference.model';
export { mustStartWithUpperCase } from '../../../core/validators';
import { ConferenceApi } from '../conference-api';

import { ConferenceFormDate } from './conference-form.model';

/* TODO 12: Update the validator signature to accept conferenceId

You passed conferenceId to the validator in TODO 11. Now update the validator to accept it!

The problem:
Currently, uniqueName only accepts one parameter:
export function uniqueName(schema: SchemaPath<string>) { ... }

But in TODO 11, you're calling it with two parameters:
uniqueName(path.name, conferenceId)

TypeScript error: "Expected 1 argument, but got 2"

Your task:
Add conferenceId as a second parameter to the validator function.

Implementation:
export function uniqueName(
  schema: SchemaPath<string>,
  conferenceId: Signal<string | undefined>
) {
  // validator logic...
}

Breaking this down:
- schema: SchemaPath<string>: First parameter (unchanged)
  - The field path being validated
  - Standard for all validators
- conferenceId: Signal<string | undefined>: Second parameter (new!)
  - The conference ID from the route
  - Signal type from Angular
  - string: When editing (e.g., "42")
  - undefined: When creating

Why Signal<string | undefined>?
The validator receives the signal itself, not just the value:
- Can read current value: conferenceId()
- Reactive: Value updates if route changes
- Type-safe: TypeScript validates usage

Using the parameter:
Inside the validator, you can now:
- Check mode: conferenceId() ? 'edit' : 'create'
- Get the ID: conferenceId() (returns string or undefined)
- Pass to API: Include in request params (TODO 13)

Validator parameter patterns:
Different validators need different context:
1. Field validators: schema: SchemaPath<T>
2. Context validators: schema, context: SomeType
3. Service validators: schema (inject services inside)
4. This validator: schema, conferenceId (edit context)

Alternative approaches not used here:
- Inject a service holding the ID (less explicit)
- Use global state (not reactive)
- Create two separate validators (code duplication)

The closure works because:
- Schema factory has conferenceId in its scope
- Schema passes it to validator
- Validator stores it in its scope
- validateHttp callback can access it

NEXT: Continue with TODO 13 to use conferenceId in the API request
*/
export function uniqueName(
  schema: SchemaPath<string>,
  conferenceId: Signal<string | undefined>
) {
  validateHttp(schema, {
    request: (ctx) => ({
      url: `${environment.CONFERENCES_BACKEND_URL}/name-availability`,

      /* TODO 13: Pass the conference ID as a query parameter

      Update the request to include the conference ID as a query parameter.
      If the conferenceId signal is undefined, pass an empty string instead.
      */
      params: {
        name: ctx.value(),
        id: conferenceId() ?? '',
      },

      /* TODO 14: Verify the changes work

      First:
      1. Run the application
      2. Edit the schedule time of an existing conference
      3. Press update
      4. At this point you should be able to perform a successful update.

      Second:
      1. Navigate to the list of conferences
      2. Edit the Angular Summit 2026 conference
      3. Change the name to "Web Performance Day"
      4. Blur out
      5. You should see a validation error indicating the name is already taken

      CONGRATULATIONS! You have completed exercise-8.
      */
    }),
    onSuccess: (result: { valid: boolean }, ctx) => {
      if (!result.valid) {
        return {
          kind: 'name_already_taken',
          message: `The conference name "${ctx.value()}" is already taken. Please choose another one.`,
        };
      }
      return null;
    },
    onError: () => {
      const snackBar = inject(MatSnackBar);
      snackBar.open(`We could not validate the conference name. Please try again later.`, 'x');
      return null;
    },
  });
}

export function startDateMustBeBeforeEndDate(schema: SchemaPath<ConferenceFormDate>) {
  validateTree(schema, (ctx) => {
    const startDate = ctx.fieldTree.start().value();
    const endDate = ctx.fieldTree.end().value();

    if (!startDate || !endDate) return null;

    const start = new Date(startDate).setHours(0, 0, 0, 0);
    const end = new Date(endDate).setHours(0, 0, 0, 0);

    if (end >= start) return null;

    return {
      kind: 'invalid_date_range',
      message: 'End date must be the same as or after the start date.',
    };
  });
}

export function uniqueNameAsync(schema: SchemaPath<string>) {
  const conferenceApi = inject(ConferenceApi);
  const snackBar = inject(MatSnackBar);

  validateAsync(schema, {
    params: (ctx) => ({
      value: ctx.value(),
    }),
    factory: (params: any) => {
      return rxResource<boolean, { value: string }>({
        params,
        stream: (p) => conferenceApi.isConferenceNameAvailable(p.params.value),
      });
    },
    onSuccess: (isValid, ctx) => {
      if (isValid === false) {
        return {
          kind: 'name_already_taken',
          message: `The conference name "${ctx.value()}" is already taken. Please choose another one.`,
        };
      }
      return null;
    },
    onError: () => {
      const snackBar = inject(MatSnackBar);
      snackBar.open(`We could not validate the conference name. Please try again later.`, 'x');
      return null;
    },
  });
}
