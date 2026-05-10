import {debounce, maxLength, minLength, required, SchemaPathTree} from '@angular/forms/signals';

import {mustStartWithUpperCase} from '../../../core/validators';

import {startDateMustBeBeforeEndDate, uniqueName} from './conference-form.validators';
import {ConferenceFormModel} from './conference-form.model';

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

  /* TODO 2: Wire up the `mustStartWithUpperCase` validator with the name field

  Now that you've created the custom validator in TODO 1, let's integrate it
  into the form schema!

  Integrating custom validators works the same way as built-in validators:
    - Call the validator function
    - Pass the field path as the first parameter
    - The validator automatically connects to the field
  */
  mustStartWithUpperCase(path.name);

  /* TODO 3: Test the custom validator in the browser

  Time to verify that your custom validator is working correctly!

  Steps to test:
  1. Run the application: `npm run start`
  2. Open the browser and navigate to the conference form
  3. Try entering conference names that violate the uppercase rule

  Test cases to try:
  - "angular conference" → Should show the uppercase error
  - "Angular Conference" → Should NOT show the uppercase error
  - "angular" → Should show both minLength AND uppercase errors
  - "" (empty) → Should show required error (runs before uppercase check)

  NEXT: switch back to conference-form.validators.ts and continue with TODO 4
  */

  /* TODO 5: Integrate the async HTTP validator with the conference name field

  You've implemented the `uniqueName` async validator in TODO 4.
  Now let's add it to the form schema to validate conference names against the backend!

  Async validators work just like sync validators when wiring them up:
  - Call the validator function
  - Pass the field path as the parameter
  - The validator automatically integrates into the validation chain

  Validation flow with async validators:
  1. User types in the name field
  2. Sync validators run first (required, minLength, maxLength, uppercase)
  3. If all sync validators pass, async validator runs (HTTP request)
  4. Field enters "pending" state while waiting for server response
  5. Once response arrives, validation completes

  Note: Async validators only run after ALL sync validators pass!
  This prevents unnecessary HTTP requests for obviously invalid input.

  NEXT: continue with TODO 6 inside the `conference-form.ts` file.
  */
  uniqueName(path.name);

  /* TODO 10: Optimize the async name validation using debounce

  In TODO 9, you observed that the async validator sends an HTTP request on every keystroke.
  For a user typing "Angular Conference", that's 19 HTTP requests! This wastes bandwidth,
  server resources, and can create a poor user experience.

  The solution: debouncing! Debouncing delays validation until the user pauses typing.

  Signal Forms provides a `debounce()` helper to control when validation runs:
  - First parameter: the field path to debounce
  - Second parameter: delay in milliseconds (e.g., 350ms)

  How it works:
  - User types a character
  - Timer starts (e.g., 350ms countdown)
  - If user types again, timer resets
  - When timer completes without interruption, validation runs
  - Result: Only one HTTP request after user finishes typing!

  Your task:
  - Call `debounce(path.name, 350)` to add a 350ms debounce to the name field
  - Place this AFTER your validators (order matters for clarity)
  - The debounce applies to async validators on this field

  Note: Sync validators still run immediately - debouncing only affects async validators!
  */
  debounce(path.name, 350);

  /* TODO 11: Verify the impact of debouncing on network requests

  Time to see the dramatic improvement debouncing provides!

  Steps to verify:
  1. Open the application in the browser
  2. Open Developer Tools and switch to the Network tab
  3. Filter by XHR/Fetch to see only HTTP requests
  4. Clear the network log
  5. Start typing into the conference name input field
  6. Type continuously without pausing (e.g., "Angular Conference 2026")

  What to observe:
  - Before debounce (TODO 9): ~19 HTTP requests for "Angular Conference"
  - After debounce (now): Just 1-2 HTTP requests total!
  - The request only fires after you stop typing for 350ms
  - If you pause mid-typing, you'll see a request at that pause point

  NEXT: Go back to `conference-form.validators.ts` and continue with TODO 12.
  */

  required(path.date.start, {
    message: 'Please enter a start date.',
  });

  required(path.date.end, {
    message: 'Please enter an end date.',
  });

  /* TODO 13: Register the cross-field date validator

  You've implemented the `startDateMustBeBeforeEndDate` validator.
  Now let's integrate it into the schema to validate the date range!

  Key difference from single-field validators:
  - Single-field: applied to a leaf field like `path.name` or `path.date.start`
  - Cross-field: applied to a PARENT object like `path.date` (contains start and end)

  Why attach to the parent?
  - The validator needs access to BOTH start and end fields
  - The error belongs to the date range relationship, not one specific field
  - Both child fields can display the parent's error

  Your task:
  - Call `startDateMustBeBeforeEndDate(path.date)`
  - Note: We're passing `path.date`, NOT `path.date.start` or `path.date.end`
  - This validates the entire date object

  */
  startDateMustBeBeforeEndDate(path.date);

  /* TODO 14: Verify the cross-field validation in the browser

  Time to see cross-field validation in action!

  Steps to test:
  1. Run the application (if not already running)
  2. Navigate to the conference form in the browser
  3. Interact with the Start date and End date fields

  Test scenarios to try:

  Scenario 1: Invalid date range (end before start)
  - Set start date: March 15, 2026
  - Set end date: March 10, 2026
  - Expected: Error appears below the date row
  - Expected: Error message: "End date must be the same as or after the start date."

  Scenario 2: Valid - same day event
  - Set both dates to: March 15, 2026
  - Expected: No error (same day is valid)

  Scenario 3: Valid date range
  - Set start date: March 15, 2026
  - Set end date: March 20, 2026
  - Expected: No error

  NEXT: navigate to conference-form.validators.ts and continue with TODO 15.
  */

  required(path.location, {
    message: 'Please enter a location.',
    when: ({ valueOf }) => valueOf(path.online) === false,
  });

  required(path.url, {
    message: 'Please enter a url.',
    when: ({ valueOf }) => valueOf(path.online) === true,
  });

  /* TODO 16 (Bonus): Switch to the async validator implementation

  You rebuilt the name validator using `validateAsync` instead of `validateHttp`.
  Now let's switch the schema to use the new implementation!

  Both validators (`uniqueName` vs `uniqueNameAsync`) have identical behavior
  from the user's perspective - they just use different internal mechanisms.

  Your task:
  1. In this file, locate the line with `uniqueName(path.name)`
     (it should be commented out from TODO 5)
  2. If it's uncommented, comment it out or remove it
  3. Add the new validator: `uniqueNameAsync(path.name)`

  Note: Only one async validator should be registered for the name field at a time!
  */

  /* TODO 17 (Bonus): Verify the validateAsync implementation works correctly

  Let's confirm that your `validateAsync` implementation works exactly like `validateHttp`!

  Steps to test:
  1. Run the application (if not already running)
  2. Navigate to the conference form
  3. Type a valid conference name (starts with uppercase, at least 3 characters)
  4. Wait for the debounce delay (350ms) and watch for the async validation

  Test cases:
  - Try: "Angular Conference" → Should validate successfully (green)
  - Try: "Angular summit 2026" → Should show "name already taken" error
  - Test the debouncing: Type quickly and verify only one request is sent

  What to observe:
  - The pending hint appears while validating: "Checking if name is still available..."
  - The validation behaves identically to the validateHttp version
  - Network tab shows the same HTTP request patterns
  - Error messages are identical

  This confirms that `validateAsync` and `validateHttp` are interchangeable when
  implementing the same validation logic!

  Summary of what you learned:
  ✅ Created custom sync validators with validate()
  ✅ Built async HTTP validators with validateHttp()
  ✅ Implemented cross-field validators with validateTree()
  ✅ Optimized async validation with debounce()
  ✅ Rebuilt async validators using validateAsync() with rxResource

  CONGRATULATIONS! You've successfully completed the custom validators lab and mastered
  all the different types of validators in Angular Signal Forms!
  */
};
