import { JsonPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  signal,
} from '@angular/core';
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

import { LocationComponent } from '../../../ui/location-picker/location-picker';
import { ScheduleForm } from '../../../pattern/schedule-form/schedule-form';
import { CodeBlockComponent } from '../../../ui/code-block/code-block';
import { ErrorSummaryComponent } from '../../../ui/errors/errors';
import { FormState } from '../../../ui/form-state/form-state';
import { ConferenceApi } from '../conference-api';

import { conferenceFormInitialState, ConferenceFormModel } from './conference-form.model';
import { createConferenceSchema } from './conference-form.schema';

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
              <mat-label>Conference name</mat-label>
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

            <!-- TODO 1: Render the location picker component

            Welcome to Lab 10 - Custom Form Controls!

            In previous labs, you used standard form controls like inputs and toggles.
            But what about complex UI components like a map-based location picker?
            These need special handling to integrate with Signal Forms.

            This lab teaches you how to:
            - Build custom form controls that work with Signal Forms
            - Implement the FormValueControl interface
            - Handle value, touched, and dirty states
            - Integrate third-party libraries (Leaflet maps) as form controls

            The scenario:
            Our conference form needs a location picker that shows an interactive map.
            Users can either type an address and select from suggestions, or click
            directly on the map to set the location.

            Your task:
            Render the sfw-location-picker component (do NOT wire it up yet - just render it).

            Implementation:
            <sfw-location-picker />

            Test it:
            1. Run the application: npm start
            2. Toggle "Online conference" OFF to reveal the location section
            3. Observe the location picker - try typing an address and clicking on the map

            NEXT: Continue with TODO 2 to explore how the location picker behaves.
            -->

            <!-- TODO 2: Explore why this component needs to be a custom form control

            You've rendered the location picker. Now let's understand why it can't be a
            regular input field.

            The location picker is complex:
            - It combines a text input with autocomplete suggestions
            - It has an interactive map that can set the value via clicks
            - The value comes from multiple sources (typing, suggestions, map clicks)
            - It uses a third-party library (Leaflet) for the map

            Standard HTML inputs only handle simple text. For complex components like this,
            we need to implement the FormValueControl interface so Signal Forms knows how
            to read and write the value.

            Your task:
            1. Run the application and interact with the location picker
            2. Type an address and select from the suggestions
            3. Click directly on the map to set a location
            4. Notice how both interactions update the same value

            Observation:
            Right now, the location picker works standalone but isn't connected to our form.
            In the next step, we'll wire it up - and see what happens!

            NEXT: Continue with TODO 3 to connect the location picker to the form field.
            -->

            <!-- TODO 3: Wire the location picker to the form field and observe the error

            Now let's connect the location picker to the form's location field using
            the [formField] directive - the same way we connected regular inputs.

            Your task:
            1. Add the [formField] directive binding to the location picker
            2. Run the application and open the browser console
            3. Observe the error message

            Implementation:
            <sfw-location-picker [formField]="conferenceForm.location" />

            What you'll see:
            The app will throw an error because Signal Forms doesn't know how to communicate
            with our custom component yet. The [formField] directive expects components to
            implement the FormValueControl interface.

            Why this matters:
            - Signal Forms needs a standard way to read/write values from any component
            - Regular inputs work because they're built into Angular
            - Custom components must explicitly implement the FormValueControl interface

            NEXT: Switch to location-picker.ts and continue with TODO 4 to implement FormValueControl.
            -->

            <sfw-location-picker [formField]="conferenceForm.location" />

            <!-- TODO 7: Display validation errors only after user interaction

            In TODO 6, you noticed that validation errors show immediately - even before
            the user has interacted with the location picker. This is poor UX!

            Best practice: Only show errors AFTER the user has interacted with a field.
            There are two ways a user "interacts" with a field:
            - touched: The field was focused and then blurred (user visited it)
            - dirty: The field's value changed (user modified it)

            Your task:
            Wrap the error display in a condition that checks for touched OR dirty state.

            Implementation:
            @if (conferenceForm.location().touched() || conferenceForm.location().dirty()) {
              @for (error of conferenceForm.location().errors(); track $index) {
                <mat-error>{{ error.message }}</mat-error>
              }
            }

            Test it:
            1. Run the application
            2. Toggle "Online conference" OFF
            3. Notice: No error shows initially (even though location is required)
            4. Tab through or click on the map, then tab away
            5. Hmm... errors STILL don't show! Why?

            The problem:
            Our custom LocationComponent doesn't update the touched/dirty states yet!
            Signal Forms reads these from the component, but we're not setting them.

            NEXT: Switch to location-picker.ts and continue with TODO 8 to add touched/dirty models.
            -->

            @if (conferenceForm.location().touched()) { @for (error of
            conferenceForm.location().errors(); track $index) {
            <mat-error>{{ error.message }}</mat-error>
            } } }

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
              <button matButton="filled" type="button" (click)="updateOrCreateConference()">
                {{ id() ? 'Update' : 'Create' }}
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
    LocationComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceForm {
  #conferenceApi = inject(ConferenceApi);
  #snackBar = inject(MatSnackBar);

  id = input<string>();
  originalName = signal<string | undefined>(undefined);

  #init = afterNextRender(async () => {
    const id = this.id();

    if (id) {
      const conference = await firstValueFrom(this.#conferenceApi.getConference(id));
      this.originalName.set(conference.name);
      this.conferenceForm().setControlValue(conference);
    }
  });

  #conferenceFormModel = signal<ConferenceFormModel>(conferenceFormInitialState);

  conferenceForm = form(
    this.#conferenceFormModel,
    createConferenceSchema({
      originalName: this.originalName,
    })
  );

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

        let message = '';
        const id = this.id();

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
