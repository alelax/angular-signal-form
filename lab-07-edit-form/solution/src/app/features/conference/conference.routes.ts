import { Routes } from '@angular/router';

export const conferenceRoutes: Routes = [
  {
    path: 'form',
    loadComponent: () => import('./form/conference-form').then((c) => c.ConferenceForm),
  },
  /* TODO 1: Add a form route that accepts a conferenceId parameter for editing existing conferences

  Welcome to Lab 08 - Edit Form!

  In previous labs, you built a form to CREATE new conferences. But real-world applications
  also need to EDIT existing data! This lab teaches you how to:
  - Use the same form component for both create and edit operations
  - Load existing data from a backend API
  - Pre-populate form fields with loaded data
  - Handle route parameters to identify which item to edit
  - Update vs create logic based on whether an ID is present

  The scenario:
  Users can click an "Edit" button next to any conference in the list.
  The app should navigate to the form, load that conference's data, and allow editing.
  After editing, the form should UPDATE the existing conference instead of creating a new one.

  Why reuse the same form component?
  - DRY principle: Don't duplicate form validation, UI, and logic
  - Consistency: Same look and feel for create and edit
  - Maintainability: Changes apply to both operations
  - Efficiency: One component serves two purposes

  Angular routing with parameters:
  Route parameters allow dynamic values in URLs:
  - /form → Create mode (no ID)
  - /form/123 → Edit mode (conference ID = 123)
  - :conferenceId is a route parameter placeholder
  - The component can read this parameter to determine behavior

  Your task:
  Add a new route that accepts a conferenceId parameter and loads the same ConferenceForm component.

  Implementation:
  {
    path: 'form/:conferenceId',
    loadComponent: () => import('./form/conference-form').then((c) => c.ConferenceForm),
  }

  Breaking this down:
  - path: 'form/:conferenceId': Route pattern with parameter
    - form: Base path segment
    - :conferenceId: Parameter that captures the conference ID
    - Example URLs: /form/1, /form/42, /form/abc123
  - loadComponent: Same lazy-loading as the create route
  - ConferenceForm: Same component for both create and edit

  How the component will determine mode:
  - If conferenceId is present → Edit mode (load data)
  - If conferenceId is absent → Create mode (empty form)
  - You'll implement this logic in TODO 4-6

  Route order matters:
  - Place this route AFTER the base /form route
  - Angular matches routes in order
  - More specific routes should come before general ones
  - But /form (exact) is more specific than /form/:conferenceId

  NEXT: Switch to conference-list.ts and continue with TODO 2 to add the edit button
  */
  {
    path: 'form/:conferenceId',
    loadComponent: () => import('./form/conference-form').then((c) => c.ConferenceForm),
  },
  {
    path: 'list',
    loadComponent: () => import('./list/conference-list').then((c) => c.ConferenceList),
  },
  {
    path: '',
    redirectTo: 'form',
    pathMatch: 'full',
  },
];
