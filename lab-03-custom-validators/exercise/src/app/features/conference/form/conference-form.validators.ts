/* TODO 4: Add an async HTTP validator for the event / conference name

  So far, you've worked with synchronous validators that run instantly in the browser.
  But sometimes validation requires checking data on a server - like verifying if a
  conference name is still available. This is where async validators come in!

  Signal Forms provides `validateHttp()` to simplify HTTP-based validation.
  When you run `npm run start`, a backend server starts that maintains a list of
  unavailable conference names (this list can change over time).

  ✅ Backend endpoint details
  - URL: `${environment.CONFERENCES_BACKEND_URL}/name-availability`
  - Method: GET
  - Query param: `name=<currentInputValue>`

  ✅ Response shape
  The endpoint returns JSON like:
    { valid: boolean }

  - `true` → the name is available
  - `false` → the name is already taken or forbidden

  ✅ Your task: Implement `uniqueName(schema)`

  Use the `validateHttp()` helper with these configuration options:

  1) request: Build the HTTP request configuration
     - Return an object with `url` and `params` properties
     - Access the current field value using `ctx.value()`
     - Example: { url: '...', params: { name: ctx.value() } }

  2) onSuccess: Handle successful HTTP responses
     - If `result.valid` is `false`, return a validation error:
       { kind: 'name_already_taken', message: 'User-friendly message here' }
     - If `result.valid` is `true`, return `null` (no error)

  3) onError: Handle network/server failures gracefully
     - Do NOT invalidate the form (return null)
     - Inform the user that validation couldn't be performed
     - Use MatSnackBar to show a friendly message
     - Remember to inject MatSnackBar using inject()

  Hints:
  - Look at `conference-api.ts` to see the API structure
  - Async validators run after sync validators pass

  NEXT: switch back to the conference-form.schema.ts and continue with TODO 5
*/

/* TODO 12: Cross-field validation — date range consistency

  Excellent work optimizing async validation with debouncing!

  So far, all validators you've created validate a single field in isolation.
  But sometimes you need to validate relationships between multiple fields!
  This is called cross-field or multi-field validation.

  Example: A conference's end date must not be before its start date.
  This rule involves TWO fields working together, not just one.

  For cross-field validation, use `validateTree()` instead of `validate()`.
  The validateTree() helper:
  - Validates at the object level (not a single field)
  - Has access to multiple fields through `ctx.fieldTree`
  - Can attach errors to parent objects that affect multiple child fields

  Your task: Implement `startDateMustBeBeforeEndDate(path)`

  Validation rule: date.end must not be earlier than date.start (date.end >= date.start)

  Implementation steps:
  1. Create a function that accepts `path: SchemaPath<ConferenceFormDate>`
  2. Use `validateTree(path, (ctx) => { ... })` for multi-field validation
  3. Inside the callback:
     - Get start date: `ctx.fieldTree.start().value()`
     - Get end date: `ctx.fieldTree.end().value()`
     - Return `null` if either date is missing (skip validation)
     - Compare dates (normalize with setHours to ignore time)
     - If end >= start: return `null` (valid range)
     - If end < start: return error object

  Error object shape:
  {
    kind: 'invalid_date_range',
    message: 'End date must be the same as or after the start date.'
  }

  Note: The error will appear on the parent date object, visible to both fields!

  NEXT: switch to conference-form.schema.ts and continue with TODO 13
*/

/* TODO 15 (Bonus): Rebuild the `uniqueName` as `uniqueNameAsync` with `validateAsync` vs `validateHttp`

  In TODO 4, you implemented async validation using `validateHttp()`, which is great for
  simple HTTP requests. But what if you need more control over the async operation?

  Signal Forms provides `validateAsync()` for advanced async validation scenarios.
  The key difference:
  - `validateHttp()` → Quick setup for simple HTTP GET requests
  - `validateAsync()` → Full control over async operations, uses rxResource for reactive data

  Why use validateAsync?
  - You need to work with existing API services
  - You want to leverage rxResource features (caching, retry logic, etc.)
  - You need more control over the async flow

  Your task: Re-implement `uniqueName` as `uniqueNameAsync` using `validateAsync()`

  Requirements:
  - Keep the validator’s external behavior identical:
    - valid name → returns null
    - invalid name → returns { kind: 'name_already_taken', message: ... }
    - request error → shows snackbar and returns null
  - Use the existing ConferenceApi service from `conference-api.ts`
  - Inject both ConferenceApi and MatSnackBar using inject()

  Implementation approach with validateAsync():
  1. params: Define what changes trigger re-validation (e.g., the field value)
  2. factory: Create an rxResource that calls your API service
  3. onSuccess: Handle the result (return error or null)
  4. onError: Show user feedback and return null

  Hint: Look at the rxResource documentation for the correct structure!

  NEXT: Switch to the `conference-form.schema.ts` and deregister the uniqueName and
  register the uniqueNameAsync in TODO 16
*/
