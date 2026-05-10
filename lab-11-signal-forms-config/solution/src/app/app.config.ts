import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { MAT_DATE_LOCALE, provideNativeDateAdapter } from '@angular/material/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideHighlightOptions } from 'ngx-highlightjs';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';
import { provideSignalFormsConfig } from '@angular/forms/signals';
import { NG_STATUS_CLASSES } from '@angular/forms/signals/compat';

export const appConfig: ApplicationConfig = {
  providers: [
    /* TODO 4: Enable status classes using provideSignalFormsConfig

    You discovered in TODO 3 that Signal Forms doesn't add status classes by default.
    Now let's enable them using global configuration!

    Signal Forms provides provideSignalFormsConfig() to configure global settings.
    The classes option lets you specify which CSS classes to add to form elements.

    NG_STATUS_CLASSES is a pre-built configuration that adds the standard Angular classes:
    - ng-valid / ng-invalid
    - ng-touched / ng-untouched
    - ng-dirty / ng-pristine
    - ng-pending

    Your task:
    Add provideSignalFormsConfig to the providers array with NG_STATUS_CLASSES.

    Implementation:
    provideSignalFormsConfig({
      classes: NG_STATUS_CLASSES
    }),

    Note: NG_STATUS_CLASSES is imported from '@angular/forms/signals/compat'
    This makes Signal Forms behave like Reactive Forms regarding status classes.

    NEXT: Continue with TODO 5 to verify the classes are now applied.
    */

    /* TODO 5: Verify the standard status classes are now applied

    You added NG_STATUS_CLASSES in TODO 4. Let's verify it works!

    Test it:
    1. Run the application: npm start
    2. Open the conference form
    3. Tab through the conference name field without entering a value
    4. The input border should now turn RED (invalid + touched)!
    5. Open browser DevTools and inspect the input element
    6. You should see classes like: ng-invalid, ng-touched, ng-untouched, etc.

    What's happening:
    - provideSignalFormsConfig applies to ALL forms in your application
    - NG_STATUS_CLASSES adds the standard Angular status classes
    - Your CSS styles now match because .ng-invalid.ng-touched exists!

    This is great for compatibility with existing CSS and component libraries.
    But what if you want CUSTOM class names for your design system?

    NEXT: Continue with TODO 6 to create custom status classes.
    */

    /* TODO 6: Create custom status classes for your design system

    You verified NG_STATUS_CLASSES works in TODO 5. But what if your design system
    uses different class names? Signal Forms lets you define CUSTOM classes!

    The classes configuration accepts an object where:
    - Keys are the CSS class names to apply
    - Values are functions that return true/false based on field state

    Each function receives a context object with:
    - state: A signal containing the field's validation state (valid, invalid, touched, dirty, etc.)

    Check conference-form.scss - there's an alternative style using custom prefixes:
    - .conference-style-ng-invalid.conference-style-ng-touched (orange border)
    - .conference-style-ng-invalid.conference-style-ng-dirty (orange background)

    Your task:
    Replace NG_STATUS_CLASSES with custom class mappings.

    Implementation:
    provideSignalFormsConfig({
      classes: {
        'conference-style-ng-invalid': ({state}) => state().invalid(),
        'conference-style-ng-touched': ({state}) => state().touched(),
        'conference-style-ng-dirty': ({state}) => state().dirty(),
      }
    }),

    Note: You can define ANY class names and ANY conditions. This gives you full
    control over how form state is reflected in the DOM.

    NEXT: Continue with TODO 7 to test your custom classes.
    */

    /* TODO 7: Verify your custom status classes are applied

    You configured custom classes in TODO 6. Let's see them in action!

    Test the custom styling:
    1. Run the application: npm start
    2. Open the conference form
    3. Tab through the conference name field without entering a value
    4. The input should now have an ORANGE border (not red!)
    5. Type something then delete it - notice the orange background appears (dirty state)
    6. Open browser DevTools and inspect the input element
    7. You should see: conference-style-ng-invalid, conference-style-ng-touched, etc.

    Compare with standard classes:
    - NG_STATUS_CLASSES: Uses ng-invalid, ng-touched (red border in our CSS)
    - Custom classes: Uses conference-style-ng-* (orange border/background in our CSS)

    CONGRATULATIONS! You've mastered Signal Forms configuration!

    Key takeaways:
    - Signal Forms doesn't add status classes by default (unlike Reactive Forms)
    - Use provideSignalFormsConfig() to configure global settings
    - NG_STATUS_CLASSES provides standard Angular-compatible classes
    - Custom classes let you integrate with any design system
    - Configuration applies to ALL forms in your application
    */
    provideSignalFormsConfig({
      classes: {
        'conference-style-ng-invalid': ({ state }) => state().invalid(),
        'conference-style-ng-touched': ({ state }) => state().touched(),
        'conference-style-ng-dirty': ({ state }) => state().dirty(),
      },
    }),
    provideBrowserGlobalErrorListeners(),
    provideNativeDateAdapter(),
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
