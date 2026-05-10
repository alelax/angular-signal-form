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

import {
  conferenceFormInitialState,
  ConferenceFormModel,
  mapConferenceToFormModel,
  mapFormModelToConference,
} from './conference-form.model';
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
    MatNativeDateModule,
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

  /* TODO 1: Understand the Backend/Frontend Model Mismatch problem

  Welcome to Lab 09 - Data Mapping!

  In real-world applications, your form's data model often differs from what the backend
  API sends and expects. This is common when:
  - Working with legacy APIs that have different data structures
  - The UI needs a more user-friendly format than the API provides
  - Date fields need conversion between strings and Date objects
  - Nested form structures don't match flat API responses

  The scenario:
  Our backend uses a LEGACY data structure that differs from our frontend form model:

  Backend (Conference model in conference.model.ts):
  - Uses flat date fields: startDate (string), endDate (string | null)
  - endDate can be null (legacy data where end date was not required)

  Frontend (ConferenceFormModel in conference-form.model.ts):
  - Uses nested structure: date: { start: Date, end: Date }
  - Both dates are required as Date objects

  This lab teaches you how to:
  - Create mapper functions to transform data between formats
  - Handle null values and provide sensible defaults
  - Use mappers with linkedSignal for loading data
  - Use reverse mappers when saving data back to the API

  Your task:
  1. Run the application: npm start
  2. Navigate to the conference list and try to EDIT "Web Performance Day"
  3. Observe the error - the form fails to load correctly because:
     - The backend sends { startDate, endDate } but the form expects { date: { start, end } }
     - The backend sends endDate: null but the form requires a Date

  NEXT: Switch to `conference-form.model.ts` and continue with TODO 2 to implement the mapper.
  */
  conferenceId = input<string | undefined>();

  #conferenceResource = httpResource<UpdateConferenceDomain>(() =>
    this.conferenceId()
      ? `${environment.CONFERENCES_BACKEND_URL}/${this.conferenceId()}`
      : undefined
  );

  /* TODO 3: Use the mapper in the linkedSignal to transform loaded data

  You implemented mapConferenceToFormModel in TODO 2. Now let's use it!

  The linkedSignal below connects the form to the backend data. When the
  httpResource loads conference data, we need to transform it before the form
  can use it.

  Currently the code would fail because it tries to use the backend format directly.
  We need to apply our mapper to convert the data to the form model format.

  Your task:
  Update the linkedSignal computation to:
  - Check if conference data exists from the resource
  - If yes: transform it using mapConferenceToFormModel()
  - If no: return the conferenceFormInitialState as the default

  Implementation:
  #conferenceFormModel = linkedSignal<ConferenceFormModel>(() => {
    const conference = this.#conferenceResource.value();
    return conference ? mapConferenceToFormModel(conference) : conferenceFormInitialState;
  });

  Test it:
  1. Run the application: npm start
  2. Navigate to the conference list and EDIT "Web Performance Day"
  3. The form should now load correctly with the dates populated!
  4. Try clicking "Update" - notice it fails because we haven't implemented the reverse mapper yet.

  NEXT: Switch to `conference-form.model.ts` and continue with TODO 4 to implement the reverse mapper.
  */
  #conferenceFormModel = linkedSignal<ConferenceFormModel>(() => {
    const conference = this.#conferenceResource.value();
    return conference ? mapConferenceToFormModel(conference) : conferenceFormInitialState;
  });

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

  /* TODO 5: Use the reverse mapper when saving the form

  You implemented mapFormModelToConference in TODO 4. Now let's use it when saving!

  The updateOrCreateConference method below handles form submission. Currently it would
  send the form model directly to the API, but the API expects the backend format.

  We need to transform the form data using our reverse mapper before sending it.

  Your task:
  In the submit handler, use mapFormModelToConference() to transform the form value
  before passing it to the API.

  Implementation:
  const conferenceFormValue = this.conferenceForm().value();
  const conferenceData = mapFormModelToConference(conferenceFormValue);
  // Then use conferenceData when calling the API

  Test the complete flow:
  1. Run the application: npm start
  2. Navigate to the conference list and EDIT "Web Performance Day"
  3. The form should load correctly with dates populated
  4. Modify the end date and click "Update"
  5. The update should succeed! The data flows: API → mapper → form → reverse mapper → API

  CONGRATULATIONS! You've successfully handled a backend/frontend model mismatch using mapper functions.

  Key takeaways:
  - Mapper functions keep your form model clean and user-friendly
  - Forward mappers transform API data for the form (loading)
  - Reverse mappers transform form data for the API (saving)
  - This pattern scales well and keeps transformation logic centralized and testable
  */
  updateOrCreateConference() {
    submit(this.conferenceForm, async () => {
      try {
        const conferenceFormValue = this.conferenceForm().value();
        const conferenceData = mapFormModelToConference(conferenceFormValue);
        let message = '';
        const id = this.conferenceId();

        if (id) {
          await firstValueFrom(this.#conferenceApi.updateConference(id, conferenceData));
          message = `Conference ${this.conferenceForm.name().value()} successfully updated`;
        } else {
          await firstValueFrom(this.#conferenceApi.addConference(conferenceData));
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
