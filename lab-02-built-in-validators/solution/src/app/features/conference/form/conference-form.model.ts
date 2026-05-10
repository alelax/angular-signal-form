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
};
