/* TODO 1: Define the Conference Form Model

  In this first step, you'll define TypeScript interfaces to model your form data structure.

  Create two interfaces:

  1. ConferenceFormDate - Represents the date range for the conference:
     - start: Date
     - end: Date

  2. ConferenceFormModel - Represents the complete conference form data:
     - name: string
     - date: ConferenceFormDate
     - online: boolean
     - url: string
     - location: string
     - description: string

  These interfaces will provide type safety throughout your form implementation.
*/
export interface ConferenceFormDate {
  start: Date;
  end: Date;
}

export interface ConferenceFormModel {
  name: string;
  date: ConferenceFormDate;
  online: boolean;
  url: string;
  location: string;
  description: string;
}

/* TODO 2: Define the Initial Form State

  Now create a constant that defines the default/initial state for your form.

  Create and export a constant named `conferenceFormInitialState` that matches
  the `ConferenceFormModel` interface structure.

  Initialize all properties with these default values:
  - name: '' (empty string)
  - date: { start: new Date(), end: new Date() } (today's date for both)
  - online: false (defaults to in-person event)
  - url: '' (empty string)
  - location: '' (empty string)
  - description: '' (empty string)

  This initial state will be used when creating the form and when resetting it.

  NEXT: Switch to `conference-form.ts` and continue with TODO 3
*/
export const conferenceFormInitialState: ConferenceFormModel = {
  name: '',
  date: {
    start: new Date(),
    end: new Date(),
  },
  online: false,
  url: '',
  location: '',
  description: '',
}
