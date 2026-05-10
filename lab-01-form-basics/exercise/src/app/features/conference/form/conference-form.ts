import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {MatFormField, MatInput, MatLabel, MatSuffix} from '@angular/material/input';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import {MatNativeDateModule} from '@angular/material/core';
import {ReactiveFormsModule} from '@angular/forms';
import { conferenceFormInitialState, ConferenceFormModel } from './conference-form.model';
import { form, FormField } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { CodeBlockComponent } from '../../../ui/code-block/code-block';
import { JsonPipe } from '@angular/common';
import { FormState } from '../../../ui/form-state/form-state';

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
              <!-- TODO 5: Connect the Name Input to the Form

              Now let's connect your first form field to the template!

              - Use the [formField] directive to bind it to conferenceForm.name
              - The syntax is: [formField]="conferenceForm.name"

              This creates a two-way binding between the input and your form field.
              -->
              <input matInput [formField]="conferenceForm.name"/>
            </mat-form-field>

            <div class="date-row">
              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>Start date</mat-label>
                <!-- TODO 6: Connect the Start Date Picker

                Connect the start date picker to the nested form field structure.
                Add [formField]="conferenceForm.date.start" to bind the nested field

                Notice: conferenceForm.date.start accesses the nested date structure!
                -->
                <input
                  matInput
                  [matDatepicker]="startPicker"
                  [formField]="conferenceForm.date.start"
                />
                <mat-datepicker-toggle matIconSuffix [for]="startPicker"></mat-datepicker-toggle>
                <mat-datepicker #startPicker></mat-datepicker>
              </mat-form-field>

              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>End date</mat-label>
                <!-- TODO 7: Connect the End Date Picker

                Similar to TODO 6, connect the end date picker.
                Add [formField]="conferenceForm.date.end" to bind the nested field
                -->
                <input matInput [matDatepicker]="endPicker" [formField]="conferenceForm.date.end"/>
                <mat-datepicker-toggle matIconSuffix [for]="endPicker"></mat-datepicker-toggle>
                <mat-datepicker #endPicker></mat-datepicker>
              </mat-form-field>
            </div>

            <!-- TODO 8: Connect the Online Event Toggle

            Connect the mat-slide-toggle to track whether this is an online or in-person event.

            - Add [formField]="conferenceForm.online" to the mat-slide-toggle
            - The toggle will automatically sync with the boolean form field

            This field will control conditional rendering in the next step.
            -->

            <mat-slide-toggle [formField]="conferenceForm.online">Online event</mat-slide-toggle>

            <!-- TODO 9: Conditionally Render URL or Location Input

            Use Angular's @if/@else control flow to show different inputs based on the toggle:
            - If online === true → show URL input field
            - If online === false → show location input field

            - Use @if (conferenceForm.online().value()) for the condition
            - Place the URL input inside the @if block
            - Use @else block for the location input

            Note: You need to call .value() on the field signal to get its current value!
            -->
            @if (conferenceForm.online().value()) {
              <!-- TODO 10: Connect the URL Input Field

             Inside the @if block, connect the URL input for online events.

             - Add an input element with matInput
             - Add [formField]="conferenceForm.url"

             This field only appears when the event is online.
             -->
              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>URL</mat-label>
                <input matInput [formField]="conferenceForm.url"/>
              </mat-form-field>
            } @else {
              <!-- TODO 11: Connect the Location Input Field

              Inside the @else block, connect the location input for in-person events.

              - Add an input element with matInput
              - Add [formField]="conferenceForm.location"

              This field only appears when the event is in-person (online === false).
              -->
              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>Location</mat-label>
                <input matInput [formField]="conferenceForm.location"/>
              </mat-form-field>
            }





            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Description</mat-label>
              <!-- TODO 12: Connect the Description Field

              Connect the multi-line description field to the form.

              - Add a textarea element with matInput and rows="3"
              - Add [formField]="conferenceForm.description"

              Using textarea instead of input allows for multi-line text entry.
              -->
              <textarea matInput rows="3" [formField]="conferenceForm.description"></textarea>
            </mat-form-field>

            <div class="actions">
              <!-- TODO 13: Add a Reset Button

              Add a button to reset the form back to its initial state.

              - Add a <button mat-button type="button"> element
              - Add a (click)="reset()" event handler
              - Add button text like "Reset"

              The reset() method will be implemented in TODO 22.
              -->
              <button mat-button type="button" (click)="reset()">Reset</button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
      <div class="code-blocks-container">
        <!-- TODO 14: Display the Live Form Value

        Add a component to visualize the current form value in real-time.

        - Use the <sfw-code-block> component (already imported)
        - Set [title]="Form value"
        - Set code="conferenceForm().value()" (as a string)
        - Set [json]="conferenceForm().value() | json" (to display the actual value)

        This will show you the form data updating as you type!
        -->
        <sfw-code-block [title]="'Form value'" code="conferenceForm().value()" [json]="conferenceForm().value() | json"></sfw-code-block>

        <!-- TODO 15: Add the Form State Component

        Add a component to display form metadata (valid, dirty, disabled, touched).

        - Use the <sfw-form-state> component (already imported)
        - Pass [form]="conferenceForm" as an input

        This component isn't implemented yet - you'll build it in the next step!

        NEXT: Switch to the ui/form-state.ts file and continue with TODO 16
        -->
        <sfw-form-state [form]="conferenceForm"></sfw-form-state>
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
    MatCardHeader,
    MatCardTitle,
    MatNativeDateModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    MatSlideToggle,
    FormField,
    MatButton,
    CodeBlockComponent,
    JsonPipe,
    FormState,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceForm {
  /* TODO 3: Create the Form Model Signal

  Create a private signal to hold your form's data model.

  - Declare a private field named `#conferenceFormModel` (note the # for private)
  - Use the `signal<ConferenceFormModel>()` function to create a typed signal
  - Initialize it with `conferenceFormInitialState` from the model file

  This signal will store the current form data and can be updated programmatically.
  */
  #conferenceFormModel = signal<ConferenceFormModel>(conferenceFormInitialState);

  /* TODO 4: Create the Signal-Based Form

  Now create the actual Angular Signal Form that will manage your form state.

  - Create a public field named `conferenceForm`
  - Call the `form()` function (imported from '@angular/forms/signals')
  - Pass `this.#conferenceFormModel` as the argument

  This creates a reactive form that automatically syncs with your model signal.
  The form will have properties matching your model structure (name, date, online, etc.)
  */
  conferenceForm = form(this.#conferenceFormModel);

  reset(){
    /* TODO 22: Implement the Reset Handler

    Implement the method that resets the form to its initial state.

    - Call this.conferenceForm() to access the form
    - Call the .reset() method on the form
    - Pass conferenceFormInitialState as the argument

    This will:
      - Restore all fields to their initial values
      - Mark the form as pristine (not dirty)
      - Mark the form as untouched
      - Clear any validation errors
  */
    this.conferenceForm().reset(conferenceFormInitialState);
  }

  /* TODO 23: Test the Form Reset Functionality

  Time to test everything in the browser!

  - Run the application (npm start)
  - Fill out the form with some data
  - Notice the form state changes (dirty, touched, etc.)
  - Click the Reset button
  - Verify:
     - All fields return to their initial values
     - Form state shows: pristine, untouched, valid
     - The form value display updates correctly

  CONGRATULATIONS! You've successfully completed Lab 01: Form Basics!

  You've learned:
  - How to define form models and initial state
  - How to create signal-based forms
  - How to bind form fields to template inputs
  - How to display form values and state
  - How to reset forms to their initial state
  */
}
