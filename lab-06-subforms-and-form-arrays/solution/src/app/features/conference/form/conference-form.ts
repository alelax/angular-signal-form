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
import {firstValueFrom} from 'rxjs';

import {CodeBlockComponent} from '../../../ui/code-block/code-block';
import {ErrorSummaryComponent} from '../../../ui/errors/errors';
import {FieldHints} from '../../../ui/field-hints/field-hints';
import {FormState} from '../../../ui/form-state/form-state';
import {ConferenceApi} from '../conference-api';
import {ScheduleForm} from '../../../pattern/schedule-form/schedule-form';

import {ALREADY_ADDED_CONFERENCES, CONFERENCE_NAME_MUST_BE_UNIQUE} from './conference-form.metadata';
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
          <sfw-errors [errors]="conferenceForm().errors()"/>

          <form>
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label
              >Conference name (
                <sfw-field-hints [field]="conferenceForm.name"/>
                )
              </mat-label>
              <input matInput [formField]="conferenceForm.name"/>

              @let conferenceCapacity = conferenceForm.name().metadata(ALREADY_ADDED_CONFERENCES);
              @if (conferenceCapacity) {
                <mat-hint align="end">You are adding conference number:  {{ conferenceCapacity() }}</mat-hint>
              }
              @let conferenceTicketSalesStart =
                conferenceForm.name().metadata(CONFERENCE_NAME_MUST_BE_UNIQUE);
              @if (conferenceTicketSalesStart) {
                <mat-hint>{{ conferenceTicketSalesStart() }}</mat-hint>
              }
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

            <!-- TODO 15: Loop through the schedule items to render multiple schedule subforms

            You created the ScheduleForm subform component in TODOs 1-14.
            Now let's integrate it into the main conference form to display schedule items!

            The scenario:
            A conference has multiple schedule items (sessions, talks, workshops).
            Each item needs its own ScheduleForm component to edit independently.

            Signal Forms form arrays:
            When you add a schedule array to your form model, Signal Forms automatically:
            - Creates a FieldTree for each array item
            - Provides a fields() method to access all items
            - Updates reactively when items are added/removed
            - Validates each item independently

            Your task:
            Loop through all schedule items and render a ScheduleForm for each one.

            Implementation:
            @for (scheduleItem of conferenceForm.schedule; track $index) {
              <sfw-schedule-form
                [schedule]="scheduleItem"
                [removable]="$index !== 0"
              />
            }
            -->
            @for (scheduleItem of conferenceForm.schedule; track $index) {
              <sfw-schedule-form
                [schedule]="scheduleItem"
                [removable]="$index !== 0"
                (addSchedule)="addSchedule()"
                (removeSchedule)="removeSchedule($index)"
              />
            }

            <!-- TODO 16: Listen to the addSchedule output

            - Bind to the \`addSchedule\` output of the \`sfw-schedule-form\` component
            - Call a function named addSchedule which we will create in TODO 17
            -->

            <!-- TODO 18: Listen to the removeSchedule output

            - Bind to the \`removeSchedule\` output of the \`sfw-schedule-form\` component
            - Call a function named removeSchedule which we will create in TODO 19
            - Pass the current index to the removeSchedule function as an argument
            -->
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
    FieldHints,
    ScheduleForm
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceForm {
  #conferenceApi = inject(ConferenceApi);
  #snackBar = inject(MatSnackBar);

  CONFERENCE_NAME_MUST_BE_UNIQUE = CONFERENCE_NAME_MUST_BE_UNIQUE;
  ALREADY_ADDED_CONFERENCES = ALREADY_ADDED_CONFERENCES;

  #conferenceFormModel = signal<ConferenceFormModel>(conferenceFormInitialState);

  conferenceForm = form(this.#conferenceFormModel, conferenceSchema);

  /* TODO 17: Create the addSchedule method to dynamically add new schedule items

  Your task:
  Create a method that adds a new empty schedule item to the array.

  Implementation:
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
 */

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

  /* TODO 19: Create the removeSchedule method to dynamically remove schedule items

  Your task:
  Create a method that removes a schedule item at a specific index.

  Implementation:
  removeSchedule(index: number) {
    this.conferenceForm.schedule().value.update((v) => v.filter((_, i) => i !== index));
  }

  NEXT: Switch to schedule-form.schema.ts and continue with TODO 20 to apply
  validation to the schedule array items
 */
  removeSchedule(index: number) {
    this.conferenceForm.schedule().value.update((v) => v.filter((_, i) => i !== index));
  }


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
