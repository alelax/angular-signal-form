import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHighlightOptions } from 'ngx-highlightjs';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
    /* TODO 3: Enable component input binding for automatic route parameter injection

    You added the parameterized route in TODO 1 and navigation in TODO 2.
    Now enable Angular's feature that automatically passes route parameters to component inputs!

    The traditional approach (before Angular 16):
    To access route parameters, you had to:
    1. Inject ActivatedRoute service
    2. Subscribe to route.params or route.paramMap
    3. Extract the parameter value
    4. Handle the subscription lifecycle
    5. Clean up on component destroy

    Example (old way):
    constructor() {
      const route = inject(ActivatedRoute);
      route.params.subscribe(params => {
        this.conferenceId = params['conferenceId'];
      });
    }

    The modern approach (Angular 16+):
    With withComponentInputBinding(), route parameters automatically become component inputs!
    - Route parameter :conferenceId → Component input conferenceId
    - No service injection needed
    - No manual subscriptions
    - No cleanup required
    - Cleaner, more declarative code

    Example (new way):
    conferenceId = input<string>(); // Automatically populated!

    How withComponentInputBinding works:
    1. User navigates to /conference/form/42
    2. Router matches route with :conferenceId parameter
    3. Router extracts conferenceId = "42"
    4. Router looks for conferenceId input on the component
    5. Router automatically sets input value to "42"
    6. Component receives the value reactively

    Your task:
    Enable this feature by passing withComponentInputBinding() to provideRouter.

    Implementation:
    provideRouter(routes, withComponentInputBinding())

    Breaking this down:
    - provideRouter(): Sets up Angular Router
    - routes: The application route configuration
    - withComponentInputBinding(): Router feature that enables automatic input binding
      - Makes route parameters available as component inputs
      - Also works with query parameters and data
      - Modern, signal-friendly approach

    Benefits of this approach:
    ✓ Less boilerplate: No ActivatedRoute injection
    ✓ Declarative: Input clearly shows what route data is needed
    ✓ Type-safe: TypeScript validates input types
    ✓ Testable: Easy to test by setting input values
    ✓ Reactive: Works seamlessly with signals
    ✓ Clean: No subscription management

    What happens next (TODO 4):
    In ConferenceForm component, you'll add:
    conferenceId = input<string>();

    The router will automatically populate this with the route parameter value!

    NEXT: Switch to conference-form.ts and continue with TODO 4 to add the conferenceId input
   */
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    provideHighlightOptions({
      coreLibraryLoader: () => import('highlight.js/lib/core'),
      languages: {
        json: () => import('highlight.js/lib/languages/json'),
      },
      themePath: 'highlightjs-themes/github.css',
    }),
    { provide: MAT_DATE_LOCALE, useValue: 'de-CH' },
  ],
};
