import { metadata, SchemaPath, validate } from '@angular/forms/signals';
import { MUST_START_WITH_UPPERCASE } from './metadata';

export function mustStartWithUpperCase(path: SchemaPath<string>): void {
  /* TODO 20: Apply the MUST_START_WITH_UPPERCASE metadata key

  You created the MUST_START_WITH_UPPERCASE metadata key in TODO 19.
  Now attach it to fields that use this validator so components can display hints!

  Your task:
  Attach the MUST_START_WITH_UPPERCASE metadata to indicate this field requires
  uppercase validation.

  Implementation:
  metadata(path, MUST_START_WITH_UPPERCASE, () => true);

  NEXT: Continue with TODO 21 in field-hints.ts to read this metadata
  */

  validate(path, (ctx) => {
    const value = ctx.value();
    if (/^[A-Z]/.test(value)) {
      return null;
    }

    return {
      kind: 'uppercase',
      message: 'The value must start with an upper case letter',
    };
  });
}
