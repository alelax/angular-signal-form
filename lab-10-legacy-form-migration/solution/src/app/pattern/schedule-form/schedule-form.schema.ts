import { maxLength, minLength, required, SchemaPathTree } from '@angular/forms/signals';

import { ScheduleFormModel } from './schedule-form.model';

export const scheduleSchema = (path: SchemaPathTree<ScheduleFormModel>) => {
  required(path.startTime, {
    message: 'Please enter a start time.',
  });
  required(path.endTime, {
    message: 'Please enter an end time.',
  });
  required(path.title, {
    message: 'Please enter a title.',
  });
  minLength(path.title, 3, {
    message: (ctx) => `Please enter at least ${ctx.fieldTree().minLength!()} characters.`,
  });
  maxLength(path.title, 100, {
    message: (ctx) => `Please enter maximum ${ctx.fieldTree().maxLength!()} characters.`,
  });
  maxLength(path.description, 500, {
    message: (ctx) => `Please enter maximum ${ctx.fieldTree().maxLength!()} characters.`,
  });
};
