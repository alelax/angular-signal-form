import {
  metadata,
  debounce,
  maxLength,
  minLength,
  required,
  SchemaPathTree, applyEach,
} from '@angular/forms/signals';

import { ConferenceFormModel } from './conference-form.model';

import { mustStartWithUpperCase } from '../../../core/validators';
import {scheduleSchema} from '../../../pattern/schedule-form/schedule-form.schema';

import { ALREADY_ADDED_CONFERENCES, CONFERENCE_NAME_MUST_BE_UNIQUE } from './conference-form.metadata';
import { uniqueName, startDateMustBeBeforeEndDate } from './conference-form.validators';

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

  startDateMustBeBeforeEndDate(path.date);

  required(path.location, {
    message: 'Please enter a location.',
    when: ({ valueOf }) => valueOf(path.online) === false,
  });

  required(path.url, {
    message: 'Please enter a url.',
    when: ({ valueOf }) => valueOf(path.online) === true,
  });

  metadata(path.name, CONFERENCE_NAME_MUST_BE_UNIQUE, () => 'Tickets sales starts in March');
  metadata(path.name, ALREADY_ADDED_CONFERENCES, () => 50);

  /* TODO 21: Apply validations to schedule array items using applyEach

  Let's apply that schema to ALL items in the schedule array!

  The challenge with form arrays:
  The schedule field is an array of Schedule objects.
  Each item in the array needs independent validation.
  Applying validators to path.schedule would validate the array itself, not the items.

  We need a way to say: "Apply this schema to EACH item in the array"

  Signal Forms provides applyEach():
  applyEach is a helper specifically designed for form arrays:
  - First parameter: The path to the array field
  - Second parameter: The schema to apply to each item
  - Automatically loops through all array items
  - Applies the schema to each item independently
  - Updates when items are added or removed

  Your task:
  Apply the scheduleSchema to each item in the schedule array.

  Implementation:
  applyEach(path.schedule, scheduleSchema);
  */
  applyEach(path.schedule, scheduleSchema);

  /* TODO 22: Test the complete form array implementation with dynamic schedule items

  You've built a complete subform and form array system! Now let's verify everything works.

  Your task:
  Test the complete functionality in the browser to see subforms and arrays in action!

  Steps to test:
  1. Run the application:
     npm run start
  2. Navigate to the conference form
  3. Test initial state:
     - Form should display one empty schedule item
     - Remove button should be disabled (first item can't be removed)
     - Add button should be enabled
  4. Test validation on the first schedule:
     - Leave title empty and tab through fields
     - Expected: "Please enter a title." error
     - Enter "Hi" (2 characters)
     - Expected: "Please enter at least 3 characters." error
     - Enter "Angular Workshop" (valid)
     - Expected: No error, validation passes
  5. Test adding schedule items:
     - Click the "+" button on any schedule item
     - Expected: New empty schedule item appears below
     - Each item is independent
     - Add 3-4 schedule items to see the array grow
  6. Test removing schedule items:
     - Notice the first item's "-" button is disabled
     - Click "-" on the second or third item
     - Expected: That specific item is removed
     - Other items remain unchanged
     - Array automatically renumbers
  7. Test independent validation:
     - Fill out the first schedule with valid data
     - Leave the second schedule invalid (empty title)
     - Expected: Errors only appear on the invalid item
     - Valid items remain valid
     - Form is invalid if ANY item is invalid
  8. Test all field validations per item:
     - Start time: Required
     - End time: Required
     - Title: Required, 3-100 characters
     - Description: Max 500 characters
  9. Test form submission:
     - Fill all conference fields (name, dates, location/URL)
     - Fill all schedule items with valid data
     - Click Submit
     - Expected: Conference created with all schedule items
     - Check the confirmation and list view

  What to observe:

  ✅ Subform component reusability:
  - Same ScheduleForm component used for every schedule item
  - Each instance operates independently
  - Clean separation of concerns

  ✅ Dynamic array behavior:
  - Add items dynamically without page refresh
  - Remove items without affecting others
  - Array always has at least one item
  - Smooth UI updates

  ✅ Independent validation:
  - Each item validates separately
  - Errors don't leak between items
  - Form-level validation aggregates all items
  - Clear error feedback per item
  Key patterns you learned:

  CONGRATULATIONS! You've successfully completed Lab 07 - Subforms and Form Arrays!

  What you mastered:
  ✅ Creating reusable subform components with FieldTree inputs
  ✅ Building form arrays with dynamic add/remove functionality
  ✅ Applying validation schemas to array items with applyEach
  ✅ Managing parent-child communication with inputs/outputs
  ✅ Implementing immutable array updates for reactivity
  ✅ Creating complex nested form structures
  ✅ Maintaining type safety throughout the stack

  These patterns scale from simple arrays to complex nested structures.
  You're now ready to build sophisticated forms in real-world applications!
  */
};
