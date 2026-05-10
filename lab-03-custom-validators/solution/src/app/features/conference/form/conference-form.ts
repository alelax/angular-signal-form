import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import {
  MatError,
  MatFormField, MatHint,
  MatInput,
  MatLabel,
  MatSuffix,
} from '@angular/material/input';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSlideToggle } from '@angular/material/slide-toggle';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButton } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { FormField, form } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

import { CodeBlockComponent } from '../../../ui/code-block/code-block';
import { FormState } from '../../../ui/form-state/form-state';
import { conferenceFormInitialState, ConferenceFormModel } from './conference-form.model';

import { conferenceSchema } from './conference-form.schema';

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
              <input matInput [formField]="conferenceForm.name" />

              <!--  TODO 6: Show async validation feedback during HTTP validation

              You integrated the async HTTP validator in TODO 5. Now let's give users
              visual feedback while the validation is in progress!

              Async validators can take time (network requests, database queries, etc.).
              Without feedback, users might think the form is frozen or broken.

              Signal Forms provides a pending() signal on each field that indicates
              when async validation is currently running.

              Your task:
              - Use @if to conditionally show a <mat-hint> element
              - Check if async validation is running: conferenceForm.name().pending()
              - Display the message: "Checking if name is still available..."
              - This hint will appear while waiting for the HTTP response

              Example structure:
              @if (conferenceForm.name().pending()) {
                <mat-hint>Checking if name is still available...</mat-hint>
              }
              -->
              @if (conferenceForm.name().pending()) {
                <mat-hint>Checking if name is still available...</mat-hint>
              }

              <!-- TODO 7: Observe when async validation is triggered

              Now let's understand the relationship between sync and async validators!

              Steps to observe:
              1. Open the application in the browser
              2. Clear the conference name field
              3. Start typing slowly, watching the pending hint

              What to observe:

              When typing "a" (1 character):
              - No pending hint appears
              - Why? The minLength validator fails (needs 3 characters)
              - Async validators are skipped when sync validators fail!

              When typing "ang" (3 characters):
              - Still no pending hint at first
              - Why? The uppercase validator fails (doesn't start with uppercase)
              - Async validators still skipped!

              When typing "Ang" (starts with uppercase, 3+ characters):
              - NOW the pending hint appears!
              - Why? All sync validators pass, so async validator runs
              - HTTP request is sent to check name availability

              Key insight:
              - Sync validators act as gatekeepers
              - Async validators only run when ALL sync validators pass
              - This prevents unnecessary network requests for obviously invalid input
              - Saves bandwidth and server resources!

              NEXT: Continue with TODO 8 to test a specific conference name
              -->

              <!-- TODO 8: Test the async validator with a forbidden conference name

              Let's verify that the async HTTP validator correctly rejects unavailable names!

              The backend server maintains a list of forbidden/unavailable conference names.
              One of these is "Angular summit 2026" - let's test it!

              Steps to test:
              1. Make sure the application is running in the browser
              2. Clear the conference name field
              3. Type: "Angular summit 2026"
              4. Wait for the async validation to complete (watch for pending hint)

              Expected behavior:
              - All sync validators pass (starts with uppercase, meets length requirements)
              - The pending hint appears: "Checking if name is still available..."
              - After the HTTP response arrives, an error appears
              - Error message: "The conference name 'Angular summit 2026' is already taken..."
              -->

              <!-- TODO 9: Observe the problem - Too many HTTP requests!

              The async validator works, but there's a performance problem!
              Let's identify it by monitoring network traffic.

              Steps to investigate:
              1. Open the application in the browser (if not already open)
              2. Open Developer Tools (F12)
              3. Switch to the Network tab
              4. Filter by XHR/Fetch to see only HTTP requests
              5. Clear the network log
              6. Type a conference name character by character (e.g., "Angular Conference")

              What you'll observe:
              - Every keystroke triggers an HTTP request!
              - Typing "Angular Conference" (18 characters) = ~18 HTTP requests
              - Each request goes to /name-availability endpoint
              - The requests happen very rapidly, one after another

              Why this is a problem:
              - Wastes bandwidth (most requests return results that are immediately outdated)
              - Overloads the server (unnecessary load from every user typing)
              - Poor user experience (many pending states, network congestion)
              - Expensive at scale (imagine 1000 users typing simultaneously!)

              The solution:
              - We need to wait until the user finishes typing before validating
              - This is called "debouncing" and you'll implement it next

              NEXT: continue with TODO 10 in conference-form.schema.ts
              -->

              @for(error of conferenceForm.name().errors(); track $index){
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
                @for(error of conferenceForm.date.start().errors(); track $index){
                <mat-error>{{ error.message }}</mat-error>
                }
              </mat-form-field>

              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>End date</mat-label>
                <input matInput [matDatepicker]="endPicker" [formField]="conferenceForm.date.end" />
                <mat-datepicker-toggle matIconSuffix [for]="endPicker"></mat-datepicker-toggle>
                <mat-datepicker #endPicker></mat-datepicker>
                @for(error of conferenceForm.date.end().errors(); track $index){
                <mat-error>{{ error.message }}</mat-error>
                }
              </mat-form-field>
            </div>

            @for(error of conferenceForm.date().errors(); track $index){
            <mat-error>{{ error.message }}</mat-error>
            }

            <mat-slide-toggle [formField]="conferenceForm.online"
              >Online conference</mat-slide-toggle
            >

            @if (conferenceForm.online().value()) {
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>URL</mat-label>
              <input matInput [formField]="conferenceForm.url" />
              @for(error of conferenceForm.url().errors(); track $index){
              <mat-error>{{ error.message }}</mat-error>
              }
            </mat-form-field>
            } @else {
            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Location</mat-label>
              <input matInput [formField]="conferenceForm.location" />
              @for(error of conferenceForm.location().errors(); track $index){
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
    MatHint
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceForm {
  #conferenceFormModel = signal<ConferenceFormModel>(conferenceFormInitialState);

  conferenceForm = form(this.#conferenceFormModel, conferenceSchema);

  reset() {
    this.conferenceForm().reset(conferenceFormInitialState);
  }
}
