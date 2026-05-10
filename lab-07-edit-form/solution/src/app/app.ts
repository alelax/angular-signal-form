import { Component } from '@angular/core';

import { Layout } from './layout/layout';

@Component({
  selector: 'app-root',
  imports: [Layout],
  template: `<sfw-layout />`,
})
export class App {}
