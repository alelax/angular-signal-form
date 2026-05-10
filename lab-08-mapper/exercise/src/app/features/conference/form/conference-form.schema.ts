import {
  applyEach,
  debounce,
  maxLength,
  metadata,
  minLength,
  required,
  SchemaPathTree,
} from '@angular/forms/signals';
import { Signal } from '@angular/core';

import { scheduleSchema } from '../../../pattern/schedule-form/schedule-form-schema';

import { uniqueName, startDateMustBeBeforeEndDate } from './conference-form.validators';
import { ConferenceFormModel } from './conference-form.model';
import { mustStartWithUpperCase } from '../../../core/validators';

export function createConferenceSchema(conferenceId: Signal<string | undefined>) {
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

    uniqueName(path.name, conferenceId);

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
