import {JsonPipe} from '@angular/common';
import {HttpErrorResponse} from '@angular/common/http';
import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {ReactiveFormsModule} from '@angular/forms';
import {form, FormField, submit} from '@angular/forms/signals';
import {MatButton} from '@angular/material/button';
import {MatNativeDateModule} from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatError, MatFormField, MatHint, MatInput, MatLabel, MatSuffix,} from '@angular/material/input';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {Router} from '@angular/router';
import { firstValueFrom } from 'rxjs';

import {CodeBlockComponent} from '../../../ui/code-block/code-block';
import {ErrorSummaryComponent} from '../../../ui/errors/errors';
import {FormState} from '../../../ui/form-state/form-state';
import {ConferenceApi} from '../conference-api';

import {conferenceFormInitialState, ConferenceFormModel} from './conference-form.model';
import {conferenceSchema} from './conference-form.schema';

@Component({
  selector: 'sfw-form',
  template: `
    <div class="grid">
      <mat-card appearance="outlined">
        <mat-card-header>
          <mat-card-title>Create Conference</mat-card-title>
        </mat-card-header>

        <mat-card-content>
          <!-- TODO 11: Display backend validation errors in the UI

        Now that your submit callback returns backend errors (from TODO 9), let's display
        them to the user!

        You've learned that field-specific errors appear on individual fields using
        field().errors(). But what about form-level errors that don't belong to a
        specific field? These are called "submit errors" or "form-level errors".

        Signal Forms provides conferenceForm().errors() to access form-level errors.
        These are typically validation errors returned by the backend after submission.

        Your task:
        - Use the pre-built <sfw-errors> component to display form-level errors
        - Pass conferenceForm().errors() to the component's [errors] input
        - The component will automatically format and display all backend errors

        Example structure (already implemented):
        <sfw-errors [errors]="conferenceForm().errors()" />

        Benefits:
        - Users see backend validation errors clearly at the top of the form
        - Errors persist until the user corrects and resubmits
        - Professional error handling matching modern UX patterns

        Test it:
        - Try submitting a conference with location "Lausanne"
        - Backend returns an error: "Conferences cannot be held in Lausanne"
        - Error appears prominently above the form fields

        CONGRATULATIONS! You've successfully completed the form submission lab!

        Summary of what you learned:
        ✅ Created submit buttons that trigger form submission
        ✅ Used the submit() helper to handle form submission
        ✅ Understood that submit callbacks only run for valid forms
        ✅ Sent form data to backend APIs
        ✅ Handled HTTP errors gracefully
        ✅ Fed backend validation errors back into the form
        ✅ Displayed form-level errors to users
        -->
          <sfw-errors [errors]="conferenceForm().errors()"/>

          <form>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Conference name</mat-label>
              <input matInput [formField]="conferenceForm.name"/>

              @if (conferenceForm.name().pending()) {
                <mat-hint>Checking if name is still available...</mat-hint>
              }
              @for (error of conferenceForm.name().errors(); track $index) {
                <mat-error>{{ error.message }}</mat-error>
              }
            </mat-form-field>

            <div class="date-row">
              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>Start date</mat-label>
                <input
                  matInput
                  [matDatepicker]="startPicker"
                  [formField]="conferenceForm.date.start"
                />
                <mat-datepicker-toggle matIconSuffix [for]="startPicker"></mat-datepicker-toggle>
                <mat-datepicker #startPicker></mat-datepicker>
                @for (error of conferenceForm.date.start().errors(); track $index) {
                  <mat-error>{{ error.message }}</mat-error>
                }
              </mat-form-field>

              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>End date</mat-label>
                <input matInput [matDatepicker]="endPicker" [formField]="conferenceForm.date.end"/>
                <mat-datepicker-toggle matIconSuffix [for]="endPicker"></mat-datepicker-toggle>
                <mat-datepicker #endPicker></mat-datepicker>
                @for (error of conferenceForm.date.end().errors(); track $index) {
                  <mat-error>{{ error.message }}</mat-error>
                }
              </mat-form-field>
            </div>

            @for (error of conferenceForm.date().errors(); track $index) {
              <mat-error>{{ error.message }}</mat-error>
            }

            <mat-slide-toggle [formField]="conferenceForm.online"
            >Online conference
            </mat-slide-toggle
            >

            @if (conferenceForm.online().value()) {
              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>URL</mat-label>
                <input matInput [formField]="conferenceForm.url"/>
                @for (error of conferenceForm.url().errors(); track $index) {
                  <mat-error>{{ error.message }}</mat-error>
                }
              </mat-form-field>
            } @else {
              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>Location</mat-label>
                <input matInput [formField]="conferenceForm.location"/>
                @for (error of conferenceForm.location().errors(); track $index) {
                  <mat-error>{{ error.message }}</mat-error>
                }
              </mat-form-field>
            }

            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Description</mat-label>
              <textarea matInput rows="3" [formField]="conferenceForm.description"></textarea>
            </mat-form-field>

            <div class="actions">
              <button mat-button type="button" (click)="reset()">Reset</button>

              <!-- TODO 1: Add a submit button to enable form submission

              In previous labs, you built forms with validation, but never actually submitted
              them to a backend! This lab focuses on form submission and handling backend responses.

              Currently, the form only provides a reset button. Let's add a submit button to
              allow users to save their conference data.

              Your task:
              - Add a Material button with type="button"
              - Use the "filled" appearance: matButton="filled"
              - Bind a click event to call a submitForm() method
              - Display the text "Submit"

              Example implementation:
              <button matButton="filled" type="button" (click)="submitForm()">Submit</button>

              Note: The submitForm() function doesn't exist yet - you'll create it in TODO 2!
              For now, adding this button will cause a temporary error until you implement the method.
              -->
              <button matButton="filled" type="button" (click)="submitForm()">Submit</button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
      <div class="code-blocks-container">
        <sfw-form-state [form]="conferenceForm"/>
        <sfw-code-block
          title="Form value"
          code="conferenceForm().value()"
          [json]="conferenceForm().value() | json"
        />
        <sfw-code-block
          title="Form errors"
          code="conferenceForm().errors()"
          [json]="conferenceForm().errors() | json"
        />
        <sfw-code-block
          title="Form error summary"
          code="conferenceForm().errorSummary()"
          [json]="conferenceForm().errorSummary() | json"
        />
      </div>
    </div>
  `,
  styleUrl: './conference-form.scss',
  imports: [
    MatCard,
    MatSuffix,
    MatCardContent,
    MatFormField,
    MatLabel,
    MatInput,
    MatButton,
    MatCardHeader,
    MatCardTitle,
    MatNativeDateModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    CodeBlockComponent,
    JsonPipe,
    FormState,
    FormField,
    MatSlideToggle,
    MatError,
    MatHint,
    ErrorSummaryComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceForm {
  /* TODO 4: Inject the ConferenceApi service for backend communication

  Before implementing form submission, you need access to the service that
  communicates with the backend API.

  - Use Angular's inject() function to get an instance of ConferenceApi
  - Store it in a private field: #conferenceApi
  - This follows Angular's modern dependency injection pattern with inject()

  Implementation:
  #conferenceApi = inject(ConferenceApi);
  */
  #conferenceApi = inject(ConferenceApi);

  /* TODO 5: Inject the MatSnackBar service for user notifications

  After submitting a form, users need feedback about the result - was it successful
  or did something go wrong? This is where MatSnackBar comes in!

  MatSnackBar is Angular Material's service for displaying brief messages (toasts/notifications):
  - Success messages: "Conference successfully added!"
  - Error messages: "Something went wrong while adding the conference."
  - Informational updates: "Processing your request..."

  Your task:
  - Use Angular's inject() function to get an instance of MatSnackBar
  - Store it in a private field: #snackBar
  - You'll use this later to show success and error messages

  Implementation:
  #snackBar = inject(MatSnackBar);
  */
  #snackBar = inject(MatSnackBar);
  #router = inject(Router);

  #conferenceFormModel = signal<ConferenceFormModel>(conferenceFormInitialState);

  conferenceForm = form(this.#conferenceFormModel, conferenceSchema);

  reset() {
    this.conferenceForm().reset(conferenceFormInitialState);
  }

  /* TODO 2: Implement the submitForm method using the submit() helper

  Now let's implement the submitForm() method that's called when users click the
  submit button from TODO 1!

  Signal Forms provides a submit() helper that handles form submission intelligently:
  - Validates the entire form before submitting
  - Only calls your callback if the form is valid
  - Marks all fields as touched to show any hidden errors
  - Manages the form's submitting state automatically

  Your task:
  Create a submitForm() method with the following structure:

  submitForm() {
    console.log('submitForm called'); // You'll see this every time
    submit(this.conferenceForm, async () => {
      console.log('Submit callback executed'); // Only when form is valid
      // Your submission logic goes here
      return null; // For now, return null (no errors)
    });
  }
  */

  /* TODO 3: Test and understand when the submit callback executes

  Time to see the submit() helper's intelligent validation in action!

  Steps to test:

  1. Open the application in the browser (npm run start if not already running)
  2. Navigate to the conference form
  3. Open the browser's Developer Tools
  4. Switch to the Console tab
  5. Click the Submit button WITHOUT filling out the form

  What you'll observe:
  - Console shows: "submitForm called"
  - Console does NOT show: "Submit callback executed"
  - Why? The form is invalid! submit() validated the form and prevented execution
  - All fields are now marked as touched, showing their validation errors

  6. Now fill out ALL required fields correctly:
     - Conference name (uppercase, 3+ characters, not already taken)
     - Start date
     - End date (must be >= start date)
     - Location OR URL (depending on online toggle)

  7. Click Submit again

  What you'll observe now:
  - Console shows BOTH log statements:
    - "submitForm called"
    - "Submit callback executed"
  - The callback runs because the form is now valid!

  The submit() helper acts as a gatekeeper - your callback only executes when
  the form passes all validation rules. This prevents sending invalid data to
  the backend and provides a better user experience by showing all errors first.
  */

  /* TODO 6: Send the validated form data to the backend API

  Let's implement the actual data submission!
  Your task: Update the submit callback to send data to the backend

  Implementation steps:

  1. Get the form value:
     const conferenceFormValue = this.conferenceForm().value();

  2. Send to backend using the ConferenceApi service:
     await firstValueFrom(this.#conferenceApi.addConference(conferenceFormValue));

     Note: firstValueFrom() converts an RxJS Observable into a Promise so you can
     use async/await syntax. This makes the code more readable than subscribing.

  3. Show success feedback to the user:
     this.#snackBar.open(
       `Conference ${this.conferenceForm.name().value()} successfully added`,
       'x'
     );

  4. Reset the form to initial state:
     this.reset();

  5. Navigate to the conference list to show the new entry:
     this.#router.navigate(['/conference/list']);

  6. Return null (no errors):
     return null;

  Error handling:
  - For now, don't worry about errors - we'll handle those in TODO 9
  - The backend call might fail, but we'll address that soon!

  What happens after submission:
  - User sees success message in a snackbar
  - Form resets to empty state
  - User is navigated to see all conferences (including the new one)
  */

  /* TODO 7: Test the complete form submission flow end-to-end

  You've implemented all the submission logic in TODO 6. Now let's verify
  everything works correctly by adding a real conference!

  Steps to test:

  1. Run the application (if not already running):
     npm run start

  2. Navigate to the conference form in the browser

  3. Fill out all required fields with valid data:
     - Conference name: "Angular Connect 2026" (or any unique name)
     - Start date: Pick a future date
     - End date: Same or later than start date
     - Online conference: Toggle on/off as desired
     - If online: Provide a URL (e.g., "https://angular-connect.com")
     - If in-person: Provide a location (e.g., "London") - NOT "Lausanne" yet!
     - Description: Optional text

  4. Click the Submit button

  5. Observe the success flow:
     - Success snackbar appears: "Conference Angular Connect 2026 successfully added"
     - Form resets to empty state
     - You're automatically redirected to the conference list page

  6. Verify your conference appears in the list:
     - Use the side menu to navigate to "Conference List" (if not already there)
     - Find your newly added conference in the list
     - Confirm all details match what you entered
  */

  /* TODO 8: Explore backend validation errors using "Lausanne"

  Frontend validation catches many issues (empty fields, invalid formats, etc.).
  But sometimes the backend has additional business rules that can only be validated
  on the server side!

  The workshop backend has a special rule: conferences cannot be held in Lausanne.
  This is a business rule that the frontend doesn't know about. Let's trigger this
  error and examine what the backend returns!

  Steps to investigate:

  1. Open the application in the browser
  2. Open Developer Tools (F12)
  3. Switch to the Network tab
  4. Filter by XHR/Fetch to see only HTTP requests

  5. Fill out the conference form with these values:
     - Conference name: "Test Conference"
     - Start date: Any future date
     - End date: Same or later
     - Online conference: Toggle OFF (to show location field)
     - Location: "Lausanne" (this will trigger the backend error!)
     - Description: Optional

  6. Click Submit

  7. Observe what happens:
     - The form validates successfully (all frontend validators pass)
     - HTTP request is sent to the backend
     - Backend returns an error (HTTP 400 or similar)
     - Check the Network tab - find the failed POST request

  8. Inspect the error response:
     - Click on the failed request in the Network tab
     - Go to the Response tab
     - Examine the error structure returned by the server

  Example error response structure:
  {
    "errorType": "VALIDATION_ERROR",
    "errors": [
      { "message": "Conferences cannot be held in Lausanne" }
    ]
  }

  Key observations:
  - Frontend validation isn't enough - backend can have additional rules
  - Backend errors need to be communicated back to the user
  - Currently, the error isn't handled gracefully (no user feedback)
  */

  /* TODO 9: Implement error handling for backend validation failures

  In TODO 8, you saw that the backend can return validation errors that the
  frontend doesn't know about. Now let's handle these errors gracefully!

  When the submit callback returns an error object (instead of null), Signal Forms:
  - Adds the error to the form's error list (accessible via form().errors())
  - Stops the submitting state
  - Allows you to display the error to users (see TODO 11)

  Your task: Wrap the backend call in try/catch and handle errors

  Implementation structure:

  submitForm() {
    submit(this.conferenceForm, async () => {
      try {
        // Your existing success logic from TODO 6
        const conferenceFormValue = this.conferenceForm().value();
        await firstValueFrom(this.#conferenceApi.addConference(conferenceFormValue));
        this.#snackBar.open(`Conference ${this.conferenceForm.name().value()} successfully added`, 'x');
        this.reset();
        this.#router.navigate(['/conference/list']);
        return null; // Success - no errors
      } catch (e) {
        // Error handling logic goes here
        const error = (e as HttpErrorResponse).error;

        // Show user-friendly snackbar
        this.#snackBar.open(
          `Something went wrong while adding the ${this.conferenceForm.name().value()} conference.`,
          'x'
        );

        // Combine all backend error messages into one string
        const message = (error?.errors ?? []).reduce(
          (summary: string, currentError: any) =>
            summary ? `${summary}. ${currentError.message}` : currentError.message,
          ''
        );

        // Only return error if there are messages
        if (!message) {
          return null;
        }

        // Return error object for the form
        return {
          kind: error?.errorType ?? 'BACKEND_ERROR',
          message,
        };
      }
    });
  }
  */

  /* TODO 10: Test backend error handling with the "Lausanne" location

  You've implemented error handling in TODO 9. Now let's verify it works correctly
  by triggering the backend validation error!

  Steps to test:

  1. Open the application in the browser
  2. Navigate to the conference form
  3. Fill out the form with valid data EXCEPT for the location:
     - Conference name: "Test Conference 2026"
     - Start date: Any future date
     - End date: Same or later than start date
     - Online conference: Toggle OFF (to show location field)
     - Location: "Lausanne" (this triggers the backend error!)
     - Description: Optional

  4. Click Submit

  5. Observe the error handling flow:
     - Snackbar appears: "Something went wrong while adding the Test Conference 2026 conference."
     - Form is NOT reset (good - user can fix the issue)
     - User is NOT redirected (good - stays on form to correct the error)

  6. Look at the debug panels on the right side:
     - Check "Form errors" panel
     - You should see the backend error with kind: "VALIDATION_ERROR"
     - Message: "Conferences cannot be held in Lausanne"

  7. Look at the "Form error summary" panel:
     - Shows aggregated error information
     - Useful for understanding the form's overall error state

  8. Notice the error display at the top of the form:
     - The <sfw-errors> component from TODO 11 displays the error
     - Clean, user-friendly presentation
     - Error persists until user fixes the issue and resubmits

  Try fixing it:
  - Change location to "London" (or any city except "Lausanne")
  - Click Submit again
  - Observe success flow: error clears, form submits successfully!
  */

  submitForm() {
    submit(this.conferenceForm, async () => {
      try {
        const conferenceFormValue = this.conferenceForm().value();

        await firstValueFrom(this.#conferenceApi.addConference(conferenceFormValue));

        this.#snackBar.open(
          `Conference ${this.conferenceForm.name().value()} successfully added`,
          'x'
        );

        this.reset();
        this.#router.navigate(['/conference/list']);
        return null;
      } catch (e) {
        const error = (e as HttpErrorResponse).error;

        this.#snackBar.open(
          `Something went wrong while adding the ${this.conferenceForm.name().value()} conference.`,
          'x'
        );

        const message = (error?.errors ?? []).reduce(
          (summary: string, currentError: any) =>
            summary ? `${summary}. ${currentError.message}` : currentError.message,
          ''
        );

        if (!message) {
          return null;
        }

        return {
          kind: error?.errorType ?? 'BACKEND_ERROR',
          message,
        };
      }
    });
  }
}
