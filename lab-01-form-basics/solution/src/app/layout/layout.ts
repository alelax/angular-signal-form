import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Header } from './header/header';
import { SideMenu } from './side-menu/side-menu';

@Component({
  selector: 'sfw-layout',
  template: `
    <sfw-header />
    <div class="container">
      <sfw-side-menu />
      <main>
        <router-outlet />
      </main>
    </div>
  `,
  styleUrl: './layout.scss',
  imports: [Header, RouterOutlet, SideMenu],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Layout {}
