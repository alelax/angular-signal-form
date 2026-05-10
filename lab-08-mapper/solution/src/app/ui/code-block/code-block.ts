import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Highlight } from 'ngx-highlightjs';

@Component({
  selector: 'sfw-code-block',
  template: `
    @let codeBlockTitle = title();

    <mat-card>
      @if (codeBlockTitle) {
      <mat-card-header>
        <mat-card-title
          >{{ codeBlockTitle }}
          @if (code()) {
          <span class="code">{{ code() }}</span>
          }
        </mat-card-title>
      </mat-card-header>
      }
      <mat-card-content>
        <pre><code [highlight]="json()" language="json"></code></pre>
      </mat-card-content>
    </mat-card>
  `,
  styleUrl: './code-block.scss',
  imports: [Highlight, MatCard, MatCardContent, MatCardHeader, MatCardTitle],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeBlockComponent {
  json = input.required<string>();
  title = input<string | undefined>();
  code = input<string>();
}
