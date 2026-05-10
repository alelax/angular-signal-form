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
          @let formState = form()();

          <div
            class="form-state-item"
            [class.is-true]="formState.valid()"
            [class.is-false]="!formState.valid()"
          >
            <strong>Valid</strong>
            <span
              class="code"
              [class.is-true]="formState.valid()"
              [class.is-false]="!formState.valid()"
              >{{ formState.valid() }}</span
            >
          </div>
          <div
            class="form-state-item"
            [class.is-true]="formState.dirty()"
            [class.is-false]="!formState.dirty()"
          >
            <strong>Dirty</strong>
            <span
              class="code"
              [class.is-true]="formState.dirty()"
              [class.is-false]="!formState.dirty()"
              >{{ formState.dirty() }}</span
            >
          </div>
          <div
            class="form-state-item"
            [class.is-true]="formState.disabled()"
            [class.is-false]="!formState.disabled()"
          >
            <strong>Disabled</strong>
            <span
              class="code"
              [class.is-true]="formState.disabled()"
              [class.is-false]="!formState.disabled()"
              >{{ formState.disabled() }}</span
            >
          </div>
          <div
            class="form-state-item"
            [class.is-true]="formState.touched()"
            [class.is-false]="!formState.touched()"
          >
            <strong>Touched</strong>
            <span
              class="code"
              [class.is-true]="formState.touched()"
              [class.is-false]="!formState.touched()"
              >{{ formState.touched() }}</span
            >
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
  form = input.required<FieldTree<unknown>>();
}
