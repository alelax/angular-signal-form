import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  effect,
  inject,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
  MatAutocompleteTrigger,
} from '@angular/material/autocomplete';
import { MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';
import { FormValueControl } from '@angular/forms/signals';

import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { firstValueFrom, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, switchMap, tap } from 'rxjs/operators';

import * as L from 'leaflet';
import { LocationLookup, NominatimSearchResult } from './location-lookup';

L.Icon.Default.mergeOptions({
  iconUrl: 'leaflet/markers/marker-icon.png',
  iconRetinaUrl: 'leaflet/markers/marker-icon-2x.png',
  shadowUrl: 'leaflet/markers/marker-shadow.png',
});

type LocationValue = {
  address: string;
  lat: number;
  lng: number;
};

@Component({
  selector: 'sfw-location-picker',
  templateUrl: './location-picker.html',
  styleUrl: './location-picker.scss',
  imports: [
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
    MatOptionModule,
    MatIconModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})

/* TODO 4: Implement the FormValueControl interface for Signal Forms integration

You tried to wire the location picker to a form field in TODO 3, and saw an error.
Now let's fix it by implementing the FormValueControl interface!

The FormValueControl<T> interface tells Signal Forms how to communicate with your component:
- It requires a `value` property that Signal Forms can read and write
- The generic type T specifies the type of value (string for our address)

Why FormValueControl?
- Signal Forms needs a consistent way to get/set values on any component
- The interface provides a contract: "this component has a value model"
- Without it, Signal Forms doesn't know how to read or update your component

Your task:
Add "implements FormValueControl<string>" to the class declaration.

Implementation:
export class LocationComponent implements FormValueControl<string> {

Note: After adding this, TypeScript will show an error because we haven't
provided the required `value` model yet. That's the next step!

NEXT: Continue with TODO 5 to provide the value model.
*/
export class LocationComponent implements FormValueControl<string> {
  #locationService = inject(LocationLookup);

  autoTrigger = viewChild.required(MatAutocompleteTrigger);
  mapEl = viewChild.required<ElementRef<HTMLDivElement>>('mapEl');
  addressInput = viewChild.required<ElementRef<HTMLInputElement>>('addressInput');

  /* TODO 5: Provide a value model to satisfy the FormValueControl interface

  You implemented FormValueControl<string> in TODO 4. Now TypeScript is complaining
  because the interface requires a `value` property that Signal Forms can both
  read AND write to.

  The difference between signal() and model():
  - signal(): Creates a read-only signal that you update internally
  - model(): Creates a two-way bindable signal that external code can also update

  Signal Forms needs to WRITE to your component's value (when resetting, patching, etc.),
  so we need a model() instead of a signal().

  Your task:
  Change the value property from a signal to a model.

  Implementation:
  value = model<string>('');

  This satisfies FormValueControl because model() creates a ModelSignal which has
  both read (value()) and write (value.set()) capabilities that Signal Forms needs.

  NEXT: Continue with TODO 6 to test the integration.
  */

  value = model<string>('');

  /* TODO 6: Test the basic form integration

  You've implemented FormValueControl with a value model. The location picker should
  now work with Signal Forms!

  Your task:
  1. Run the application: npm start
  2. Toggle "Online conference" OFF to show the location picker
  3. Type an address or click on the map
  4. Watch the "Form value" panel on the right - the location field should update!
  5. Click "Reset" - the location picker should clear

  What's working:
  - Two-way data binding between the form and the location picker
  - Value updates flow from component → form and form → component

  What's NOT working yet:
  - Validation errors show immediately (even before user interaction)
  - The location field has a "required" validator, so errors display right away

  The problem:
  Normally, we only want to show errors AFTER the user has interacted with the field
  (touched or dirty state). But our custom control doesn't track these states yet!

  NEXT: Switch to `conference-form.ts` and continue with TODO 7 to improve error display.
  */

  /* TODO 8: Add touched and dirty models for interaction state tracking

  In TODO 7, you added a condition to show errors only when touched or dirty.
  But errors still don't show because our component doesn't track these states!

  Signal Forms optionally reads `touched` and `dirty` from custom form controls:
  - touched: Has the user visited and left the field? (focus + blur)
  - dirty: Has the value been changed from its initial state?

  These are optional - FormValueControl only requires `value`. But without them,
  Signal Forms can't know when the user has interacted with your component.

  Your task:
  Add touched and dirty model properties, both initialized to false.

  Implementation:
  touched = model<boolean>(false);
  dirty = model<boolean>(false);

  Note: Just adding these models isn't enough - we also need to UPDATE them
  when the user interacts with the component. That's the next steps!

  NEXT: Continue with TODO 9 to mark the control as dirty when the value changes.
  */
  touched = model<boolean>(false);
  dirty = model<boolean>(false);

  loading = signal(false);
  selected = signal<LocationValue | null>(null);

  #map!: L.Map;
  #marker: L.Marker | null = null;

  #mapReady = signal(false);

  #suppressSearchOnce = false;
  #suppressMapSyncOnce = false;

  suggestions = toSignal(
    toObservable(this.value).pipe(
      map((v) => v.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((query) => {
        if (this.#suppressSearchOnce) {
          this.#suppressSearchOnce = false;
          return of<NominatimSearchResult[]>([]);
        }

        this.selected.set(null);

        if (query.length < 3) return of<NominatimSearchResult[]>([]);

        this.loading.set(true);
        return this.#locationService.search(query);
      }),
      tap(() => this.loading.set(false))
    ),
    { initialValue: [] }
  );

  displaySuggestion = (value: unknown) =>
    typeof value === 'string' ? value : (value as NominatimSearchResult | null)?.display_name ?? '';

  /* TODO 9: Mark the control as dirty when the value changes

  You added the dirty model in TODO 8. Now let's update it automatically!

  A field is "dirty" when its value has been modified by the user. We should
  set dirty to true whenever the value changes.

  Angular's effect() is perfect for this - it runs whenever its dependencies change.
  By reading this.value() inside the effect, it will re-run every time value changes.

  Your task:
  Create an effect that sets dirty to true whenever the value signal changes.

  Implementation:
  #markAsDirtyEffect = effect(() => {
    this.value();        // Subscribe to value changes
    this.dirty.set(true); // Mark as dirty when value changes
  });

  Note: The # prefix makes this a private class field. We store the effect reference
  to prevent it from being garbage collected.

  Test it:
  1. Run the application
  2. Type in the location field or click on the map
  3. The dirty state should become true
  4. If you added dirty to the error condition in TODO 7, errors should now show!

  NEXT: Continue with TODO 10 to handle the touched state on map clicks.
  */
  #markAsDirtyEffect = effect(() => {
    this.value();
    this.dirty.set(true);
  });

  #openPanelEffect = effect(() => {
    const results = this.suggestions();
    const focused = document.activeElement === this.addressInput().nativeElement;

    if (focused && results.length > 0) {
      queueMicrotask(() => this.autoTrigger().openPanel());
    }
  });

  #init = afterNextRender(() => {
    const el = this.mapEl().nativeElement;

    if (this.#map) return;

    this.#map = L.map(el, { zoomControl: true }).setView([46.948, 7.447], 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(this.#map);

    this.#map.on('click', async (e: L.LeafletMouseEvent) => {
      /* TODO 10: Mark as touched when the user clicks on the map

      You added the touched model in TODO 8 and handled dirty in TODO 9.
      Now let's handle the touched state for map interactions!

      A field is "touched" when the user has interacted with it and moved on.
      For our location picker, clicking on the map is a clear user interaction.

      Your task:
      Set touched to true when the user clicks on the map.

      Implementation:
      this.touched.set(true);

      Add this line inside the map click handler (this.#map.on('click', ...)).

      Note: We're setting touched on map click, but there's another interaction
      we need to handle - when the user types in the input field and then blurs.

      NEXT: Switch to `location-picker.html` and continue with TODO 11 to handle input blur.
      */
      const { lat, lng } = e.latlng;

      this.#setMarker(lat, lng);

      const addr = await firstValueFrom(this.#locationService.reverse(lat, lng));

      this.#suppressSearchOnce = true;
      this.#suppressMapSyncOnce = true;
      this.value.set(addr || `${lat.toFixed(5)}, ${lng.toFixed(5)}`);

      this.autoTrigger().closePanel();

      this.selected.set({ address: this.value(), lat, lng });
    });

    this.#mapReady.set(true);
  });

  #syncMapToValueEffect = effect(async () => {
    if (!this.#mapReady()) return;

    const address = this.value().trim();
    if (address.length < 3) return;

    if (this.#suppressMapSyncOnce) {
      this.#suppressMapSyncOnce = false;
      return;
    }

    const results = await firstValueFrom(this.#locationService.search(address, 1));
    const best = results[0];
    if (!best) return;

    const lat = Number(best.lat);
    const lng = Number(best.lon);

    const current = this.#marker?.getLatLng();
    if (current && Math.abs(current.lat - lat) < 1e-6 && Math.abs(current.lng - lng) < 1e-6) {
      return;
    }

    this.#setMarker(lat, lng);
    this.#map.setView([lat, lng], Math.max(this.#map.getZoom(), 15));
  });

  onAddressInput(value: string) {
    this.value.set(value);
  }

  onSelectSuggestion(ev: MatAutocompleteSelectedEvent) {
    const s = ev.option.value as NominatimSearchResult;
    const lat = Number(s.lat);
    const lng = Number(s.lon);

    this.#suppressSearchOnce = true;
    this.#suppressMapSyncOnce = true;
    this.value.set(s.display_name);

    this.autoTrigger().closePanel();

    this.#setMarker(lat, lng);
    this.#map.setView([lat, lng], Math.max(this.#map.getZoom(), 15));

    this.selected.set({ address: s.display_name, lat, lng });
  }

  #setMarker(lat: number, lng: number) {
    if (!this.#marker) {
      this.#marker = L.marker([lat, lng]).addTo(this.#map);
    } else {
      this.#marker.setLatLng([lat, lng]);
    }
  }
}
