import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';

export interface Errors {
  kind: string;
  message?: string;
}

@Component({
  selector: 'sfw-errors',
  template: `
    @let errorMessages = errors(); @if (errorMessages?.length) {
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Ouups...</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <ul>
          @for (error of errorMessages; track $index) { @if (error.message) {
          <li>{{ error.message }}</li>
          } }
        </ul>
      </mat-card-content>
    </mat-card>
    }
  `,
  styleUrl: './errors.scss',
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorSummaryComponent {
  errors = input<Errors[]>();
}
