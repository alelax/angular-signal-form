import { Schedule } from '../../../pattern/schedule-form/schedule-form-model';
import { UpdateConferenceDomain, CreateConferenceDomain } from '../conference.model';

export interface ConferenceFormDate {
  start: Date;
  end: Date;
}

/* TODO 2: Implement the mapper function to transform backend data to form model

You identified the model mismatch in TODO 1. Now let's solve it with a mapper function!

A mapper function transforms data from one shape to another. In this case:
- INPUT: Backend Conference model (flat structure, string dates, nullable endDate)
- OUTPUT: ConferenceFormModel (nested date object, Date objects, no nulls)

The backend (UpdateConferenceDomain) uses:
- startDate: string (ISO format like "2024-03-15T09:00:00.000Z")
- endDate: string | null (can be null for legacy conferences)

The frontend (ConferenceFormModel) expects:
- date: { start: Date, end: Date } (both required Date objects)

Your task:
Create a function named mapConferenceToFormModel that:
1. Converts the flat startDate/endDate to nested date: { start, end }
2. Handles null endDate by defaulting to startDate when endDate is null
3. Converts ISO date strings to JavaScript Date objects
4. Passes through all other fields unchanged (name, online, url, location, description, schedule)

Implementation:
export function mapConferenceToFormModel(conference: UpdateConferenceDomain): ConferenceFormModel {
  const startDate = new Date(conference.startDate);
  const endDate = conference.endDate ? new Date(conference.endDate) : startDate;

  return {
    name: conference.name,
    date: {
      start: startDate,
      end: endDate,
    },
    online: conference.online,
    url: conference.url,
    location: conference.location,
    description: conference.description,
    schedule: conference.schedule,
  };
}

NEXT: Switch to `conference-form.ts` and continue with TODO 3 to use this mapper.
*/
export function mapConferenceToFormModel(conference: UpdateConferenceDomain): ConferenceFormModel {
  const startDate = new Date(conference.startDate);
  const endDate = conference.endDate ? new Date(conference.endDate) : startDate;

  return {
    name: conference.name,
    date: {
      start: startDate,
      end: endDate,
    },
    online: conference.online,
    url: conference.url,
    location: conference.location,
    description: conference.description,
    schedule: conference.schedule,
  };
}

/* TODO 4: Implement the reverse mapper function for saving form data

You implemented the forward mapper in TODO 2 to load data into the form.
Now let's implement the reverse mapper to save form data back to the API!

When saving, we need to convert FROM the form model BACK TO the backend format.
This is the opposite transformation of what we did in TODO 2.

The frontend (ConferenceFormModel) uses:
- date: { start: Date, end: Date } (nested Date objects)

The backend (CreateConferenceDomain) expects:
- startDate: string (ISO format)
- endDate: string (ISO format - note: we always send a value now)

Your task:
Create a function named mapFormModelToConference that:
1. Converts nested date: { start, end } back to flat startDate/endDate
2. Converts JavaScript Date objects to ISO strings using .toISOString()
3. Passes through all other fields unchanged

Implementation:
export function mapFormModelToConference(formModel: ConferenceFormModel): CreateConferenceDomain {
  return {
    name: formModel.name,
    startDate: formModel.date.start.toISOString(),
    endDate: formModel.date.end.toISOString(),
    online: formModel.online,
    url: formModel.url,
    location: formModel.location,
    description: formModel.description,
    schedule: formModel.schedule,
  };
}

NEXT: Switch to `conference-form.ts` and continue with TODO 5 to use the reverse mapper when saving.
*/
export function mapFormModelToConference(formModel: ConferenceFormModel): CreateConferenceDomain {
  return {
    name: formModel.name,
    startDate: formModel.date.start.toISOString(),
    endDate: formModel.date.end.toISOString(),
    online: formModel.online,
    url: formModel.url,
    location: formModel.location,
    description: formModel.description,
    schedule: formModel.schedule,
  };
}

export interface ConferenceFormModel {
  name: string;
  date: ConferenceFormDate;
  online: boolean;
  url: string;
  location: string;
  description: string;
  schedule: Schedule[];
}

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
  schedule: [
    {
      title: '',
      startTime: '',
      endTime: '',
      description: '',
    },
  ],
};
