import { SchemaPathTree, validateStandardSchema } from '@angular/forms/signals';

import { postConferencesBodyForForm } from '../conference.schema-adapter';

import { startDateMustBeBeforeEndDate, uniqueName } from './conference-form.validators';
import { ConferenceFormModel } from './conference-form.model';
import {postConferencesBody} from '../generated/conference.openapi';

/* TODO 1: Generate TypeScript types and Zod schemas from the backend OpenAPI specification

  In previous labs, you manually wrote validators like required(), minLength(), and maxLength().
  Now you'll learn how to generate validation schemas directly from your backend API contract!

  This approach provides:
  - Single source of truth: Backend defines validation rules once
  - Automatic sync: Re-generate when API changes
  - Type safety: Generated types match API expectations

  Your task: Run the generation command to create Zod schemas from the backend API:

  npm run generate:api

  This uses orval to read the OpenAPI spec and generate:
  - TypeScript interfaces for all API models
  - Zod validation schemas matching backend rules

  Generated files will be created in: src/app/features/conference/generated/

  NEXT: Continue with TODO 2 below
*/

export const conferenceSchema = (path: SchemaPathTree<ConferenceFormModel>) => {
  /* TODO 2: Integrate the generated API schema validation

    Add schema validation using the generated schema:

    1. Import at top: import { postConferencesBody } from '../generated/conference.openapi';
    2. Call: validateStandardSchema(path, postConferencesBody);

    Expected: TypeScript compilation error!
    The API schema expects ISO date strings, but your form uses Date objects.
    Also, empty strings pass validation for required fields.

    NEXT: Open conference.schema-adapter.ts and continue with TODO 3
  */

  /*
  This is the solution for TODO 2 - it will be overwritten in TODO 7 - thus commented out
  validateStandardSchema(path, postConferencesBody);
   */

  /* TODO 7: Use the extended schema with preprocessing

    Switch from the raw generated schema to the extended schema:

    Change: validateStandardSchema(path, postConferencesBody)
    To: validateStandardSchema(path, postConferencesBodyForForm)

    The extended schema (from conference.schema-adapter.ts):
    - Converts Date objects to ISO strings automatically
    - Rejects empty strings for required fields
    - Uses custom user-friendly error messages
  */
  validateStandardSchema(path, postConferencesBodyForForm)

  /* TODO 8: Combine schema validation with custom cross-field validators

    Schema validation handles field-level rules, but not relationships between fields.
    Re-add the custom validator for: "end date must be >= start date"

    Add after validateStandardSchema:
    startDateMustBeBeforeEndDate(path.date);
  */
  startDateMustBeBeforeEndDate(path.date);

  /* TODO 9: Re-add async backend validation for unique conference names

    Schema validation can't check dynamic rules that require database queries.
    Re-add the async validator to check if conference name is already taken:

    uniqueName(path.name);
  */
  uniqueName(path.name);

  /* TODO 10: Test the complete validation system

    Test all validation types:
    1. Required fields: Tab through without entering data
    2. Date validation: Enter end date before start date
    3. Async validation: Try name "Angular summit 2026" (already taken)
    4. URL validation: Toggle online, enter invalid URL

    You've built a hybrid system: generated schema + custom validators + async validation!

    CONGRATULATIONS! You've mastered integrating backend-generated schemas with custom validation logic.
  */
};
