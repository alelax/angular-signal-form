import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { FieldTree } from '@angular/forms/signals';

@Component({
  selector: 'sfw-form-state',
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>Form state</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="grid">
          <!-- TODO 17: Extract the Form State in the Template

          Create a template variable to access the form state.

          - Use @let to create a template variable named formState
          - Call form() to read the signal input value (returns FieldTree)
          - Call it again () to extract the form state from FieldTree
          - Final syntax: @let formState = form()()

          Why the double call? The input is a signal (call once), and FieldTree
          is also callable (call twice) to get the actual form state!

          (Yes, this "()()" looks funny - some call it the "swollen eyes operator" 😉)
          -->
          @let formState = form()();

          <div class="form-state-item">
            <strong>Valid</strong>
            <!-- TODO 18: Display the Form Validity State

            Display whether the form is valid (all validations pass).

            - Use interpolation {{ }}
            - Access formState.valid() - this is a signal, so call it with ()
            - Wrap in <span class="code"> for styling

            This will show true/false based on form validation state.
            -->
            <span class="code">{{ formState.valid() }}</span>
          </div>
          <div class="form-state-item">
            <strong>Dirty</strong>
            <!-- TODO 19: Display the Form Dirty State

            Display whether the form has been modified (dirty) or not (pristine).

            - Use interpolation {{ }}
            - Access formState.dirty() - call it with () to read the signal
            - Wrap in <span class="code"> for styling

            Dirty = user has made changes. Pristine = unchanged since initialization.
            -->
            <span class="code">{{ formState.dirty() }}</span>
          </div>
          <div class="form-state-item">
            <strong>Disabled</strong>
            <!-- TODO 20: Display the Form Disabled State

            Display whether the form is disabled or enabled.

            - Use interpolation {{ }}
            - Access formState.disabled() - call it with () to read the signal
            - Wrap in <span class="code"> for styling
            -->
            <span class="code">{{ formState.disabled() }}</span>
          </div>
          <div class="form-state-item">
            <strong>Touched</strong>
            <!-- TODO 21: Display the Form Touched State

            Display whether any field has been focused and blurred (touched).

            - Use interpolation {{ }}
            - Access formState.touched() - call it with () to read the signal
            - Wrap in <span class="code"> for styling

            Touched = user has interacted with at least one field.

            NEXT: Return to conference-form.ts and continue with TODO 22
            -->
            <span class="code">{{ formState.touched() }}</span>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styleUrl: './form-state.scss',
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormState {
  /* TODO 16: Inspect the Form Input and Its Type

  This component receives a form as a required signal input.

  - The input is defined using Angular's new input.required() syntax
  - The type is FieldTree<unknown> from '@angular/forms/signals'
  - FieldTree represents the entire form structure including all fields

  In the next steps, you'll extract and use this form data in the template.
  */
  form = input.required<FieldTree<unknown>>();
}
