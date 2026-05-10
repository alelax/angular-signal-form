import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { UpdateConferenceDomain, CreateConferenceDomain } from './conference.model';

@Injectable({
  providedIn: 'root',
})
export class ConferenceApi {
  #http = inject(HttpClient);

  loadConferences(): Observable<UpdateConferenceDomain[]> {
    return this.#http.get<UpdateConferenceDomain[]>(environment.CONFERENCES_BACKEND_URL);
  }

  isConferenceNameAvailable(name: string) {
    return this.#http
      .get<{ valid: boolean }>(`${environment.CONFERENCES_BACKEND_URL}/name-availability`, {
        params: { name },
      })
      .pipe(map((res) => res.valid));
  }

  addConference(conference: CreateConferenceDomain) {
    return this.#http.post<UpdateConferenceDomain | HttpErrorResponse>(
      environment.CONFERENCES_BACKEND_URL,
      conference
    );
  }

  updateConference(id: string, conference: CreateConferenceDomain) {
    return this.#http.put<UpdateConferenceDomain | HttpErrorResponse>(
      `${environment.CONFERENCES_BACKEND_URL}/${id}`,
      conference
    );
  }

  getConference(id: string): Observable<UpdateConferenceDomain> {
    return this.#http.get<UpdateConferenceDomain>(`${environment.CONFERENCES_BACKEND_URL}/${id}`);
  }
}
