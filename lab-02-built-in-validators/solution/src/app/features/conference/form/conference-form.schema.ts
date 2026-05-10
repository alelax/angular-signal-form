/* TODO 1: Create the Conference Schema with Built-in Validators

  In Lab 01, you created a form without validation. Now you'll add validation rules!

  Create and export a function named `conferenceSchema` that:
  - Accepts a parameter `path: SchemaPathTree<ConferenceFormModel>`
  - Applies validators to form fields using the path parameter

  Apply these built-in validators:

  For path.name:
    - required() - ensures the field is not empty
    - minLength(3) - requires at least 3 characters
    - maxLength(30) - limits to 30 characters

  For path.date.start:
    - required() - start date must be selected

  For path.date.end:
    - required() - end date must be selected

  For path.location:
    - required()

  For path.url:
    - required()

  Import validators from '@angular/forms/signals': required, minLength, maxLength
*/
import {disabled, hidden, maxLength, minLength, required, SchemaPathTree} from '@angular/forms/signals';
import {signal} from '@angular/core';

import {ConferenceFormModel} from './conference-form.model';

export const formDisabled = signal(false);

export const conferenceFormSchema = (path: SchemaPathTree<ConferenceFormModel>) => {

  required(path.name, {
    message: 'Please enter a conference name.'
  });
  minLength(path.name, 3, {
    message: (ctx) => `Please enter at least ${ctx.fieldTree().minLength!()} characters.`
  });
  maxLength(path.name, 30, {
    message: (ctx) => `Please enter maximum ${ctx.fieldTree().maxLength!()} characters.`
  });

  required(path.date.start);
  required(path.date.end);

  required(path.location);

  required(path.url);

  hidden(path.url, ({valueOf}) => valueOf(path.online) === false);
  hidden(path.location, ({valueOf}) => valueOf(path.online) !== false);

  disabled(path, () =>
    formDisabled()
      ? 'No additional conferences can be added because there are no available venues.'
      : false
  );
}

/* TODO 2: Add Custom Error Messages to Validators

  Default error messages are generic. Let's provide user-friendly custom messages!

  Enhance your validators by adding a second parameter with a message option:

  For static messages:
  - Use: { message: 'Your custom message here' }

  For dynamic messages (minLength/maxLength):
  - Use a function: { message: (ctx) => `Message with ${ctx.fieldTree().minLength!()} value` }
  - ctx.fieldTree() gives access to validator metadata
  - ctx.fieldTree().minLength!() returns the minimum length value
  - ctx.fieldTree().maxLength!() returns the maximum length value

  Example messages:
  - required: "Please enter a conference name."
  - minLength: "Please enter at least 3 characters."
  - maxLength: "Please enter maximum 30 characters."

  NEXT: Continue in conference-form.ts with TODO 3
*/

/* TODO 8: Use the hidden() Helper to Control Field Visibility

Now let's make fields conditionally visible based on the "Online event" toggle!

You may have encountered using `when` conditions on required validators in the getting
started exercises to handle conditional validation. While that approach works, the
hidden() helper is a better choice because it's more extendable and keeps your code
cleaner. Instead of adding `when` conditions to each validator, you can control field
visibility in one place.

The hidden() helper works similarly to disabled():
- First parameter: the field path to hide/show
- Second parameter: a callback that returns true (hidden) or false (visible)

Task: Hide the URL field when the event is in-person (online = false)

Implementation:
hidden(path.url, ({valueOf}) => valueOf(path.online) === false)
hidden(path.location, ({valueOf}) => valueOf(path.online) !== false)

This means:
- When online is false → URL field is hidden
- When online is true → URL field is visible
- Hidden fields are automatically excluded from validation!

The template in conference-form.ts already checks the hidden() state using:
@if (!conferenceForm.url().hidden()) to show/hide the field.

NEXT: Continue with TODO 9 in conference-form.ts to see error display for the URL field
*/


/* TODO 13: Create a Signal to Control Form Disabled State

  In traditional Angular forms, you'd call form.disable() or form.enable().
  With Signal Forms, we control this with signals and the `disabled()` helper.

  Steps to set this up:
  1. Before the schema function, create and export a signal:
     export const formDisabled = signal(false);
  2. Import signal from '@angular/core'
  3. Import disabled from '@angular/forms/signals'

  This signal will act as a reactive switch to enable/disable form fields.
  When formDisabled is true, fields will be disabled.
  When formDisabled is false, fields will be enabled.
*/

/* TODO 14: Disable a Form Field Using the disabled Helper

  Now use the disabled helper to make a field respond to the formDisabled signal.

  Steps:
  1. Inside the schema function, after the validators
  2. Call disabled(path.name, formDisabled)
     - First parameter: the field to disable
     - Second parameter: the signal controlling the disabled state
  3. This creates a reactive connection - when formDisabled changes,
     the field's disabled state updates automatically!

  For now, just disable the name field. You'll disable all fields later.

  NEXT: Switch back to conference-form.ts and continue with TODO 15
*/

/* TODO 18: Provide User-Friendly Disabled Reasons

  Currently we disable only one field, but the good news is that the disabled function
  accepts a SchemaPath, which means we can also just pass the main path to disable the  entire form!

  Furthermore, instead of just disabling fields, let's tell users WHY they're disabled!
  The disabled helper can return a string message instead of just true/false.

  Steps to disable all fields disabled logic:
  1. Change disabled(path.name, formDisabled) to disabled(path, formDisabled)

  Steps to provide a user-friendly reason:
  1. Change the second argument to a function: disabled(path, () => {})
  2. The callback should check the formDisabled signal
  3. Return a string message when disabled, or false when enabled

  Example implementation:
  disabled(path, () =>
    formDisabled()
      ? 'No additional conferences can be added because there are no available venues.'
      : false
  );

  NEXT: Switch to conference-form.ts and continue with TODO 19 to render the disabled reason
*/
