import {debounce, maxLength, metadata, minLength, required, SchemaPathTree,} from '@angular/forms/signals';
import {signal} from '@angular/core';

import {mustStartWithUpperCase} from '../../../core/validators';

import {uniqueName, startDateMustBeBeforeEndDate} from './conference-form.validators';
import {ConferenceFormModel} from './conference-form.model';
import {EXISTING_CONFERENCES_COUNT} from './conference-form.metadata';

export const formUpdateCount = signal(0);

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
  uniqueName(path.name);
  debounce(path.name, 350);

  required(path.date.start, {
    message: 'Please enter a start date.',
  });

  required(path.date.end, {
    message: 'Please enter a end date.',
  });

  /* TODO 7: Add first EXISTING_CONFERENCES_COUNT metadata value to demonstrate reduce

  You created the EXISTING_CONFERENCES_COUNT metadata key in TODO 6 with a reduce
  function. Now let's see how multiple metadata values get aggregated!

  Recall from TODO 6:
  - EXISTING_CONFERENCES_COUNT uses a reduce function: Math.min(acc, item) + 1
  - It has an initial value: 5 (from getInitial)
  - The reduce function combines multiple values into one

  The scenario:
  You're going to attach the same metadata key (EXISTING_CONFERENCES_COUNT) to the
  same field (path.name) multiple times with different values. This demonstrates
  how the reduce function aggregates these values.

  Why would you attach metadata multiple times?
  In real applications, different parts of your schema might want to contribute to
  the same metadata. For example:
  - One validator might set a count based on local data
  - Another validator might set a count based on remote data
  - The reduce function determines how to combine these into one final value

  Your task:
  Attach the first EXISTING_CONFERENCES_COUNT metadata value to the name field.

  Implementation:
  metadata(path.name, EXISTING_CONFERENCES_COUNT, () => 2);

  Note: This is the first of two metadata attachments. You'll add another in TODO 8
  to see how multiple values are reduced together!
  */

  /*
  SOLUTION OF TODO 7 - will be replaced in TODO 13 therefore its commented out
  metadata(path.name, EXISTING_CONFERENCES_COUNT, () => 2);
   */

  /* TODO 8: Add second EXISTING_CONFERENCES_COUNT metadata value to see reduce in action

  Now let's attach a second value and observe how the reduce function combines them!

  Your task:
  Attach a second EXISTING_CONFERENCES_COUNT metadata value to the same field.

  Implementation:
  metadata(path.name, EXISTING_CONFERENCES_COUNT, () => 10);

  NEXT: Switch to conference-form.ts and continue with TODO 9
  */

  /*
  SOLUTION OF TODO 8 - will be replaced in TODO 13 therefore its commented out
  metadata(path.name, EXISTING_CONFERENCES_COUNT, () => 10);
   */

  /* TODO 13: Switch from static metadata to managed metadata

  You returned from TODO 12 where you implemented createManagedMetadataKey to fetch
  the real conference count from the backend. Now let's update the schema to use it!

  Your task:
  1. Remove or comment out the two existing metadata calls from TODO 7 and 8:
     // metadata(path.name, EXISTING_CONFERENCES_COUNT, () => 2);
     // metadata(path.name, EXISTING_CONFERENCES_COUNT, () => 10);

  2. Add a single metadata call with an empty factory:
     metadata(path.name, EXISTING_CONFERENCES_COUNT, () => {});

  Run the app and check out if the new managed metadata works as expected!

  NEXT: Switch to ui/field-hints.ts and continue with TODO 14
  */
  metadata(path.name, EXISTING_CONFERENCES_COUNT, () => {});

  startDateMustBeBeforeEndDate(path.date);

  required(path.location, {
    message: 'Please enter a location.',
    when: ({ valueOf }) => valueOf(path.online) === false,
  });

  required(path.url, {
    message: 'Please enter a url.',
    when: ({ valueOf }) => valueOf(path.online) === true,
  });
};
