import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { MatMiniFabButton } from '@angular/material/button';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MapReadonly } from '../../../ui/map-readonly/map-readonly';
import { ConferenceApi } from '../conference-api';

@Component({
  selector: 'sfw-conference-list',
  imports: [CommonModule, RouterLink, MatIconModule, MatCardModule, MapReadonly, MatMiniFabButton],
  template: `
    <section class="conferences" aria-labelledby="conferencesHeading">
      <header class="conferences__header">
        <h1 id="conferencesHeading">Upcoming conferences</h1>
      </header>

      @if (conferencesResource.isLoading()) {
      <p class="status" role="status" aria-live="polite">Loading conferences…</p>
      } @else if (conferencesResource.error()) {
      <p class="status status--error" role="alert">{{ conferencesResource.error() }}</p>
      } @else { @if (conferencesResource.value().length === 0) {
      <p class="status" role="status">
        No conferences yet. Be the first to <a routerLink="/conference/form">create one</a>.
      </p>
      } @else {
      <div class="grid">
        @for (conference of conferencesResource.value(); track conference.name) {
        <mat-card class="card">
          @if (!conference.online) {
          <sfw-map-readonly class="card__media" [query]="conference.location" />
          } @else {
          <div class="card__media online-media" role="img" aria-label="Online event">
            <span class="material-icons" aria-hidden="true">wifi</span>
          </div>
          }
          <mat-card-header>
            <mat-card-title>
              <div class="card__title__and__subtitle">
                <h2 class="card__title">{{ conference.name }}</h2>
                <span class="card__subtitle">
                  {{ conference.date.start | date : 'dd.MM.yyyy' }} -
                  {{ conference.date.end | date : 'dd.MM.yyyy' }}
                </span>
              </div>
              @if (conference.id) {
              <!-- TODO 2: Add an edit button that navigates to the form with the conference id

              You added the parameterized route in TODO 1. Now let's add UI to navigate to it!

              The scenario:
              Each conference card in the list should have an "Edit" button.
              Clicking it navigates to the form pre-filled with that conference's data.
              The URL should be: /conference/form/:conferenceId (e.g., /conference/form/42)

              Angular's routerLink directive:
              routerLink provides declarative navigation in templates:
              - String syntax: routerLink="/path" for static routes
              - Array syntax: [routerLink]="['/path', param]" for dynamic routes
              - Automatically generates href attributes
              - Handles navigation when clicked
              - Updates browser history

              Why use array syntax?
              - Dynamic route parameters: ['/conference/form', conference.id]
              - Type-safe: TypeScript can validate the values
              - Flexible: Easy to add multiple parameters
              - Readable: Clear structure of path segments

              Your task:
              Add an edit button that navigates to the form route with the conference id.

              Implementation:
              <a
                matMiniFab
                [routerLink]="['/conference/form', conference.id]"
                aria-label="Edit conference {{ conference.name }}"
              >
                <span class="material-icons" aria-hidden="true">edit</span>
              </a>

              Breaking this down:
              - <a>: Anchor tag for semantic navigation
              - matMiniFab: Material Design mini FAB button style
              - [routerLink]="['/conference/form', conference.id]": Dynamic navigation
                - Property binding with []
                - Array with path segments
                - '/conference/form': Base path
                - conference.id: Dynamic parameter value
                - Result: /conference/form/1, /conference/form/2, etc.
              - aria-label: Accessibility label for screen readers
              - {{ conference.name }}: Dynamic part of label
              - <span class="material-icons">edit</span>: Edit icon

              How the navigation works:
              1. User clicks the edit button
              2. routerLink constructs URL: /conference/form/42
              3. Angular Router matches the route from TODO 1
              4. Loads ConferenceForm component
              5. Component reads conferenceId parameter (TODO 4)
              6. Component loads conference data (TODO 5)
              7. Form displays with pre-filled data

              Why Material mini FAB?
              - Compact: Doesn't dominate the card
              - Recognizable: Standard edit button style
              - Accessible: Works with keyboard and screen readers
              - Touch-friendly: Good target size for mobile

              The @if (conference.id) condition:
              - Only shows edit button if conference has an ID
              - New conferences (before save) might not have IDs yet
              - Prevents navigation to invalid routes

              NEXT: Switch to app.config.ts and continue with TODO 3 to enable route parameters as component inputs
              -->
              <a
                matMiniFab
                [routerLink]="['/conference/form', conference.id]"
                aria-label="Edit conference {{ conference.name }}"
              >
                <span class="material-icons" aria-hidden="true">edit</span>
              </a>

              }
            </mat-card-title>
          </mat-card-header>
          <mat-card-content class="card__content">
            <p class="card__meta">
              <span class="material-icons" aria-hidden="true">location_on</span>
              @if (conference.online) {
              <span class="badge" aria-label="Online conference">Online</span>
              } @else {
              <span class="badge">{{ conference.location }}</span>
              }
            </p>
            <p class="card__desc">{{ conference.description }}</p>

            @if (conference.schedule.length > 0) {
            <div class="schedule">
              <h3 class="schedule__heading">Schedule</h3>
              <ul class="schedule__list">
                @for (item of conference.schedule; track $index) {
                <li class="schedule__item">
                  <span
                    class="schedule__time"
                    aria-label="From {{ item.startTime }} to {{ item.endTime }}"
                  >
                    {{ item.startTime }}–{{ item.endTime }}
                  </span>
                  <div class="schedule__info">
                    <span class="schedule__title">{{ item.title }}</span>
                    @if (item.description) {
                    <span class="schedule__desc">{{ item.description }}</span>
                    }
                  </div>
                </li>
                }
              </ul>
            </div>
            }
          </mat-card-content>
        </mat-card>
        }
      </div>
      } }
    </section>
  `,
  styleUrl: './conference-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConferenceList {
  #api = inject(ConferenceApi);
  conferencesResource = rxResource({
    stream: () => this.#api.loadConferences(),
    defaultValue: [],
  });
}
