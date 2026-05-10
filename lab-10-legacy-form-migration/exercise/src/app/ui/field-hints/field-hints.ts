import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';
import { MUST_START_WITH_UPPERCASE } from '../../features/conference/form/conference-form.metadata';

@Component({
  selector: 'sfw-field-hints',
  template: `
    @if (minLength()) {
    {{ minLength() }} min } @if (maxLength()) { {{ maxLength() }} max } @if
    (mustStartWithUpperCase()) { Must begin with upper case }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FieldHints {
  field = input.required<FieldTree<unknown>>();

  minLength = computed(() => {
    const minLength = this.field()().minLength;
    return minLength ? minLength() : null;
  });

  maxLength = computed(() => {
    const maxLength = this.field()().maxLength;
    return maxLength ? maxLength() : null;
  });

  mustStartWithUpperCase = computed(() => {
    const upperCase = this.field()().metadata(MUST_START_WITH_UPPERCASE);
    return upperCase ? upperCase : null;
  });
}
