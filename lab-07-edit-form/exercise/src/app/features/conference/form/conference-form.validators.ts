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

Your task:
Add conferenceId as a second parameter to the validator function.

Implementation:
export function uniqueName(
  schema: SchemaPath<string>,
  conferenceId: Signal<string | undefined>
) {
  // validator logic...
}
*/
export function uniqueName(
  schema: SchemaPath<string>
) {
  validateHttp(schema, {
    request: (ctx) => ({
      url: `${environment.CONFERENCES_BACKEND_URL}/name-availability`,

      /* TODO 13: Pass the conference ID as a query parameter

      Update the request to include the conference ID as a query parameter.
      If the conferenceId signal is undefined, pass an empty string instead.
      */
      params: {
        name: ctx.value()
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

      CONGRATULATIONS! You have completed lab-07.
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
