import { metadata, SchemaPath, validate } from '@angular/forms/signals';
import { MUST_START_WITH_UPPERCASE } from './metadata';

export function mustStartWithUpperCase(path: SchemaPath<string>): void {
  metadata(path, MUST_START_WITH_UPPERCASE, () => true);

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
