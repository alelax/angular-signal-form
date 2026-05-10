import { createMetadataKey } from '@angular/forms/signals';

export const CONFERENCE_NAME_MUST_BE_UNIQUE = createMetadataKey<string>();

export const ALREADY_ADDED_CONFERENCES = createMetadataKey();
