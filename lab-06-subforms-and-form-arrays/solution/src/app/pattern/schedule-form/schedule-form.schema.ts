/* TODO 20: Create a validation schema for schedule subform items

  You built the ScheduleForm component in TODOs 1-14. Now let's add validation
  to ensure schedule items contain valid data!

  Your task:
  Create a validation schema function named scheduleSchema that validates Schedule items.

  Required validations:
  1. startTime: Required field
  2. endTime: Required field
  3. title: Required, minimum 3 characters, maximum 100 characters
  4. description: Maximum 500 characters (optional field, but limit if provided)

  Implementation:
  export const scheduleSchema = (path: SchemaPathTree<Schedule>) => {
    // add your validations here
  };

  NEXT: Switch to conference-form.schema.ts and continue with TODO 21 to
  integrate this schema into the main conference form
*/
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

