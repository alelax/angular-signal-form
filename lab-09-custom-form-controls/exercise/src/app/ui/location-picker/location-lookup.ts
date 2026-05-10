import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, map } from 'rxjs/operators';
import { Observable, of } from 'rxjs';

export type NominatimAddress = {
  road?: string;
  house_number?: string;
  city?: string;
  town?: string;
  village?: string;
  hamlet?: string;
  suburb?: string;
  postcode?: string;
  state?: string;
  country?: string;
};

export type NominatimSearchResult = {
  place_id: number;
  lat: string;
  lon: string;
  display_name: string;
  address?: NominatimAddress;
  type?: string;
  class?: string;
};

function formatShortAddress(address?: NominatimAddress): string {
  if (!address) return '';

  const street = [address.road, address.house_number].filter(Boolean).join(' ').trim();

  const locality =
    address.city ?? address.town ?? address.village ?? address.hamlet ?? address.suburb ?? '';

  const postcodeLocality = [address.postcode, locality].filter(Boolean).join(' ').trim();

  if (street && locality) return `${street}, ${locality}`;
  if (street) return street;
  if (postcodeLocality) return postcodeLocality;

  return [address.state, address.country].filter(Boolean).join(', ').trim();
}

@Injectable({ providedIn: 'root' })
export class LocationLookup {
  #http = inject(HttpClient);
  #searchUrl = 'https://nominatim.openstreetmap.org/search';
  #reverseUrl = 'https://nominatim.openstreetmap.org/reverse';

  search(query: string, limit = 6): Observable<NominatimSearchResult[]> {
    const q = query.trim();
    if (q.length < 3) return of([]);

    const params = new HttpParams()
      .set('q', q)
      .set('format', 'json')
      .set('addressdetails', '1')
      .set('limit', String(limit));

    return this.#http.get<NominatimSearchResult[]>(this.#searchUrl, { params }).pipe(
      map((results) =>
        results.map((r) => {
          const short = formatShortAddress(r.address);
          return {
            ...r,
            display_name: short || r.display_name,
          };
        })
      ),
      catchError(() => of([]))
    );
  }

  reverse(lat: number, lng: number): Observable<string> {
    const params = new HttpParams()
      .set('lat', String(lat))
      .set('lon', String(lng))
      .set('format', 'json')
      .set('addressdetails', '1');

    return this.#http
      .get<{ display_name?: string; address?: NominatimAddress }>(this.#reverseUrl, { params })
      .pipe(
        map((res) => formatShortAddress(res.address) || res.display_name || ''),
        catchError(() => of(''))
      );
  }
}
