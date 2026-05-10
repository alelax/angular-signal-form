import { JsonPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { FormField, form, submit } from '@angular/forms/signals';
import { MatSnackBar } from '@angular/material/snack-bar';
import { firstValueFrom } from 'rxjs';

import { CodeBlockComponent } from '../../../ui/code-block/code-block';
import { ErrorSummaryComponent } from '../../../ui/errors/errors';
import { FieldHints } from '../../../ui/field-hints/field-hints';
import { FormState } from '../../../ui/form-state/form-state';
import { ConferenceApi } from '../conference-api';

import { ALREADY_ADDED_CONFERENCES, CONFERENCE_NAME_MUST_BE_UNIQUE } from './conference-form.metadata';
import { conferenceFormInitialState, ConferenceFormModel } from './conference-form.model';
import { conferenceSchema } from './conference-form.schema';
import {MatCard, MatCardContent, MatCardHeader} from '@angular/material/card';

@Component({
  selector: 'sfw-form',
  template: `
    <div class="grid">
      <mat-card appearance="outlined">
        <mat-card-header>
          <h2 class="card-title">Create Conference</h2>
        </mat-card-header>

        <mat-card-content>
          <sfw-errors [errors]="conferenceForm().errors()" />

          <form>
            <div class="form-field">
              <label class="form-label" for="conference-name">
                Conference name (
                <sfw-field-hints [field]="conferenceForm.name" />
                )
              </label>

              <input class="form-input" type="text" id="conference-name" [formField]="conferenceForm.name" />

              <div class="form-hints">
                @let conferenceCapacity = conferenceForm.name().metadata(ALREADY_ADDED_CONFERENCES); @if
                (conferenceCapacity) {
                <span class="form-hint form-hint-end">You are adding conference number:  {{ conferenceCapacity() }}</span>
                } @let conferenceTicketSalesStart =
                conferenceForm.name().metadata(CONFERENCE_NAME_MUST_BE_UNIQUE); @if
                (conferenceTicketSalesStart) {
                <span class="form-hint">{{ conferenceTicketSalesStart() }}</span>
                } @if (conferenceForm.name().pending()) {
                <span class="form-hint">Checking if name is still available...</span>
                }
              </div>

              <!-- TODO 1: Explore the form and notice the styling differences

              Welcome to Lab 12 - Signal Forms Configuration!

              In previous labs, we used Angular Material components for form fields.
              In this lab, we're using native HTML elements with custom CSS styles.
              This is common when you want full control over styling or can't use Material.

              This lab teaches you how to:
              - Configure Signal Forms globally using provideSignalFormsConfig
              - Enable CSS status classes (ng-valid, ng-invalid, ng-touched, ng-dirty)
              - Create custom status class mappings for your design system
              - Style form fields based on validation state

              Your task:
              1. Run the application: npm start
              2. Open the conference form
              3. Notice: Errors appear immediately (before any user interaction!)
              4. Inspect an input in browser dev tools - notice there are NO ng-* classes

              The problem:
              - Errors show before the user has touched the field (bad UX)
              - CSS styles for invalid fields aren't applied (no ng-invalid class)

              NEXT: Continue with TODO 2 to fix the error display timing.
              -->

              <!-- TODO 2: Show errors only after user interaction

              In TODO 1, you noticed errors appear immediately. Let's fix that!

              Best practice: Only display validation errors AFTER the user has interacted
              with the field (touched or dirty).

              Your task:
              Wrap the error loop in a condition that checks touched OR dirty state.

              Implementation:
              @if (conferenceForm.name().touched() || conferenceForm.name().dirty()) {
                @for (error of conferenceForm.name().errors(); track $index) {
                  <div class="form-error">{{ error.message }}</div>
                }
              }

              Test it:
              1. Run the application
              2. Errors should NOT appear initially
              3. Tab through the name field (touch it) or type something (make it dirty)
              4. Now errors appear!

              But wait... there's another problem. Check the CSS styles!

              NEXT: Continue with TODO 3 in conference-form.scss to investigate the missing styles.
              -->
              @if (conferenceForm.name().touched() || conferenceForm.name().dirty()) { @for (error
              of conferenceForm.name().errors(); track $index) {
              <div class="form-error">{{ error.message }}</div>
              } }
            </div>

            <div class="date-row">
              <div class="form-field">
                <label class="form-label" for="start-date">Start date</label>
                <input class="form-input" type="date" id="start-date" [formField]="conferenceForm.date.start" />
              </div>

              <div class="form-field">
                <label class="form-label" for="end-date">End date</label>
                <input class="form-input" type="date" id="end-date" [formField]="conferenceForm.date.end" />
              </div>
            </div>

            @if (conferenceForm.date().touched() || conferenceForm.date().dirty()) { @for (error of
            conferenceForm.date().errors(); track $index) {
            <div class="form-error">{{ error.message }}</div>
            } }

            <div class="form-field-checkbox">
              <label class="checkbox-label" for="online-conference">
                <input class="form-checkbox" type="checkbox" id="online-conference" [formField]="conferenceForm.online" />
                <span class="checkbox-text">Online conference</span>
              </label>
            </div>

            @if (conferenceForm.online().value()) {
            <div class="form-field">
              <label class="form-label" for="conference-url">URL</label>
              <input class="form-input" type="url" id="conference-url" [formField]="conferenceForm.url" />

              @if (conferenceForm.url().touched() || conferenceForm.url().dirty()) { @for (error of
              conferenceForm.url().errors(); track $index) {
              <div class="form-error">{{ error.message }}</div>
              } }
            </div>
            } @else {
            <div class="form-field">
              <label class="form-label" for="conference-location">Location</label>
              <input class="form-input" type="text" id="conference-location" [formField]="conferenceForm.location" />

              @if (conferenceForm.location().touched() || conferenceForm.location().dirty()) { @for
              (error of conferenceForm.location().errors(); track $index) {
              <div class="form-error">{{ error.message }}</div>
              } }
            </div>
            }

            <div class="form-field">
              <label class="form-label" for="conference-description">Description</label>
              <textarea
                class="form-textarea"
                rows="3"
                id="conference-description"
                [formField]="conferenceForm.description"
              ></textarea>
            </div>

            <div class="actions">
              <button class="btn btn-secondary" type="button" (click)="reset()">Reset</button>
              <button class="btn btn-primary" type="button" (click)="submitForm()">Submit</button>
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
    ReactiveFormsModule,
    CodeBlockComponent,
    JsonPipe,
    FormState,
    FormField,
    ErrorSummaryComponent,
    FieldHints,
    MatCard,
    MatCardHeader,
    MatCardContent,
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
