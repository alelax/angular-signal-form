import { CommonModule } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import * as L from 'leaflet';

import { NominatimGeocoder, NominatimSearchResult } from './nominatim-geocoder';

L.Icon.Default.mergeOptions({
  iconUrl: 'leaflet/markers/marker-icon.png',
  iconRetinaUrl: 'leaflet/markers/marker-icon-2x.png',
  shadowUrl: 'leaflet/markers/marker-shadow.png',
});

@Component({
  selector: 'sfw-map-readonly',
  imports: [CommonModule],
  template: ` <div #container class="map" aria-hidden="true"></div> `,
  styleUrl: './map-readonly.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'map-wrapper',
    role: 'presentation',
  },
})
export class MapReadonly {
  #el = inject(ElementRef<HTMLElement>);
  #location = inject(NominatimGeocoder);
  #destroyRef = inject(DestroyRef);

  query = input.required<string>();

  containerRef = viewChild.required<ElementRef<HTMLDivElement>>('container');

  #map: L.Map | null = null;
  #marker: L.Marker | null = null;
  #observer: IntersectionObserver | null = null;
  static cache = new Map<string, { lat: number; lon: number }>();

  ready = signal<boolean>(false);

  #handleQueryChangesEffect = effect(() => {
    const q = this.query();
    if (this.#map) {
      this.#updateForQuery(q);
    }
  });

  #init = afterNextRender(() => {
    this.#el.nativeElement.style.setProperty('--map-height', '180px');
    this.#setupObserver();
  });

  #setupObserver() {
    const host = this.#el.nativeElement;
    this.#observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          this.#observer?.disconnect();
          this.#initMap();
        }
      },
      { rootMargin: '100px' }
    );
    this.#observer.observe(host);

    // Cleanup
    this.#destroyRef.onDestroy(() => this.#observer?.disconnect());
  }

  async #initMap() {
    if (this.#map) return;

    const container = this.containerRef().nativeElement;

    this.#map = L.map(container, {
      zoomControl: false,
      dragging: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      boxZoom: false,
      keyboard: false,
      touchZoom: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors © CARTO',
      subdomains: 'abcd',
    }).addTo(this.#map);

    this.#map.createPane('labels');
    const labelsPane = this.#map.getPane('labels');
    if (labelsPane) {
      labelsPane.style.zIndex = '650';
      labelsPane.style.pointerEvents = 'none';
    }
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap contributors © CARTO',
      subdomains: 'abcd',
      pane: 'labels',
    }).addTo(this.#map);

    await this.#updateForQuery(this.query());

    setTimeout(() => this.#map?.invalidateSize(), 0);

    this.#destroyRef.onDestroy(() => this.#destroy());
  }

  async #updateForQuery(q: string) {
    if (!q?.trim()) return;

    const coords = await this.#geocode(q.trim());
    if (!coords) return;

    const { lat, lon } = coords;

    if (!this.#map) return;

    const center = L.latLng(lat, lon);
    this.#map.setView(center, 11);

    if (!this.#marker) {
      this.#marker = L.marker(center, { interactive: false }).addTo(this.#map);
    } else {
      this.#marker.setLatLng(center);
    }

    this.ready.set(true);
  }

  async #geocode(q: string): Promise<{ lat: number; lon: number } | null> {
    const cached = MapReadonly.cache.get(q);
    if (cached) return cached;

    const result = await new Promise<NominatimSearchResult[]>((resolve) => {
      this.#location.search(q, 1).subscribe({ next: resolve, error: () => resolve([]) });
    });

    const first = result[0];
    if (!first) return null;

    const coords = { lat: Number(first.lat), lon: Number(first.lon) };
    MapReadonly.cache.set(q, coords);
    return coords;
  }

  #destroy() {
    try {
      this.#marker?.remove();
    } catch {}
    this.#marker = null;
    try {
      this.#map?.remove();
    } catch {}
    this.#map = null;
  }
}
