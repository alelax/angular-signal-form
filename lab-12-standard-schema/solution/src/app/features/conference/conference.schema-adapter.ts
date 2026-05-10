// conference.schema-adapter.ts
import * as z from 'zod';
import { postConferencesBody } from './generated/conference.openapi';

const requiredString = (message: string) => {
  /* TODO 3: Enforce that required string fields reject empty values

    Problem: HTML inputs use "" for empty fields, but z.string() accepts "" as valid.
    Solution: Use trim() + min(1) to reject empty/whitespace-only strings.

    Your task - return a schema that trims and requires at least 1 character:
    return z.string().trim().min(1, { message });
  */

  /* TODO 4: Test and verify error messages

    Test the form - empty fields should now show validation errors!
    But you'll see generic messages like "String must contain at least 1 character(s)".

    The fix is already in place: min(1, { message }) uses the custom message parameter.
    Verify that field-specific messages appear (e.g., "Please enter a conference name.").
  */
  return z.string().trim().min(1, {
    message,
  });
};

const requiredUrl = (
  requiredMessage = 'Please enter a URL.',
  invalidUrlMessage = 'Please enter a valid URL.'
) => z.string().trim().min(1, { message: requiredMessage }).url({ message: invalidUrlMessage });

const requiredDateTime = (
  requiredMessage = 'Please enter a date.',
  invalidMessage = 'Please enter a valid date.'
) =>
  /* TODO 5: Bridge the Date/string gap using Zod preprocessing

    Problem: Backend expects ISO strings, but Material datepicker provides Date objects.
    Solution: Use z.preprocess() to transform values BEFORE validation.

    Your task: inspect the code below and understand how it works.

    The preprocessing function below converts:
    - null/undefined → '' (to trigger required validation)
    - Date objects → ISO string (e.g., "2026-03-15T10:30:00.000Z")
    - Other values → passed through unchanged
  */
  z.preprocess((value) => {
    if (value == null) return '';
    return value instanceof Date ? value.toISOString() : value;
  }, z.string().trim().min(1, { message: requiredMessage }).datetime({ offset: true, message: invalidMessage }));

/* TODO 6: Review the extended schema implementation

  The helpers above (requiredString, requiredUrl, requiredDateTime) are combined here
  using Zod's .extend() to override specific fields from the generated API schema:

  Inspect how the schema is extended below.

  - date fields: Add Date→ISO preprocessing + custom messages
  - string fields: Reject empty strings + custom messages
  - url field: Validate URL format + custom messages

  NEXT: Return to conference-form.schema.ts and continue with TODO 7
*/
export const postConferencesBodyForForm = postConferencesBody.extend({
  date: z.object({
    start: requiredDateTime('Please enter a start date.', 'Please enter a valid start date.'),
    end: requiredDateTime('Please enter an end date.', 'Please enter a valid end date.'),
  }),
  name: requiredString('Please enter a conference name.'),
  location: requiredString('Please enter a location.'),
  description: requiredString('Please enter a description.'),

  url: requiredUrl('Please enter a URL.', 'Please enter a valid URL.'),
});
