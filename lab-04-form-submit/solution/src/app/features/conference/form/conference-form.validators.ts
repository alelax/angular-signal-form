import { SchemaPath, validateAsync, validateHttp, validateTree } from '@angular/forms/signals';
import { MatSnackBar } from '@angular/material/snack-bar';
import { rxResource } from '@angular/core/rxjs-interop';
import { inject } from '@angular/core';

import { environment } from '../../../../environments/environment';
import { ConferenceApi } from '../conference-api';

import { ConferenceFormDate } from './conference-form.model';

export function uniqueName(schema: SchemaPath<string>) {
  validateHttp(schema, {
    request: (ctx) => ({
      url: `${environment.CONFERENCES_BACKEND_URL}/name-availability`,
      params: { name: ctx.value() },
    }),
    onSuccess: (result: { valid: boolean }, ctx) => {
      if (!result.valid) {
        return {
          kind: 'name_already_taken',
          message: `The conference name "${ctx.value()}" is already taken. Please choose another one.`,
        };
      }
      return null;
    },
    onError: () => {
      const snackBar = inject(MatSnackBar);
      snackBar.open(`We could not validate the conference name. Please try again later.`, 'x');
      return null;
    },
  });
}

export function startDateMustBeBeforeEndDate(path: SchemaPath<ConferenceFormDate>) {
  validateTree(path, (ctx) => {
    const startDate = ctx.fieldTree.start().value();
    const endDate = ctx.fieldTree.end().value();

    if (!startDate || !endDate) return null;

    const start = new Date(startDate).setHours(0, 0, 0, 0);
    const end = new Date(endDate).setHours(0, 0, 0, 0);

    if (end >= start) return null;

    return {
      kind: 'invalid_date_range',
      message: 'End date must be the same as or after the start date.',
    };
  });
}

export function uniqueNameAsync(schema: SchemaPath<string>) {
  const conferenceApi = inject(ConferenceApi);
  const snackBar = inject(MatSnackBar);

  validateAsync(schema, {
    params: (ctx) => ({
      value: ctx.value(),
    }),
    factory: (params: any) => {
      return rxResource<boolean, { value: string }>({
        params,
        stream: (p) => conferenceApi.isConferenceNameAvailable(p.params.value),
      });
    },
    onSuccess: (isValid, ctx) => {
      if (isValid === false) {
        return {
          kind: 'name_already_taken',
          message: `The conference name "${ctx.value()}" is already taken. Please choose another one.`,
        };
      }
      return null;
    },
    onError: () => {
      const snackBar = inject(MatSnackBar);
      snackBar.open(`We could not validate the conference name. Please try again later.`, 'x');
      return null;
    },
  });
}
