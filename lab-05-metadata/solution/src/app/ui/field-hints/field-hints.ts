import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';

import { MUST_START_WITH_UPPERCASE } from '../../core/metadata';

@Component({
  selector: 'sfw-field-hints',
  template: `
    <!-- TODO 17: Render the minimum length in the template

    Your task:
    Display the minimum length value with the text "min" when it exists.

    Implementation:
    @if (minLength()) {
      {{ minLength() }} min
    }
    -->
    @if (minLength()) {
      {{ minLength() }} min
    }

    <!-- TODO 18: Render the maximum length in the template

    Your task:
    Display the maximum length value with the text "max" when it exists.

    Implementation:
    @if (maxLength()) { , {{ maxLength() }} max }

    NEXT: Switch to core/metadata.ts and continue with TODO 19
    -->

    @if (maxLength()) { , {{ maxLength() }} max }

    <!-- TODO 22: Render the uppercase validation hint

    Your task:
    Show a hint when the uppercase validation requirement is active.

    Implementation:
    @if (mustStartWithUpperCase()) { , Must begin with upper case }

    NEXT: Continue with TODO 23 inside conference-form.ts to use this component
    -->
    @if (mustStartWithUpperCase()) { , Must begin with upper case }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FieldHints {
  /* TODO 14: Add a required input for the field

  Let's build the field-hints component that reads metadata from fields!

  Component overview:
  The FieldHints component is a reusable UI component that:
  - Accepts any form field as input
  - Reads metadata from that field (min/max length, custom validators)
  - Displays the metadata in a formatted, user-friendly way

  Your task:
  Create a required input that accepts any form field.

  Implementation:
  field = input.required<FieldTree<unknown>>();
  */
  field = input.required<FieldTree<unknown>>();

  /* TODO 15: Minimum length as a computed signal

  Let's read the minimum length metadata from the field and expose it as a computed signal!

  Your task:
  Create a computed signal that reads the minimum length from the field.

  Implementation:
  minLength = computed(() => {
    const minLength = this.field()().minLength;
    return minLength ? minLength() : null;
  });
  */
  minLength = computed(() => {
    const minLength = this.field()().minLength;
    return minLength ? minLength() : null;
  });

  /* TODO 16: Maximum length as a computed signal

  You created the minLength computed signal in TODO 15. Now apply the same
  pattern to create a maxLength computed signal!

  Your task:
  Create a computed signal for maximum length using the same approach.

  Implementation:
  maxLength = computed(() => {
    const maxLength = this.field()().maxLength;
    return maxLength ? maxLength() : null;
  });
  */
  maxLength = computed(() => {
    const maxLength = this.field()().maxLength;
    return maxLength ? maxLength() : null;
  });

  /* TODO 21: Derive the uppercase validation metadata

  You returned from TODO 20 where the mustStartWithUpperCase validator attached
  custom metadata. Now read that custom metadata in the component!

  Your task:
  Create a computed signal that reads the uppercase validation metadata.

  Implementation:
  mustStartWithUpperCase = computed(() => {
    const upperCase = this.field()().metadata(MUST_START_WITH_UPPERCASE);
    return upperCase ? upperCase : null;
  });
  */
  mustStartWithUpperCase = computed(() => {
    const upperCase = this.field()().metadata(MUST_START_WITH_UPPERCASE);
    return upperCase ? upperCase : null;
  });

}
