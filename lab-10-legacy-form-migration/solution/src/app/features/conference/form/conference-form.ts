import { JsonPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, submit } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatError, MatFormField, MatInput, MatLabel, MatSuffix } from '@angular/material/input';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatSnackBar } from '@angular/material/snack-bar';

import { ScheduleForm } from '../../../pattern/schedule-form/schedule-form';
import { CodeBlockComponent } from '../../../ui/code-block/code-block';
import { FormState } from '../../../ui/form-state/form-state';
import { ConferenceApi } from '../conference-api';

import { conferenceFormInitialState, ConferenceFormModel } from './conference-form.model';
import { conferenceNameLengthValidator } from './conference-form.validators';
import { conferenceSchema } from './conference-form.schema';
import { compatForm, CompatValidationError } from '@angular/forms/signals/compat';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'sfw-form',
  template: `
    <div class="grid">
      <mat-card appearance="outlined">
        <mat-card-header>
          <mat-card-title>Create Conference</mat-card-title>
        </mat-card-header>

        <mat-card-content>
          <form>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Conference name</mat-label>

              <!-- TODO 4: Bind the legacy FormControl to the input field

              You integrated the legacy controls in TODO 3. Now let's bind them in the template!

              The great news: binding legacy controls works EXACTLY the same as binding
              regular Signal Forms fields - use the [formField] directive.

              Behind the scenes, compatForm wraps your legacy FormControl so it behaves
              like a Signal Forms field. The template doesn't need to know the difference!

              Your task:
              Bind the input to the conference name field using [formField].

              Implementation:
              <input matInput [formField]="conferenceForm.name"/>

              Key insight:
              This is the power of gradual migration - your template code stays the same
              whether the underlying field is a Signal Forms field or a legacy FormControl.

              NEXT: Continue with TODO 5 to handle validation errors from legacy validators.
              -->
              <input matInput [formField]="conferenceForm.name"/>

              <!-- TODO 5: Display validation errors from the legacy FormControl

              You bound the legacy control in TODO 4. Now let's display its validation errors!

              The errors() method works the same way, but there's an important difference:
              Legacy validators return CompatValidationError objects instead of regular ValidationError.

              CompatValidationError structure:
              - kind: The error type (e.g., 'required', 'minlength', or your custom validator name)
              - context: Contains the ORIGINAL error object from the legacy validator
              - context.message: The error message (if your validator provides one)

              Your task:
              Loop through the errors and display them using error.context.message or error.kind.

              Implementation:
              @for (error of conferenceForm.name().errors(); track $index) {
                <mat-error>{{ error.context.message || error.kind }}</mat-error>
              }

              Test it:
              1. Run the application
              2. Type fewer than 8 characters in the conference name
              3. You should see the custom validator's error message

              Problem you'll notice:
              The built-in 'required' validator doesn't have a message - it just shows "required".
              Let's fix that in TODO 6!

              NEXT: Continue with TODO 6 to handle the required error specially.
              -->
              @for (error of conferenceForm.name().errors(); track $index) {
                <mat-error>
                  @if (error.kind === 'required') {
                    Conference name is required
                  } @else {
                    {{ error.context.message || error.kind }}
                  }
                </mat-error>
              }

              <!-- TODO 6: Provide a user-friendly message for the required error

              In TODO 5, you noticed that the 'required' validator just shows "required" as the error.
              That's because Angular's built-in Validators.required doesn't include a message property.

              This is a limitation of legacy Reactive Forms validators. Signal Forms validators
              can include custom messages, but legacy validators often don't.

              The solution:
              Check the error.kind and provide custom messages for known error types.

              Your task:
              Add a condition to display a friendly message for 'required' errors.

              Implementation:
              @if (error.kind === 'required') {
                Conference name is required
              } @else {
                {{ error.context.message || error.kind }}
              }

              Key insight:
              When migrating, you may need to add these kind-based conditions for built-in
              validators that don't have messages. Over time, you can migrate these validators
              to Signal Forms validators with proper messages built-in.

              NEXT: Continue with TODO 7 to work with the legacy FormGroup for dates.
              -->
            </mat-form-field>

            <div class="date-row">
              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>Start date</mat-label>

                <!-- TODO 7: Access the nested start date FormControl from the legacy FormGroup

                Now let's work with the legacy FormGroup for dates (from TODO 2).

                When you integrate a FormGroup into Signal Forms, you can access the underlying
                controls through the .control() method. This gives you the original FormGroup,
                and from there you can access its child controls.

                Access path:
                conferenceForm.date() → Gets the Signal Forms field wrapper
                .control() → Gets the underlying legacy FormGroup
                .controls.start → Gets the 'start' FormControl from the FormGroup

                Your task:
                Create a template variable to make the start date control easier to use.

                Implementation:
                @let startDate = conferenceForm.date().control().controls.start;

                Note: The @let syntax creates a local template variable. This makes the
                template cleaner since we don't have to repeat the long access path.

                NEXT: Continue with TODO 8 to bind this control to the input.
                -->
                @let startDate = conferenceForm.date().control().controls.start;

                <!-- TODO 8: Bind the legacy start date FormControl to the input

                You have access to the startDate FormControl from TODO 7. Now bind it!

                Important difference:
                For nested FormGroup controls, we use the standard [formControl] directive
                instead of [formField]. This is because we're binding directly to the
                legacy FormControl, not through the Signal Forms wrapper.

                Your task:
                Bind the input to the startDate FormControl.

                Implementation:
                <input matInput [matDatepicker]="startPicker" [formControl]="startDate"/>

                Why [formControl] instead of [formField]?
                - [formField] works with Signal Forms field wrappers
                - [formControl] is the standard Reactive Forms directive
                - For nested legacy controls, [formControl] gives direct access

                NEXT: Continue with TODO 9 to display validation errors.
                -->
                <input matInput [matDatepicker]="startPicker" [formControl]="startDate"/>
                <mat-datepicker-toggle matIconSuffix [for]="startPicker"></mat-datepicker-toggle>
                <mat-datepicker #startPicker></mat-datepicker>

                <!-- TODO 9: Display validation errors for the start date

                Since we're using the legacy FormControl directly, we access errors the
                traditional Reactive Forms way - through the .errors property.

                Your task:
                Check if the required error exists and display a user-friendly message.

                Implementation:
                @if(startDate.errors?.required){
                  <mat-error>Please enter a start date</mat-error>
                }

                Note: We use startDate.errors?.required (optional chaining) because
                errors might be null when the control is valid.

                NEXT: Continue with TODO 10 to set up the end date control.
                -->
                @if(startDate.errors?.required){
                  <mat-error>Please enter a start date</mat-error>
                }
              </mat-form-field>

              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <!-- TODO 10: Access the nested end date FormControl

                Apply the same pattern from TODO 7 to access the end date control.

                Your task:
                Create a template variable for the end date FormControl.

                Implementation:
                @let endDate = conferenceForm.date().control().controls.end;

                NEXT: Continue with TODO 11 to bind the end date control.
                -->
                @let endDate = conferenceForm.date().control().controls.end;

                <!-- TODO 11: Bind the end date FormControl to the input

                Apply the same pattern from TODO 8 to bind the end date control.

                Your task:
                Bind the input to the endDate FormControl using [formControl].

                Implementation:
                <input matInput [matDatepicker]="endPicker" [formControl]="endDate"/>

                NEXT: Continue with TODO 12 to display validation errors.
                -->
                <mat-label>End date</mat-label>
                <input matInput [matDatepicker]="endPicker" [formControl]="endDate"/>
                <mat-datepicker-toggle matIconSuffix [for]="endPicker"></mat-datepicker-toggle>
                <mat-datepicker #endPicker></mat-datepicker>

                <!-- TODO 12: Display validation errors for the end date

                Apply the same pattern from TODO 9 to display end date errors.

                Your task:
                Check for the required error and display a user-friendly message.

                Implementation:
                @if(endDate.errors?.required){
                  <mat-error>Please enter an end date</mat-error>
                }

                NEXT: Continue with TODO 13 to learn how to access the combined form value.
                -->
                @if(endDate.errors?.required){
                  <mat-error>Please enter a end date</mat-error>
                }
              </mat-form-field>
            </div>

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

            @for (scheduleItem of conferenceForm.schedule; track $index) {
              <sfw-schedule-form
                [schedule]="scheduleItem"
                (addSchedule)="addSchedule()"
                (removeSchedule)="removeSchedule($index)"
              />
            }
            <div class="actions">
              <button mat-button type="button" (click)="reset()">Reset</button>
              <button matButton="filled" type="button" (click)="submitForm()">Submit</button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
      <div class="code-blocks-container">
        <sfw-form-state [form]="conferenceForm"/>
        <sfw-code-block title="Form value" code="formValue()" [json]="formValue() | json"/>
        <sfw-code-block
          title="Form errors"
          code="conferenceForm().errors()"
          [json]="conferenceForm().errors() | json"
        />
        <sfw-code-block
          title="Form error summary"
          code="formErrors()"
          [json]="formErrors() | json"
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
    ScheduleForm,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceForm {
  #conferenceApi = inject(ConferenceApi);
  #snackBar = inject(MatSnackBar);

  constructor() {
    console.log(this.conferenceForm.date().control().controls.start.errors);
  }

  /* TODO 1: Inspect this legacy FormControl with custom validators

  Welcome to Lab 11 - Legacy Form Migration!

  In real-world applications, you often have existing Angular Reactive Forms with complex
  validators that took time to build and test. Rewriting everything for Signal Forms isn't
  always practical. This lab teaches you how to integrate legacy forms gradually.

  This lab teaches you how to:
  - Integrate legacy FormControl and FormGroup instances into Signal Forms
  - Use the compatForm function to wrap mixed forms
  - Handle CompatValidationError objects from legacy validators
  - Build computed signals to extract values from legacy controls

  The scenario:
  Below is a standard Angular Reactive Forms FormControl with:
  - Validators.required (built-in Angular validator)
  - conferenceNameLengthValidator (custom validator checking min 8 characters)

  In practice, this could be a much more complex validator with business logic,
  async validation, or dependencies that you don't want to rewrite right now.

  Your task:
  Examine the FormControl below and understand its structure. Notice how it uses
  the standard Reactive Forms API that you're already familiar with.

  NEXT: Continue with TODO 2 to see a legacy FormGroup.
  */
  conferenceNameControl = new FormControl('', {
    validators: [Validators.required, conferenceNameLengthValidator()],
    nonNullable: true,
  });

  /* TODO 2: Inspect this legacy FormGroup with nested controls

  You saw a single FormControl in TODO 1. But what about nested structures?
  Legacy codebases often have FormGroups containing multiple related controls.

  Below is a FormGroup for date selection with:
  - start: FormControl for the conference start date (required)
  - end: FormControl for the conference end date (required)

  This pattern is common when you have related fields that are validated together
  or need to maintain their grouping from an existing form structure.

  Your task:
  Examine the FormGroup structure. Notice it's a standard Reactive Forms FormGroup
  with child FormControls - exactly what you'd find in existing Angular apps.

  Key insight:
  Signal Forms can integrate BOTH individual FormControls AND entire FormGroups,
  giving you flexibility in how you migrate your existing forms.

  NEXT: Continue with TODO 3 to integrate these legacy controls into Signal Forms.
  */
  dateForm = new FormGroup({
    start: new FormControl('', [Validators.required]),
    end: new FormControl('', [Validators.required]),
  });

  /* TODO 3: Integrate the legacy controls into the Signal Forms model

  Now for the magic! We'll combine legacy Reactive Forms controls with Signal Forms.

  The conferenceFormInitialState contains all our form fields with their initial values.
  To integrate legacy controls, we simply OVERRIDE specific properties with our
  FormControl/FormGroup instances instead of plain values.

  How it works:
  - Spread the initial state to get all the standard Signal Forms fields
  - Override 'name' with our legacy conferenceNameControl (TODO 1)
  - Override 'date' with our legacy dateForm FormGroup (TODO 2)
  - Other fields (online, url, location, etc.) remain as standard Signal Forms fields

  Your task:
  Create a form model signal that spreads conferenceFormInitialState and overrides
  the name and date properties with the legacy controls.

  Implementation:
  #conferenceFormModel = signal<ConferenceFormModel>({
    ...conferenceFormInitialState,
    name: this.conferenceNameControl,
    date: this.dateForm,
  });

  Key insight:
  This creates a HYBRID form - some fields are Signal Forms, others are legacy.
  The compatForm function (used later) knows how to handle both!

  NEXT: Continue with TODO 4 in the template to bind the legacy control to an input.
  */
  #conferenceFormModel = signal<ConferenceFormModel>({
    ...conferenceFormInitialState,
    name: this.conferenceNameControl,
    date: this.dateForm,
  });

  /* TODO 13: Access the complete form value from hybrid forms

  You've bound all the controls in the template. But there's one more challenge:
  accessing the COMBINED form value for submission.

  The problem:
  When you call conferenceForm().value() on a hybrid form, the legacy control fields
  return the FormControl/FormGroup objects, not their values. This is because
  Signal Forms wraps them but doesn't automatically extract their values.

  The solution:
  Create a computed signal that combines values from both Signal Forms fields
  AND legacy controls, extracting values where needed.

  Your task:
  Create a computed signal that builds the complete form value.

  Implementation:
  formValue = computed(() => ({
    ...this.conferenceForm().value(),  // Get all Signal Forms field values
    name: this.conferenceForm.name().value(),  // Extract legacy control value
    date: this.conferenceForm.date().value(),  // Extract legacy group value
  }));

  Key insight:
  This pattern lets you maintain a clean form value interface while supporting
  the gradual migration of legacy controls.

  NEXT: Continue with TODO 14 to handle error aggregation.
  */
  formValue = computed(() => ({
    ...this.conferenceForm().value(),
    name: this.conferenceForm.name().value(),
    date: this.conferenceForm.date().value(),
  }));

  /* TODO 14: Aggregate errors from hybrid forms for display

  Similar to form values, you may want to aggregate all errors for display or logging.
  Legacy controls return CompatValidationError objects that need special handling.

  The challenge:
  - Signal Forms fields return errors with .message property
  - Legacy controls return CompatValidationError with .context.message

  The solution:
  Create a computed signal that combines error summaries, mapping legacy errors
  to extract their messages.

  Your task:
  Create a computed signal that aggregates all form errors.

  Implementation:
  formErrors = computed(() => ({
    ...this.conferenceForm().errorSummary(),
    name: (this.conferenceForm.name().errors() as CompatValidationError<any>[]).map(
      (e) => e.context.message
    ),
  }));

  Note: We cast to CompatValidationError[] and map to extract context.message
  to normalize the error format for display.

  NEXT: Continue with TODO 15 to test the complete implementation!
  */
  formErrors = computed(() => ({
    ...this.conferenceForm().errorSummary(),
    name: (this.conferenceForm.name().errors() as CompatValidationError<any>[]).map(
      (e) => e.context.message
    ),
  }));

  /* TODO 15: Test the complete legacy form integration

  You've implemented everything needed for legacy form migration! Let's test it.

  Test the complete flow:
  1. Run the application: npm start
  2. Try the conference name field:
     - Leave it empty and tab away → See "Conference name is required"
     - Type fewer than 8 characters → See the custom validator error
     - Type 8+ characters → Errors clear
  3. Try the date fields:
     - Leave dates empty → See "Please enter a start/end date"
     - Select dates → Errors clear
  4. Fill out the form completely and submit
  5. Check the right panel to see form values and errors updating in real-time

  CONGRATULATIONS! You've successfully integrated legacy Angular Reactive Forms into Signal Forms!

  Key takeaways:
  - Use compatForm() to wrap hybrid form models
  - Spread initialState and override with legacy FormControl/FormGroup instances
  - Use [formField] for wrapped fields, [formControl] for direct legacy access
  - Handle CompatValidationError for legacy validator errors
  - Create computed signals to extract values and aggregate errors
  - Migration can be gradual - mix legacy and Signal Forms as needed
  */

  conferenceForm = compatForm(this.#conferenceFormModel, conferenceSchema);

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

  submitForm() {
    submit(this.conferenceForm, async () => {
      try {
        await firstValueFrom(this.#conferenceApi.addConference(this.formValue()));

        this.#snackBar.open(
          `Conference ${this.conferenceForm.name().value()} successfully added`,
          'x'
        );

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
