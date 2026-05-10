import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ThemeSwitcherComponent } from '../../ui/theme-switcher/theme-switcher';

@Component({
  selector: 'sfw-header',
  template: `
    <header>
      <div class="header-left">
        <img alt="logo" src="angular-logo.webp" />
        <span class="title">Signal Forms Workshop</span>
      </div>

      <div class="header-right">
        <sfw-theme-switcher />
      </div>
    </header>
  `,
  styleUrl: './header.scss',
  imports: [ThemeSwitcherComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {}
