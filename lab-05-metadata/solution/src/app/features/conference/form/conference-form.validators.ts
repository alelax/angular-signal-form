import {metadata, SchemaPath, validateHttp, validateTree} from '@angular/forms/signals';
import {MatSnackBar} from '@angular/material/snack-bar';
import {inject} from '@angular/core';

import {environment} from '../../../../environments/environment';

import {ConferenceFormDate} from './conference-form.model';
import {CONFERENCE_NAME_MUST_BE_UNIQUE} from './conference-form.metadata';

export function uniqueName(schema: SchemaPath<string>) {
  /* TODO 2: Attach metadata to a form field using the metadata() helper

  You created the CONFERENCE_NAME_MUST_BE_UNIQUE metadata key in TODO 1.
  Now let's attach an actual value to this metadata key for a specific form field!

  Where does metadata attachment happen?
  Metadata is typically attached in validators or in the schema definition.
  In this case, you're inside the uniqueName validator function, which is
  a perfect place to attach metadata that describes what this validator does!

  The metadata() helper function:
  Signal Forms provides `metadata()` to attach metadata values to form fields.
  It works similarly to validators - you call it with the field path and a value.

  Function signature:
  metadata(path, metadataKey, valueOrFactory)

  Parameters explained:
  1. path: The field path to attach metadata to (SchemaPath)
     - In this case: the `schema` parameter (represents the name field)
  2. metadataKey: The metadata key created with createMetadataKey()
     - In this case: CONFERENCE_NAME_MUST_BE_UNIQUE (imported from conference-form.metadata.ts)
  3. valueOrFactory: The metadata value or a factory function that returns the value
     - Can be a static value: 'Conference name must be unique'
     - Or a factory function: () => 'Conference name must be unique'
     - Factory functions are useful when the value needs to be computed dynamically

  Your task:
  Attach the metadata value "Conference name must be unique" to the name field
  using the CONFERENCE_NAME_MUST_BE_UNIQUE metadata key.

  Implementation:
  metadata(schema, CONFERENCE_NAME_MUST_BE_UNIQUE, () => 'Conference name must be unique');

  NEXT: Switch to conference-form.ts and continue with TODO 3
  */
  metadata(schema, CONFERENCE_NAME_MUST_BE_UNIQUE, () => 'Conference name must be unique');

  validateHttp(schema, {
    request: (ctx) => ({
      url: `${environment.CONFERENCES_BACKEND_URL}/name-availability`,
      params: { name: ctx.value() },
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

export function startDateMustBeBeforeEndDate(path: SchemaPath<ConferenceFormDate>) {
  validateTree(path, (ctx) => {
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
