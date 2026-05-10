import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormField, FieldTree } from '@angular/forms/signals';
import { MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatError, MatFormField, MatInput, MatLabel } from '@angular/material/input';

import { ScheduleFormModel } from './schedule-form.model';

@Component({
  selector: 'sfw-schedule-form',
  template: `
    @let scheduleItem = schedule();

    <fieldset>
      <div class="row">
        <mat-form-field appearance="outline" class="ef-field" subscriptSizing="dynamic">
          <mat-label>Start time</mat-label>
          <input [formField]="scheduleItem.startTime" matInput />
          @for (error of scheduleItem.startTime().errors(); track $index) {
          <mat-error style="display: block">{{ error.message }}</mat-error>
          }
        </mat-form-field>
        <mat-form-field appearance="outline" class="ef-field" subscriptSizing="dynamic">
          <mat-label>End time</mat-label>
          <input [formField]="scheduleItem.endTime" matInput />
          @for (error of scheduleItem.endTime().errors(); track $index) {
          <mat-error style="display: block">{{ error.message }}</mat-error>
          }
        </mat-form-field>

        <div class="btn-row">
          <button
            type="button"
            matFab
            aria-label="Delete"
            [disabled]="!removable()"
            (click)="removeSchedule.emit()"
          >
            <mat-icon>remove</mat-icon>
          </button>
          <button type="button" matFab aria-label="Add" (click)="addSchedule.emit()">
            <mat-icon>add</mat-icon>
          </button>
        </div>
      </div>

      <mat-form-field appearance="outline" class="ef-field" subscriptSizing="dynamic">
        <mat-label>Title</mat-label>
        <input [formField]="scheduleItem.title" matInput />
        @for (error of scheduleItem.title().errors(); track $index) {
        <mat-error style="display: block">{{ error.message }}</mat-error>
        }
      </mat-form-field>

      <mat-form-field appearance="outline" class="ef-field" subscriptSizing="dynamic">
        <mat-label>Description</mat-label>
        <textarea matInput rows="3" [formField]="scheduleItem.description"></textarea>
      </mat-form-field>
    </fieldset>
  `,
  styleUrl: './schedule-form.scss',
  imports: [MatFormField, MatInput, MatLabel, FormField, MatError, MatFabButton, MatIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScheduleForm {
  schedule = input.required<FieldTree<ScheduleFormModel>>();

  removable = input(false);

  addSchedule = output<void>();

  removeSchedule = output<void>();
}
