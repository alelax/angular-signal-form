import {
  applyEach,
  applyWhen,
  debounce,
  maxLength,
  minLength,
  required,
  SchemaPathTree,
} from '@angular/forms/signals';
import { Signal } from '@angular/core';

import { scheduleSchema } from '../../../pattern/schedule-form/schedule-form-schema';

import { mustStartWithUpperCase } from '../../../core/validators';

import { uniqueName, startDateMustBeBeforeEndDate } from './conference-form.validators';
import { ConferenceFormModel } from './conference-form.model';

export interface EditContext {
  originalName?: Signal<string | undefined>;
}

export function createConferenceSchema(editContext: EditContext = {}) {
  return (path: SchemaPathTree<ConferenceFormModel>) => {
    required(path.name, {
      message: 'Please enter a conference name.',
    });
    minLength(path.name, 3, {
      message: (ctx) => `Please enter at least ${ctx.fieldTree().minLength!()} characters.`,
    });
    maxLength(path.name, 30, {
      message: (ctx) => `Please enter maximum ${ctx.fieldTree().maxLength!()} characters.`,
    });
    mustStartWithUpperCase(path.name);

    applyWhen(
      path.name,
      ({ valueOf }) => {
        if (editContext.originalName) {
          return editContext.originalName() !== valueOf(path.name);
        }
        return true;
      },
      (namePath) => uniqueName(namePath)
    );

    debounce(path.name, 350);

    required(path.date.start, {
      message: 'Please enter a start date.',
    });

    required(path.date.end, {
      message: 'Please enter a end date.',
    });

    startDateMustBeBeforeEndDate(path.date);

    required(path.location, {
      message: 'Please enter a location.',
      when: ({ valueOf }) => valueOf(path.online) === false,
    });

    required(path.url, {
      message: 'Please enter a url.',
      when: ({ valueOf }) => valueOf(path.online) === true,
    });

    applyEach(path.schedule, scheduleSchema);
  };
}
