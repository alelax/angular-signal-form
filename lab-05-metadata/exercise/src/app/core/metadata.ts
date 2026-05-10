/* TODO 19: Create a MUST_START_WITH_UPPERCASE metadata key

  Let's create another metadata key for custom validator hints!

  Your task:
  Create a metadata key named MUST_START_WITH_UPPERCASE with boolean type.

  Implementation:
  export const MUST_START_WITH_UPPERCASE = createMetadataKey<boolean>();

  NEXT: Switch to core/validators.ts and continue with TODO 20
*/
import { createMetadataKey } from '@angular/forms/signals';

export const MUST_START_WITH_UPPERCASE = createMetadataKey<boolean>();
