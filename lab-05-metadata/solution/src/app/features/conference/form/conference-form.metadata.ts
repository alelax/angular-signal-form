/* TODO 1: Create a metadata key for the conference form

  Welcome to Lab 05 - Metadata Tags!

  In previous labs, you've worked with form values, validation, and error messages.
  But what if you need to attach additional contextual information to your form that
  isn't part of the form data itself?

  This is where metadata comes in! Metadata allows you to:
  - Attach descriptive information to form fields (hints, labels, tooltips)
  - Provide context-sensitive help text to users
  - Display dynamic information based on form state
  - Store UI-related data separate from the actual form model

  Think of metadata as "extra data about the form" rather than "data in the form".

  Example use cases:
  - A hint explaining validation rules: "Conference names must be unique"
  - Dynamic counts: "There are currently 42 conferences in the system"
  - Field-level guidance: "Minimum 3 characters, maximum 30 characters"
  - Custom validation hints: "Must start with an uppercase letter"

  Signal Forms provides `createMetadataKey<T>()` to define metadata keys:
  - Type parameter T: The type of metadata value (string, number, object, etc.)
  - Returns a unique key that can be used throughout your form
  - Keys are type-safe - TypeScript ensures correct usage

  Your task:
  Create a metadata key named CONFERENCE_NAME_MUST_BE_UNIQUE that stores string values.

  Implementation steps:
  1. Import createMetadataKey from '@angular/forms/signals' (already done at top)
  2. Export a constant named CONFERENCE_NAME_MUST_BE_UNIQUE
  3. Call createMetadataKey<string>() to create the key
  4. The type parameter <string> indicates this metadata will hold string values

  Example structure:
  export const CONFERENCE_NAME_MUST_BE_UNIQUE = createMetadataKey<string>();

  This metadata key will be used to display a hint to users that conference names
  must be unique. You'll see how to set and retrieve this metadata in the next TODOs!

  NEXT: Switch to conference-form.validators.ts and continue with TODO 2
*/
import {createManagedMetadataKey, createMetadataKey} from '@angular/forms/signals';
import {inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs/operators';

import {ConferenceApi} from '../conference-api';
import {UpdateConferenceDomain} from '../conference.model';

export const CONFERENCE_NAME_MUST_BE_UNIQUE = createMetadataKey<string>();

/* TODO 6: Create a metadata key with reduce function named EXISTING_CONFERENCES_COUNT

  You've created a simple metadata key in TODO 1 that stores a single string value.
  Now let's create a more advanced metadata key that can aggregate multiple values!

  The scenario:
  Sometimes you need to attach the same metadata to multiple fields in different parts
  of the form schema. When this happens, how do you combine these values into a single
  result that can be displayed to the user?

  Example use case:
  - Field A sets EXISTING_CONFERENCES_COUNT = 10
  - Field B sets EXISTING_CONFERENCES_COUNT = 15
  - Field C sets EXISTING_CONFERENCES_COUNT = 12
  - Question: What value should the form display? The minimum? Maximum? Average?

  Solution: Metadata keys with reduce functions!
  The reduce function works like Array.reduce() - it combines multiple values into one:
  - accumulator: The current accumulated result
  - item: The next value to incorporate
  - Returns: The new accumulated result

  Additionally, you can provide a getInitial function to set a starting value before
  any metadata is added (like the initial value in Array.reduce()).

  Your task:
  Create a metadata key named EXISTING_CONFERENCES_COUNT that:
  1. Takes multiple number values from different parts of the schema
  2. Calculates the minimum value among all provided values
  3. Adds 1 to the result (for display purposes)
  4. Starts with an initial value of 5

  Implementation steps:
  1. Export a constant named EXISTING_CONFERENCES_COUNT
  2. Call createMetadataKey<number, number>() with type parameters:
     - First type parameter: type of individual values (number)
     - Second type parameter: type of accumulated result (number)
  3. Pass an options object with two properties:
     a) reduce: A function with signature (acc: number, item: number) => number
        - Calculate: Math.min(acc, item) + 1
        - This finds the smaller of the two values and adds 1
     b) getInitial: A function with signature () => number
        - Return: 5
        - This provides the starting value before any metadata is set

  Example structure:
  export const EXISTING_CONFERENCES_COUNT = createMetadataKey<number, number>({
    reduce: (acc: number, item: number) => Math.min(acc, item) + 1,
    getInitial: () => 5,
  });

  How this works:
  - Initial state: 5 (from getInitial)
  - First field sets value 10: Math.min(5, 10) + 1 = 6
  - Second field sets value 15: Math.min(6, 15) + 1 = 7
  - Third field sets value 12: Math.min(7, 12) + 1 = 8
  - Final displayed value: 8

  NEXT: Switch to conference-form.schema.ts and continue with TODO 7
*/

/* SOLUTION TODO 6 - this one will be later replaced therefore its commented out
export const EXISTING_CONFERENCES_COUNT = createMetadataKey<number, number>({
  reduce: (acc: number, item: number) => Math.min(acc, item) + 1,
  getInitial: () => 5,
});
 */

/* TODO 12: Improve EXISTING_CONFERENCES_COUNT with backend call

  In TODO 6, you created a metadata key with a reduce function that aggregates
  hardcoded values. While this demonstrates the concept, it's not practical for
  real-world applications where data comes from a backend!

  The problem with the TODO 6 approach:
  - Static values: The schema manually provides numbers (5, 10, 15, etc.)
  - No real data: Doesn't reflect the actual number of conferences in the database

  Signal Forms provides `createManagedMetadataKey()` for dynamic metadata that:
  - Fetches data from external sources (backend APIs, services, etc.)
  - Uses Angular's dependency injection

  Your task:
  Replace the simple EXISTING_CONFERENCES_COUNT implementation from TODO 6 with a
  managed metadata key that fetches the real conference count from the backend.

  Implementation steps:

  1. Comment out or delete the old implementation:
     // export const EXISTING_CONFERENCES_COUNT = createMetadataKey<number, number>({ ... });
  2. Create the managed metadata key:
     export const EXISTING_CONFERENCES_COUNT = createManagedMetadataKey(() => {
       // Factory function body goes here
     });
  3. Inside the factory function, inject ConferenceApi:
     const api = inject(ConferenceApi);
  4. Create a signal from the API call using toSignal():
     return toSignal(
       api.loadConferences().pipe(
         map((c: UpdateConferenceDomain[]) => c.length)
       ),
       { initialValue: null }
     );

  NEXT: Switch to conference-form.schema.ts and continue with TODO 13
*/
export const EXISTING_CONFERENCES_COUNT = createManagedMetadataKey(() => {
  const api = inject(ConferenceApi);

  return toSignal(
    api.loadConferences().pipe(map((c: UpdateConferenceDomain[]) => c.length)),
    {initialValue: null}
  );
});

