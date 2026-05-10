import { applyEach, debounce, metadata, required, SchemaPathTree } from '@angular/forms/signals';

import { scheduleSchema } from '../../../pattern/schedule-form/schedule-form.schema';

import { ALREADY_ADDED_CONFERENCES, CONFERENCE_NAME_MUST_BE_UNIQUE } from './conference-form.metadata';
import { startDateMustBeBeforeEndDate } from './conference-form.validators';
import { ConferenceFormModel } from './conference-form.model';
import { mustStartWithUpperCase } from '../../../core/validators';

export const conferenceSchema = (path: SchemaPathTree<ConferenceFormModel>) => {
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

  metadata(path.name, CONFERENCE_NAME_MUST_BE_UNIQUE, () => 'Tickets sales starts in March');
  metadata(path.name, ALREADY_ADDED_CONFERENCES, () => 50);

  applyEach(path.schedule, scheduleSchema);
};
