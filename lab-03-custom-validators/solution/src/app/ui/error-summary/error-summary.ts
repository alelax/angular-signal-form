import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';

export interface ErrorSummary {
  kind: string;
  message?: string;
}

@Component({
  selector: 'sfw-error-summary',
  template: `
    @let errors = errorSummary(); @if (errors?.length) {
    <mat-card appearance="outlined">
      <mat-card-header>
        <mat-card-title>Error Summary</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <ul>
          @for (error of errors; track $index) { @if (error.message) {
          <li>{{ error.message }}</li>
          } }
        </ul>
      </mat-card-content>
    </mat-card>

    }
  `,
  styleUrl: './error-summary.scss',
  imports: [MatCard, MatCardHeader, MatCardTitle, MatCardContent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ErrorSummaryComponent {
  errorSummary = input<ErrorSummary[]>();
}
