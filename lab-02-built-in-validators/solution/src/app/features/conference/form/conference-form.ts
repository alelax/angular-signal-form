import {MatCard, MatCardContent, MatCardHeader, MatCardTitle} from '@angular/material/card';
import {MatError, MatFormField, MatInput, MatLabel, MatSuffix,} from '@angular/material/input';
import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatSlideToggle} from '@angular/material/slide-toggle';
import {MatNativeDateModule} from '@angular/material/core';
import {MatButton} from '@angular/material/button';
import {ReactiveFormsModule} from '@angular/forms';
import {form, FormField} from '@angular/forms/signals';
import {JsonPipe} from '@angular/common';

import {CodeBlockComponent} from '../../../ui/code-block/code-block';
import {FormState} from '../../../ui/form-state/form-state';

import {conferenceFormInitialState, ConferenceFormModel} from './conference-form.model';
import {conferenceFormSchema, formDisabled} from './conference-form.schema';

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
            <!-- TODO 19: Render disabled reasons

            Display the disabled reason message to inform users why a field is disabled.

            - Loop through all the disabled reasons of the name field using @for
            - Render out the message of each disabled reason inside a span

            CONGRATULATIONS! This completes the lab on built-in validators and the hidden() helper!
            -->
            @for (reason of conferenceForm().disabledReasons(); track $index) {
              <span>{{ reason.message }}</span>
            }

            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Conference name</mat-label>
              <input matInput [formField]="conferenceForm.name"/>

              <!-- TODO 4: Display Validation Errors for the Name Field

              Now let's show validation errors to users when they enter invalid data!

              - Use @for to loop through the errors array
              - Access errors via: conferenceForm.name().errors()
              - Each error has a 'message' property (from TODO 2)
              - Use <mat-error> to display each error message
              - Track with $index for performance

              Example:
              @for(error of conferenceForm.name().errors(); track $index) {
                <mat-error>{{ error.message }}</mat-error>
              }

              Note: mat-error automatically shows/hides based on field state (touched, dirty).
              Angular Material handles this for you - no manual logic needed!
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
                <!-- TODO 5: Display Validation Errors for Start Date

                Apply the same error display pattern to the start date field.

                Use @for to loop through conferenceForm.date.start().errors()
                and display each error.message in a <mat-error> element.

                Note the nested path: date.start accesses the nested form structure!
                -->

                @for (error of conferenceForm.date.start().errors(); track $index) {
                  <mat-error>{{ error.message }}</mat-error>
                }

              </mat-form-field>

              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>End date</mat-label>
                <input matInput [matDatepicker]="endPicker" [formField]="conferenceForm.date.end"/>
                <mat-datepicker-toggle matIconSuffix [for]="endPicker"></mat-datepicker-toggle>
                <mat-datepicker #endPicker></mat-datepicker>
                <!-- TODO 6: Display Validation Errors for End Date

                Apply the same error display pattern to the end date field.

                Use @for to loop through conferenceForm.date.end().errors()
                and display each error.message in a <mat-error> element.
                -->

                @for (error of conferenceForm.date.end().errors(); track $index) {
                  <mat-error>{{ error.message }}</mat-error>
                }

              </mat-form-field>
            </div>

            <mat-slide-toggle [formField]="conferenceForm.online"
            >Online conference
            </mat-slide-toggle
            >
            <!-- TODO 7: Observe Conditional Field Visibility Setup

              Notice how the template handles conditional visibility for URL and location fields:

              - The template uses @if (!conferenceForm.url().hidden()) to control visibility
              - This checks the hidden state of the url field
              - When URL is hidden, the location field is shown in the @else block

              This approach keeps the template clean - it only checks the .hidden() state
              without knowing the business logic for when fields should be hidden.

              The actual hiding logic will be defined in the schema using the hidden() helper.

              NEXT: Switch to conference-form.schema.ts and implement TODO 8 to add
              the hidden() helper for the URL field
              -->

            @if (!conferenceForm.url().hidden()) {
              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>URL</mat-label>
                <input matInput [formField]="conferenceForm.url"/>
                <!-- TODO 9: Display Validation Errors for URL Field

                  Apply error display to the URL field (shown when event is online).

                  Use @for to loop through conferenceForm.url().errors() and display
                  each error.message in a <mat-error> element.
                  -->
                @for (error of conferenceForm.url().errors(); track $index) {
                  <mat-error>{{ error.message }}</mat-error>
                }
              </mat-form-field>
            } @else {
              <mat-form-field appearance="outline" subscriptSizing="dynamic">
                <mat-label>Location</mat-label>
                <input matInput [formField]="conferenceForm.location"/>
                <!-- TODO 10: Display Validation Errors for Location Field

                  Apply error display to the location field (shown when event is in-person).

                  Use @for to loop through conferenceForm.location().errors() and display
                  each error.message in a <mat-error> element.
                  -->
                @for (error of conferenceForm.location().errors(); track $index) {
                  <mat-error>{{ error.message }}</mat-error>
                }

                <!-- TODO 11: Test the hidden() Functionality in the Browser

                Time to verify that hidden fields work correctly with validation!

                Test steps:
                1. Run the app and open the form
                2. With "Online event" toggle OFF:
                 - The URL field should be hidden (not visible in the UI)
                 - The location field should be visible
                 - Fill in name, dates, and location - form should be valid
                 - Hidden URL field doesn't prevent form validity!
                3. Toggle "Online event" ON:
                 - The URL field should now be visible
                 - The location field should now be visible (in @else block)
                 - URL is required, so form becomes invalid
                 - Fill in URL - form should become valid
                4. Toggle back OFF and observe the fields swap again

                Key insight: Hidden fields are automatically excluded from validation!
                This is cleaner than using \`when\` conditions on each validator.
               -->
              </mat-form-field>
            }

            <mat-form-field appearance="outline" subscriptSizing="dynamic">
              <mat-label>Description</mat-label>
              <textarea matInput rows="3" [formField]="conferenceForm.description"></textarea>
            </mat-form-field>

            <div class="actions">
              <button mat-button type="button" (click)="reset()">Reset</button>
              <!-- TODO 15: Add a disable / enable button

              Add a button to the template that can be used to disable and re-enable the form.

              - The button should call a method named \`toggleDisabled\` when clicked.
              - The button label should be "Toggle disabled".
              - The \`toggleDisabled\` method does not exist yet and will be
              implemented in the next step.
              -->
              <button (click)="toggleDisabled()" mat-button type="button">
                {{ conferenceForm().disabled() ? 'Enable form' : 'Disable form' }}
              </button>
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
        <!-- TODO 12: Compare \`errors()\` vs \`errorSummary\`

        Inspect the left panel in the running app.

        The third card displays \`form.errors()\` and it is currently empty — this is
        similar to what you might be used to from Reactive Forms.

        Signal Forms also provide an \`errorSummary\`, which collects validation errors
        in a summarized way.

        Open the browser and compare:
            - \`errors()\` (form-level errors)
            - \`errorSummary\` (summarized errors across the form)

        Observe the difference and how each one is useful.

        NEXT: switch back to conference-form.schema.ts and continue with TODO 13
        -->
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
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceForm {
  #conferenceFormModel = signal<ConferenceFormModel>(conferenceFormInitialState);

  /* TODO 3: Connect the Form with the Validation Schema

  Let's add validation by connecting your schema!

  Steps:
  1. The form() function accepts two arguments:
     - First: the model signal (already done: this.#conferenceFormModel)
     - Second: the schema function (add: conferenceSchema)
  2. Update the line to: form(this.#conferenceFormModel, conferenceSchema)
  3. Import conferenceSchema from './conference-form.schema'

  This connects all the validators you defined in the schema to your form.
  The form will now validate based on the rules you set up in TODOs 1-2!
  */
  conferenceForm = form(this.#conferenceFormModel, conferenceFormSchema);

  reset() {
    this.conferenceForm().reset(conferenceFormInitialState);
  }

  /* TODO 16: Implement `toggleDisabled`

  Implement the `toggleDisabled` method with the following functionality:

  - Toggle the value of the exported `formDisabled` signal.
  - The change should immediately enable or disable the form
    fields that are wired to this signal.
  */
  toggleDisabled() {
    formDisabled.update(v => !v);
  }

  /* TODO 17: Observe the disabled state behavior

  Open the application in the browser and try using the
  disable / enable button.

  You’ll notice that:
  - The `conferenceName` field is correctly disabled.
  - All the other fields are not disabled.

  This happens because only a single field is disabled,
  not the entire form.

  NEXT: Go back to `conference-form.schema.ts` and continue with TODO 18
  */
}
