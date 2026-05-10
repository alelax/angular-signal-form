import { SchemaPath, validate } from '@angular/forms/signals';

export function mustStartWithUpperCase(path: SchemaPath<string>): void {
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
