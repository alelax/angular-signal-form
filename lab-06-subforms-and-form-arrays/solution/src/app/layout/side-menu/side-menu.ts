import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'sfw-side-menu',
  template: `
    <aside>
      <a
        mat-icon-button
        routerLink="conference/form"
        routerLinkActive="active"
        #rlaForm="routerLinkActive"
      >
        <mat-icon [fontIcon]="rlaForm.isActive ? 'add' : 'add_outline'"></mat-icon>
      </a>

      <a
        mat-icon-button
        routerLink="conference/list"
        routerLinkActive="active"
        #rlaList="routerLinkActive"
      >
        <mat-icon [fontIcon]="rlaList.isActive ? 'list' : 'list_outline'"></mat-icon>
      </a>
      <a
        mat-icon-button
        href="https://github.com/angular-experts-io/signal-forms-workshop/tree/main/07-lab-subforms-and-form-arrays/solution"
        target="_blank"
        aria-label="View source on GitHub"
      >
        <mat-icon fontIcon="commit"></mat-icon>
      </a>
    </aside>
  `,
  styleUrl: './side-menu.scss',
  imports: [MatIcon, RouterLink, MatIconButton, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideMenu {}
