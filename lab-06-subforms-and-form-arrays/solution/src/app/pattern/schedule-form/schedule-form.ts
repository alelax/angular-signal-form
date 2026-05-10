import {ChangeDetectionStrategy, Component, input, output} from '@angular/core';
import {MatError, MatFormField, MatInput, MatLabel} from '@angular/material/input';
import {FieldTree, FormField} from '@angular/forms/signals';

import {ScheduleFormModel} from './schedule-form.model';
import {MatIcon} from '@angular/material/icon';
import {MatFabButton} from '@angular/material/button';

@Component({
  selector: 'sfw-schedule-form',
  template: `
    <!-- TODO 3: Extract the schedule into a local template variable for cleaner template code

    Your task:
    Create a local variable named scheduleItem that holds the FieldTree.

    Implementation:
    @let scheduleItem = schedule();
    -->
    @let scheduleItem = schedule();

    <fieldset>
      <div class="row">
        <mat-form-field appearance="outline" class="ef-field" subscriptSizing="dynamic">
          <mat-label>Start time</mat-label>

          <!-- TODO 4: Bind the input field to the start time using Signal Forms directives

          Your task:
          Bind the input element to the startTime field from the schedule item.

          Implementation:
          <input [formField]="scheduleItem.startTime" matInput />
          -->
          <input [formField]="scheduleItem.startTime" matInput />

          <!-- TODO 5: Render validation errors for the start time field

          Every FieldTree provides an errors() method that returns a signal containing
          all validation errors for that field. Each error has:
          - kind: The error type identifier (e.g., 'required', 'minLength')
          - message: User-friendly error message to display

          Your task:
          Loop through the startTime field's errors and display each message.

          Implementation:
          @for (error of scheduleItem.startTime().errors(); track $index) {
            <mat-error style="display: block">{{ error.message }}</mat-error>
          }
          -->
          @for (error of scheduleItem.startTime().errors(); track $index) {
            <mat-error style="display: block">{{ error.message }}</mat-error>
          }
        </mat-form-field>
        <mat-form-field appearance="outline" class="ef-field" subscriptSizing="dynamic">
          <mat-label>End time</mat-label>
          <!-- TODO 6: Bind the input field to the end time

          Apply the same pattern from TODO 4 to bind the end time field.

          Implementation:
          <input [formField]="scheduleItem.endTime" matInput />

          This follows the exact same pattern as startTime - the formField directive
          handles all the binding, events, and updates automatically.
          -->
          <input [formField]="scheduleItem.endTime" matInput />

          <!-- TODO 7: Render validation errors for the end time

          Apply the same pattern from TODO 5 to display end time errors.

          Implementation:
          @for (error of scheduleItem.endTime().errors(); track $index) {
            <mat-error style="display: block">{{ error.message }}</mat-error>
          }

          The pattern is consistent across all fields - loop through errors and display messages.
          -->
          @for (error of scheduleItem.endTime().errors(); track $index) {
            <mat-error style="display: block">{{ error.message }}</mat-error>
          }
        </mat-form-field>

        <div class="btn-row">
          <!-- TODO 13: Emit the removeSchedule output when the remove button is clicked

          You created the removeSchedule output in TODO 12. Now let's wire it to the button!
          Angular outputs provide an emit() method to send events to the parent.
          When called, it triggers any event handlers the parent bound to this output.

          Implementation:
          <button
            type="button"
            matFab
            aria-label="Delete"
            [disabled]="!removable()"
            (click)="removeSchedule.emit()"
          >
            <mat-icon>remove</mat-icon>
          </button>
          -->
          <button
            type="button"
            matFab
            aria-label="Delete"
            [disabled]="!removable()"
            (click)="removeSchedule.emit()"
          >
            <mat-icon>remove</mat-icon>
          </button>

          <!-- TODO 14: Emit the addSchedule output when the add button is clicked

          Apply the same emit pattern from TODO 13 to the add button!

          Implementation:
          <button type="button" matFab aria-label="Add" (click)="addSchedule.emit()">
            <mat-icon>add</mat-icon>
          </button>

          NEXT: Switch to conference-form.ts and continue with TODO 15 to integrate this
          subform component into the main conference form
          -->
          <button type="button" matFab aria-label="Add" (click)="addSchedule.emit()">
            <mat-icon>add</mat-icon>
          </button>
        </div>
      </div>

      <mat-form-field appearance="outline" class="ef-field" subscriptSizing="dynamic">
        <mat-label>Title</mat-label>
        <!-- TODO 8: Bind the input field to the title

        Apply the same formField binding pattern to the title field.

        Implementation:
        <input [formField]="scheduleItem.title" matInput />

        The title is a text input just like start/end times - same binding approach.
        -->
        <input [formField]="scheduleItem.title" matInput />
        <!-- TODO 9: Render validation errors for the title property

        Display validation errors for the title field using the established pattern.

        Implementation:
        @for (error of scheduleItem.title().errors(); track $index) {
          <mat-error style="display: block">{{ error.message }}</mat-error>
        }

        Title will have validators applied in TODO 21 (required, min/max length, etc.).
        -->
        @for (error of scheduleItem.title().errors(); track $index) {
          <mat-error style="display: block">{{ error.message }}</mat-error>
        }
      </mat-form-field>

      <mat-form-field appearance="outline" class="ef-field" subscriptSizing="dynamic">
        <mat-label>Description</mat-label>
        <!-- TODO 10: Bind the input description field

        Apply the formField binding to the description textarea.

        Implementation:
        <textarea matInput rows="3" [formField]="scheduleItem.description"></textarea>

        Note: formField works with any form control element - input, textarea, select, etc.
        The binding mechanism is the same regardless of the element type.
        -->
        <textarea matInput rows="3" [formField]="scheduleItem.description"></textarea>
      </mat-form-field>
    </fieldset>
  `,
  styleUrl: './schedule-form.scss',
  imports: [MatFormField, MatInput, MatLabel, FormField, MatError, MatIcon, MatFabButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScheduleForm {
  /* TODO 2: Add a required input for the schedule field to create a reusable subform component

  Your task:
  Create a required input that accepts a FieldTree for a Schedule item.

  Implementation:
  schedule = input.required<FieldTree<ScheduleFormModel>>();

  NEXT: Continue with TODO 3 to extract the schedule into a template variable
  */
  schedule = input.required<FieldTree<ScheduleFormModel>>();

  removable = input(false);

  /* TODO 11: Add an output to emit schedule item creation for parent-child communication

  You've built the subform template with all field bindings (TODO 3-10).
  Now let's enable communication from child (ScheduleForm) to parent (ConferenceForm)!

  Who should control array operations (add/remove)?
  - NOT the child - it doesn't know about the array
  - YES the parent - it owns and manages the array

  So how does the child tell the parent "user wants to add a new item"?
  Through component outputs!

  Your task:
  Create an output named addSchedule that emits when user clicks the "add" button.

  Implementation:
  addSchedule = output<void>();
  */
  addSchedule = output<void>();

  /* TODO 12: Add an output to emit schedule item removal for parent notification

  You created the addSchedule output in TODO 11. Now create a similar output
  for removing schedule items!

  Your task:
  Create an output named removeSchedule that emits when user clicks the remove button.

  Implementation:
  removeSchedule = output<void>();

  NEXT: Continue with TODO 13 in the template to wire up the remove button
  */
  removeSchedule = output<void>();
}
