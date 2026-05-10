import {JsonPipe} from '@angular/common';
import {HttpErrorResponse} from '@angular/common/http';
import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {ReactiveFormsModule} from '@angular/forms';
import {form, FormField, submit} from '@angular/forms/signals';
import {MatButton} from '@angular/material/button';
import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {MatNativeDateModule} from '@angular/material/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatError, MatFormField, MatHint, MatInput, MatLabel, MatSuffix,} from '@angular/material/input';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import {MatSnackBar} from '@angular/material/snack-bar';
import {Router} from '@angular/router';
import {firstValueFrom} from 'rxjs';

import {CodeBlockComponent} from '../../../ui/code-block/code-block';
import {ErrorSummaryComponent} from '../../../ui/errors/errors';
import {FormState} from '../../../ui/form-state/form-state';
import {ConferenceApi} from '../conference-api';

import {conferenceFormInitialState, ConferenceFormModel} from './conference-form.model';
import {conferenceSchema, formUpdateCount} from './conference-form.schema';
import {CONFERENCE_NAME_MUST_BE_UNIQUE, EXISTING_CONFERENCES_COUNT} from './conference-form.metadata';
import {FieldHints} from '../../../ui/field-hints/field-hints';

@Component({
  selector: 'sfw-form',
  template: `
    <div class="grid">
      <mat-card appearance="outlined">
        <mat-card-header>
          <mat-card-title>Create Conference</mat-card-title>
        </mat-card-header>

        <mat-card-content>
          <sfw-errors [errors]="conferenceForm().errors()"/>

          <form>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <!-- TODO 23: Apply field hints component to display validator metadata inline

              Your task:
              Add the field hints component to the Conference Name label to display
              validation requirements inline.
              -->
              <mat-label>Conference name (
                <sfw-field-hints [field]="conferenceForm.name"/>
                )
              </mat-label>

              <!-- TODO 24: Run the application and inspect the conference name label

              You added the field hints component in TODO 23. Now let's see it in action!

              This TODO is about observation and celebration - no code changes needed.

              Steps to test:
              1. Ensure the application is running:
                 npm run start
              2. Navigate to the conference form in the browser
              3. Look at the Conference Name field label (at the top of the input)

              What you should see:
              - Label text: "Conference name (3-30, uppercase)"
              - The hints appear inline, right in the label
              - This is different from the mat-hint below the input

              Breaking down what you see:
              - "Conference name": The base label text
              - "(3-30, uppercase)": The dynamic hints from the sfw-field-hints component
                - "3-30": Derived from minLength(3) and maxLength(30) validators
                - "uppercase": Derived from the mustStartWithUpperCase custom validator

              Where this metadata comes from:
              1. minLength validator (conference-form.schema.ts):
                 - Automatically attaches minLength metadata: 3
              2. maxLength validator (conference-form.schema.ts):
                 - Automatically attaches maxLength metadata: 30
              3. mustStartWithUpperCase validator (core/validators.ts):
                 - Attaches custom metadata (you'll implement this in TODO 19-22)
                 - Metadata key: MUST_START_WITH_UPPERCASE

              CONGRATULATIONS! You have successfully completed the metadata lab!

              What you learned in Lab 06:
              ✅ Created metadata keys with createMetadataKey()
              ✅ Attached metadata using the metadata() helper
              ✅ Retrieved and displayed metadata in templates
              ✅ Used reduce functions to aggregate metadata
              ✅ Implemented managed metadata with createManagedMetadataKey()
              ✅ Fetched dynamic metadata from backend APIs
              ✅ Built reusable components that consume metadata
              ✅ Displayed metadata inline, below inputs, and in custom locations

              Metadata enables you to:
              - Provide proactive guidance to users
              - Display dynamic, data-driven information
              - Build reusable, metadata-aware UI components
              - Keep UI and validation logic in sync automatically
              - Create rich, user-friendly form experiences
              -->

              <input matInput [formField]="conferenceForm.name"/>

              <!-- TODO 4: Display CONFERENCE_NAME_MUST_BE_UNIQUE metadata as a Material hint

              You exposed the metadata key in TODO 3 and attached metadata in TODO 2.
              Now let's retrieve and display that metadata in the template!

              How to retrieve metadata from a form field:
              Every form field signal has a metadata() method that takes a metadata key
              and returns the associated value (if any).

              Syntax:
              conferenceForm.name().metadata(METADATA_KEY)

              This returns:
              - A signal containing the metadata value
              - Or undefined if no metadata is attached for that key

              Your task:
              Display the CONFERENCE_NAME_MUST_BE_UNIQUE metadata as a Material hint.

              Implementation steps:
              1. Use @let to create a variable:
                 @let conferenceNameHint = conferenceForm.name().metadata(CONFERENCE_NAME_MUST_BE_UNIQUE);

              2. Use @if to conditionally display the hint:
                 @if (conferenceNameHint) {
                   <mat-hint>{{ conferenceNameHint() }}</mat-hint>
                 }
              -->
              @let conferenceNameHint = conferenceForm.name().metadata(CONFERENCE_NAME_MUST_BE_UNIQUE);

              @if (conferenceNameHint) {
                <mat-hint>{{ conferenceNameHint() }}</mat-hint>
              }

              <!-- TODO 5: Run the app and verify the metadata is displayed

              You implemented metadata display in TODO 4. Now let's verify it works correctly!
              This TODO is about observation and testing - no code changes needed.

              Steps to test:
              1. Ensure the application is running:
                 npm run start
                 (If not already running)
              2. Navigate to the conference form in the browser
              3. Look at the Conference Name input field
              4. Observe the hint text below the input field

              What you should see:
              - A gray hint text below the input field
              - Text: "Conference name must be unique"
              - The hint appears immediately when the page loads
              - It's always visible (not conditional on field state)

              NEXT: Switch to conference-form.metadata.ts and continue with TODO 6
              -->

              <!-- TODO 10: Display EXISTING_CONFERENCES_COUNT metadata as a Material hint

              Your task:
              Display the EXISTING_CONFERENCES_COUNT metadata value using the same pattern
              you learned in TODO 4.

              Implementation steps:

              1. Use @let to create a variable:
                 @let existingConferencesCount = conferenceForm.name().metadata(EXISTING_CONFERENCES_COUNT);

              2. Use @if to conditionally render:
                 @if (existingConferencesCount) {
                   <mat-hint align="end">
                     You are adding conference number: {{ existingConferencesCount() }}
                   </mat-hint>
                 }
              -->
              @let existingConferencesCount = conferenceForm.name().metadata(EXISTING_CONFERENCES_COUNT);

              @if (existingConferencesCount) {
                <mat-hint align="end">
                  You are adding conference number: {{ existingConferencesCount() }}
                </mat-hint>
              }

              <!-- TODO 11: Run the application and inspect the result

              You implemented the EXISTING_CONFERENCES_COUNT metadata display in TODO 10.
              Now let's verify the reduce function worked correctly!

              This TODO is about observation and understanding - no code changes needed.

              Steps to test:
              1. Ensure the application is running:
                 npm run start
              2. Navigate to the conference form in the browser
              3. Look at the Conference Name input field
              4. Observe the hint text on the RIGHT side below the input

              What you should see:
              - Right-aligned hint: "You are adding conference number: 4"
              - Note: The value is 4, not 2 or 10!

              NEXT: Switch to conference-form.metadata.ts and continue with TODO 12
              -->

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
    FieldHints
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceForm {
  #conferenceApi = inject(ConferenceApi);
  #snackBar = inject(MatSnackBar);
  #router = inject(Router);

  /* TODO 3: Expose CONFERENCE_NAME_MUST_BE_UNIQUE metadata to the template

  Expose the metadata key as a public component property so the template can access it.
  CONFERENCE_NAME_MUST_BE_UNIQUE = CONFERENCE_NAME_MUST_BE_UNIQUE;
  */
  CONFERENCE_NAME_MUST_BE_UNIQUE = CONFERENCE_NAME_MUST_BE_UNIQUE;

  /* TODO 9: Expose EXISTING_CONFERENCES_COUNT metadata to the template

  Your task:
  Expose the EXISTING_CONFERENCES_COUNT metadata key to the template.
  EXISTING_CONFERENCES_COUNT = EXISTING_CONFERENCES_COUNT;
  */
  EXISTING_CONFERENCES_COUNT = EXISTING_CONFERENCES_COUNT;

  #conferenceFormModel = signal<ConferenceFormModel>(conferenceFormInitialState);

  conferenceForm = form(this.#conferenceFormModel, conferenceSchema);

  reset() {
    this.conferenceForm().reset(conferenceFormInitialState);
  }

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
        formUpdateCount.update(v => v + 1)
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
