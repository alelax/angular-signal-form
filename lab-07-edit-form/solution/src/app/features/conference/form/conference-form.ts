import { JsonPipe } from '@angular/common';
import { HttpErrorResponse, httpResource } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, input, linkedSignal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormField, form, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import {
  MatError,
  MatFormField,
  MatHint,
  MatInput,
  MatLabel,
  MatSuffix,
} from '@angular/material/input';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';

import { ScheduleForm } from '../../../pattern/schedule-form/schedule-form';
import { CodeBlockComponent } from '../../../ui/code-block/code-block';
import { ErrorSummaryComponent } from '../../../ui/errors/errors';
import { FormState } from '../../../ui/form-state/form-state';
import { environment } from '../../../../environments/environment';
import { UpdateConferenceDomain } from '../conference.model';
import { ConferenceApi } from '../conference-api';

import { conferenceFormInitialState, ConferenceFormModel } from './conference-form.model';
import { createConferenceSchema } from './conference-form.schema';
import {Router} from '@angular/router';

@Component({
  selector: 'sfw-form',
  template: `
    <div class="grid">
      <mat-card appearance="outlined">
        <mat-card-header>
          <mat-card-title>Create Conference</mat-card-title>
        </mat-card-header>

        <mat-card-content>
          <sfw-errors [errors]="conferenceForm().errors()" />

          <form>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Conference name </mat-label>
              <input matInput [formField]="conferenceForm.name" />

              @if (conferenceForm.name().pending()) {
              <mat-hint>Checking if name is still available...</mat-hint>
              } @for (error of conferenceForm.name().errors(); track $index) {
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
                <input matInput [matDatepicker]="endPicker" [formField]="conferenceForm.date.end" />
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
              >Online conference</mat-slide-toggle
            >

            @if (conferenceForm.online().value()) {
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>URL</mat-label>
              <input matInput [formField]="conferenceForm.url" />
              @for (error of conferenceForm.url().errors(); track $index) {
              <mat-error>{{ error.message }}</mat-error>
              }
            </mat-form-field>
            } @else {
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Location</mat-label>
              <input matInput [formField]="conferenceForm.location" />
              @for (error of conferenceForm.location().errors(); track $index) {
              <mat-error>{{ error.message }}</mat-error>
              }
            </mat-form-field>
            }

            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Description</mat-label>
              <textarea matInput rows="3" [formField]="conferenceForm.description"></textarea>
            </mat-form-field>

            @for (scheduleItem of conferenceForm.schedule; track $index) {
            <sfw-schedule-form
              [schedule]="scheduleItem"
              [removable]="$index !== 0"
              (addSchedule)="addSchedule()"
              (removeSchedule)="removeSchedule($index)"
            />
            }

            <div class="actions">
              <button mat-button type="button" (click)="reset()">Reset</button>

              <!-- TODO 7: Display context-appropriate button text based on create vs edit mode

              You've set up create/edit modes in TODO 4-6. Now update the UI to reflect the mode!

              The user experience:
              - Create mode: User is adding a new conference → Button should say "Create"
              - Edit mode: User is modifying existing conference → Button should say "Update"
              - Clear button text helps users understand what action they're taking

              Your task:
              Make the submit button text dynamic based on whether conferenceId exists.

              Implementation:
              <button matButton="filled" type="button" (click)="updateOrCreateConference()">
                {{ conferenceId() ? 'Update' : 'Create' }}
              </button>

              Breaking this down:
              - (click)="updateOrCreateConference()": Updated method name
                - Previously: submitForm()
                - Now: updateOrCreateConference() (more descriptive)
                - You'll implement the create/update logic in TODO 8
              - {{ conferenceId() ? 'Update' : 'Create' }}: Conditional text
                - conferenceId(): Call the signal to get current value
                - If truthy (has ID): Display "Update"
                - If falsy (no ID): Display "Create"
                - Ternary operator for concise conditional rendering

              Why this improves UX:
              - Clarity: Users immediately understand the action
              - Context: Button matches the form's purpose
              - Confidence: Reduces user uncertainty
              - Professional: Modern web app standards

              Alternative button texts you could use:
              - "Create" / "Update" (chosen - clear and concise)
              - "Add Conference" / "Save Changes" (more verbose)
              - "Submit" / "Update" (inconsistent style)
              - "Create Conference" / "Update Conference" (redundant context)

              The pattern:
              Many form actions need mode-specific text:
              - Submit buttons: "Create" / "Update"
              - Page titles: "New Conference" / "Edit Conference"
              - Success messages: "Created" / "Updated"
              - This lab demonstrates the pattern throughout

              NEXT: Continue with TODO 8 to implement the create/update submission logic
              -->
              <button matButton="filled" type="button" (click)="updateOrCreateConference()">
                {{ conferenceId() ? 'Update' : 'Create' }}
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
      <div class="code-blocks-container">
        <sfw-form-state [form]="conferenceForm" />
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
    ScheduleForm,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceForm {
  #conferenceApi = inject(ConferenceApi);
  #snackBar = inject(MatSnackBar);
  #router = inject(Router);

  /* TODO 4: Add a component input to receive the conferenceId route parameter

  You enabled withComponentInputBinding in TODO 3. Now add an input to receive the route parameter!

  The pattern:
  With withComponentInputBinding enabled, route parameters automatically map to component inputs.
  - Route parameter name: :conferenceId (from TODO 1)
  - Component input name: conferenceId (must match!)
  - Router automatically populates the input value

  Your task:
  Create a component input named conferenceId to receive the route parameter.

  Implementation:
  conferenceId = input<string | undefined>();

  Breaking this down:
  - conferenceId: Input name matching the route parameter
  - input(): Angular's function for creating component inputs
  - <string | undefined>: TypeScript type
    - string: When editing (e.g., "42")
    - undefined: When creating (no route parameter)

  Why string | undefined?
  The component serves two purposes:
  1. Create mode: /conference/form → conferenceId is undefined
  2. Edit mode: /conference/form/42 → conferenceId is "42"

  The input must handle both scenarios!

  How this works:
  1. User navigates to /conference/form/42
  2. Router extracts conferenceId = "42" from URL
  3. withComponentInputBinding sees conferenceId input on component
  4. Router sets conferenceId() to "42"
  5. Component logic uses conferenceId() to determine mode

  Why not required input?
  - input.required() would force a value always
  - But create mode has no conferenceId
  - Optional input handles both create and edit modes
  - Code checks: if (conferenceId()) → edit mode

  Usage in the component:
  - this.conferenceId(): Get current value
  - Returns undefined in create mode
  - Returns string (conference ID) in edit mode
  - Used in TODO 5 to fetch conference data

  The automatic binding:
  - No ActivatedRoute injection needed
  - No subscription management
  - No cleanup required
  - Clean, declarative, reactive
  - Signal-based for automatic updates

  NEXT: Continue with TODO 5 to fetch conference data based on the ID
  */
  conferenceId = input<string | undefined>();

  /* TODO 5: Fetch conference data from the API when editing

  You have the conferenceId from TODO 4. Now fetch the conference data from the backend!

  The challenge:
  - In create mode (no ID): Don't make an API call
  - In edit mode (has ID): Fetch the conference data
  - The same component handles both modes

  Angular's httpResource:
  httpResource is a reactive HTTP utility that:
  - Automatically makes HTTP requests
  - Returns a resource with loading/error/value states
  - Reruns when dependencies change
  - Cancels previous requests if a new one starts
  - Integrates seamlessly with signals

  Your task:
  Create a resource that conditionally fetches conference data based on conferenceId.

  Implementation:
  #conferenceResource = httpResource<UpdateConferenceDomain>(() =>
    this.conferenceId()
      ? `${environment.CONFERENCES_BACKEND_URL}/${this.conferenceId()}`
      : undefined
  );

  Breaking this down:
  - #conferenceResource: Private field holding the resource
  - httpResource<UpdateConferenceDomain>(): Create HTTP resource
    - UpdateConferenceDomain: TypeScript type for conference data
    - Generic type ensures type safety
  - Factory function: () => ...
    - Runs automatically to determine the URL
    - Reruns when dependencies change (conferenceId)
  - this.conferenceId() ? ... : undefined: Conditional URL
    - If conferenceId exists: Return URL string
    - If conferenceId is undefined: Return undefined
  - `${environment.CONFERENCES_BACKEND_URL}/${this.conferenceId()}`: URL construction
    - environment.CONFERENCES_BACKEND_URL: Base API URL from config
    - this.conferenceId(): The conference ID from route
    - Example: "http://localhost:3000/conferences/42"

  The undefined trick:
  - Returning undefined from the factory prevents the HTTP request!
  - Create mode: conferenceId() is undefined → factory returns undefined → no request
  - Edit mode: conferenceId() is "42" → factory returns URL → request fires
  - This is a powerful but lesser-known httpResource feature

  Resource states:
  - #conferenceResource.isLoading(): True while fetching
  - #conferenceResource.value(): The fetched conference data (or undefined)
  - #conferenceResource.error(): Any error that occurred

  Reactivity:
  - When conferenceId changes, the factory reruns
  - If URL changes, a new request fires
  - Previous requests are cancelled automatically
  - Component always has the latest data

  What happens in each mode:
  1. Create mode (/conference/form):
     - conferenceId() returns undefined
     - Factory returns undefined
     - No HTTP request made
     - value() is undefined

  2. Edit mode (/conference/form/42):
     - conferenceId() returns "42"
     - Factory returns URL
     - HTTP GET request fires
     - value() contains conference data after load

  NEXT: Continue with TODO 6 to use this data to initialize the form
  */
  #conferenceResource = httpResource<UpdateConferenceDomain>(() =>
    this.conferenceId()
      ? `${environment.CONFERENCES_BACKEND_URL}/${this.conferenceId()}`
      : undefined
  );

  /* TODO 6: Initialize the form model with fetched data or empty state using linkedSignal

  You have the conference resource from TODO 5. Now use it to initialize the form!

  The challenge:
  - Create mode: Form should start empty (conferenceFormInitialState)
  - Edit mode: Form should pre-fill with fetched data
  - The form needs a signal that provides the right initial data

  The old approach (from previous labs):
  #conferenceFormModel = signal<ConferenceFormModel>(conferenceFormInitialState);

  This doesn't work for edit mode because:
  - It's initialized once with empty state
  - Doesn't react to fetched conference data
  - Can't distinguish between create and edit mode

  Angular's linkedSignal:
  linkedSignal creates a signal that derives its value from other signals:
  - Watches source signals for changes
  - Recomputes when sources change
  - Can use complex logic to compute the value
  - Perfect for conditional initialization

  Your task:
  Create a linkedSignal that returns fetched data (edit) or empty state (create).

  Implementation:
  #conferenceFormModel = linkedSignal<ConferenceFormModel>(
    () => this.#conferenceResource.value() ?? conferenceFormInitialState
  );

  Breaking this down:
  - #conferenceFormModel: Signal holding form initial data
  - linkedSignal<ConferenceFormModel>(): Create a linked signal
    - ConferenceFormModel: Type of the form data
    - Ensures type safety
  - Factory function: () => ...
    - Computes the signal value
    - Reruns when dependencies change
  - this.#conferenceResource.value(): Fetched conference data
    - undefined in create mode (no request made)
    - UpdateConferenceDomain object in edit mode (after load)
  - ?? conferenceFormInitialState: Nullish coalescing operator
    - If resource.value() is undefined or null → use empty state
    - Otherwise → use fetched data

  How it works in each mode:
  1. Create mode:
     - #conferenceResource.value() is undefined (no API call)
     - Expression evaluates to: undefined ?? conferenceFormInitialState
     - Returns: conferenceFormInitialState (empty form)
     - Form displays with empty fields

  2. Edit mode:
     - #conferenceResource.value() is undefined initially
     - Form starts empty briefly
     - HTTP request completes
     - #conferenceResource.value() becomes loaded conference data
     - linkedSignal recomputes automatically
     - Returns: fetched conference data
     - Form updates with pre-filled fields!

  The reactive flow:
  1. Component initializes
  2. linkedSignal computes initial value
  3. In edit mode, HTTP request fires
  4. When data arrives, resource.value() updates
  5. linkedSignal automatically recomputes
  6. Form model updates
  7. Form fields update to show loaded data

  Why linkedSignal instead of computed?
  - linkedSignal is designed for derived state
  - Handles initialization better
  - Clearer intent for form initialization
  - Better performance characteristics

  Form initialization:
  The form is created with: form(this.#conferenceFormModel, schema)
  - Reads the signal value
  - Updates automatically when signal changes
  - Edit mode: Updates from empty → pre-filled when data loads
  - Create mode: Stays empty

  NEXT: Continue with TODO 7 to update the submit button text based on mode
  */
  #conferenceFormModel = linkedSignal<ConferenceFormModel>(
    () => this.#conferenceResource.value() ?? conferenceFormInitialState
  );

  conferenceForm = form(this.#conferenceFormModel, createConferenceSchema(this.conferenceId));

  addSchedule() {
    this.conferenceForm.schedule().value.update((v) => [
      ...v,
      {
        title: '',
        startTime: '',
        endTime: '',
        description: '',
      },
    ]);
  }

  removeSchedule(index: number) {
    this.conferenceForm.schedule().value.update((v) => v.filter((_, i) => i !== index));
  }

  reset() {
    this.conferenceForm().reset(conferenceFormInitialState);
  }

  updateOrCreateConference() {
    submit(this.conferenceForm, async () => {
      try {
        const conferenceFormValue = this.conferenceForm().value();

        /* TODO 8: Implement conditional create or update logic based on conferenceId

        You've set up the dual-mode form in TODO 4-7. Now implement the submission logic!

        The challenge:
        The same form and submit handler need to perform different operations:
        - Create mode: POST new conference to /conferences
        - Edit mode: PUT updated conference to /conferences/:id

        Your task:
        Add conditional logic to call the appropriate API method based on conferenceId.

        Implementation:
        let message = '';
        const id = this.conferenceId();

        if (id) {
          await firstValueFrom(this.#conferenceApi.updateConference(id, conferenceFormValue));
          message = `Conference ${this.conferenceForm.name().value()} successfully updated`;
        } else {
          await firstValueFrom(this.#conferenceApi.addConference(conferenceFormValue));
          message = `Conference ${this.conferenceForm.name().value()} successfully added`;
        }

        this.#snackBar.open(message, 'x');
        this.reset();
        return null;

        Breaking this down:
        - let message = '': Variable to store success message
        - const id = this.conferenceId(): Get current conference ID
        - if (id) { ... } else { ... }: Conditional logic based on mode

        Edit mode (id exists):
        - await firstValueFrom(this.#conferenceApi.updateConference(id, conferenceFormValue))
          - updateConference(): API method for updating
          - id: The conference ID to update
          - conferenceFormValue: The updated form data
          - firstValueFrom(): Converts Observable to Promise
          - await: Waits for completion
        - message: "Conference X successfully updated"

        Create mode (id is undefined):
        - await firstValueFrom(this.#conferenceApi.addConference(conferenceFormValue))
          - addConference(): API method for creating
          - conferenceFormValue: The new form data
          - No ID needed for creation
        - message: "Conference X successfully added"

        After success:
        - this.#snackBar.open(message, 'x'): Show success notification
        - this.reset(): Clear form back to initial state
        - return null: Signal Forms expects null for success (no errors)

        Why store the ID in a variable?
        - this.conferenceId() might change during async operation
        - Capture it once for consistent logic
        - Prevents race conditions

        API methods used:
        - updateConference(id, data): PUT /conferences/:id
        - addConference(data): POST /conferences

        User experience flow:
        1. User fills form and clicks submit button
        2. Validation runs (only proceeds if valid)
        3. Conditional API call based on mode
        4. Success message displays
        5. Form resets to empty state
        6. User can create/edit another conference

        NEXT: Continue with TODO 9 to test and discover a validation issue with edit mode
        */

        /* TODO 9: Test edit mode and discover the duplicate name validation problem

        You implemented create/update logic in TODO 8. Now let's test it and identify an issue!

        The scenario:
        When editing an existing conference, users should be able to keep the same name.
        But the async validator checks if the name is already taken - including the current conference!
        This causes a false positive: "Name already taken" even though it's the same conference.

        Your task:
        Test the edit functionality and observe the validation problem.

        Steps to reproduce the issue:
        1. Run the application:
           npm run start

        2. Navigate to the conference list page

        3. Click the edit button on "Web Performance Day" conference
           - URL changes to /conference/form/:id
           - Form loads with existing data

        4. Make a small change (don't touch the name):
           - In the first schedule entry
           - Change end time to "11:00"
           - Leave all other fields unchanged

        5. Click "Update" button

        6. Observe the validation error:
           - Error appears on the name field
           - Message: "The conference name 'Web Performance Day' is already taken..."
           - But we didn't change the name!
           - The validator is checking against the database
           - It finds "Web Performance Day" (the same conference)
           - Returns "name already taken" error

        Why this happens:
        The uniqueName validator:
        - Sends HTTP request: GET /name-availability?name=Web+Performance+Day
        - Backend checks: "Is this name used by any conference?"
        - Backend finds: Yes, "Web Performance Day" exists
        - Returns: { valid: false }
        - Validator marks field as invalid

        But it should check:
        "Is this name used by any OTHER conference?"
        - Exclude the current conference being edited
        - Only flag as duplicate if used by a DIFFERENT conference

        The problem:
        The validator doesn't know about the conference being edited.
        It treats edit mode the same as create mode.
        Create mode: Any existing name is invalid
        Edit mode: Current name is valid, other existing names are invalid

        The solution (TODO 10-14):
        Pass the conferenceId to the validator:
        - Validator includes ID in the API request
        - Backend checks: "Is name used by conferences OTHER than this ID?"
        - Editing same conference: valid
        - Duplicate in different conference: invalid

        This is a common pattern:
        - Unique constraints during creation
        - Unique-except-self constraints during editing
        - Requires passing context (ID) to validators

        NEXT: Switch to conference-form.schema.ts and continue with TODO 10 to fix this by passing conferenceId to the validator
        */
        let message = '';
        const id = this.conferenceId();

        if (id) {
          await firstValueFrom(this.#conferenceApi.updateConference(id, conferenceFormValue));
          message = `Conference ${this.conferenceForm.name().value()} successfully updated`;
        } else {
          await firstValueFrom(this.#conferenceApi.addConference(conferenceFormValue));
          message = `Conference ${this.conferenceForm.name().value()} successfully added`;
        }

        this.#snackBar.open(message, 'x');
        this.#router.navigate(['/conference/list']);
        this.reset();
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
