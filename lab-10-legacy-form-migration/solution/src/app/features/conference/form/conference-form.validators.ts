import { SchemaPath, validateHttp, validateTree } from '@angular/forms/signals';
import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

import { environment } from '../../../../environments/environment';

import { ConferenceFormDate } from './conference-form.model';
import { AbstractControl } from '@angular/forms';

export function conferenceNameLengthValidator() {
  return (control: AbstractControl) => {
    if (control.value && control.value.length < 8) {
      return {
        conferenceNameLength: { message: 'Conference name must be at least 8 characters long.' },
      };
    }
    return null;
  };
}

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
