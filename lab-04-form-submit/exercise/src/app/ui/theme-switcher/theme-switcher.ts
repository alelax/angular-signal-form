import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ThemeManager } from '../../core/theme-manager';

@Component({
  selector: 'sfw-theme-switcher',
  template: ` <div class="thumb"></div> `,
  styleUrl: 'theme-switcher.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.light]': 'themeManager.isLight()',
    '[class.dark]': '!themeManager.isLight()',
    '(click)': 'toggleTheme()',
  },
})
export class ThemeSwitcherComponent {
  themeManager = inject(ThemeManager);

  toggleTheme() {
    this.themeManager.toggleTheme();
  }
}
