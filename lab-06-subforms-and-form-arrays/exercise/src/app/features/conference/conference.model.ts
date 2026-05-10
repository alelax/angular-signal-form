import {ScheduleFormModel} from '../../pattern/schedule-form/schedule-form.model';

interface ConferenceDomainBase {
  name: string;
  date: {
    start: Date;
    end: Date;
  };
  online: boolean;
  url: string;
  location: string;
  description: string;
  schedule: ScheduleFormModel[];
}

export interface CreateConferenceDomain extends ConferenceDomainBase {}

export interface UpdateConferenceDomain extends ConferenceDomainBase {
  id: string;
}

export type ConferenceWriteModel = CreateConferenceDomain | UpdateConferenceDomain;

export function isUpdateConference(model: ConferenceWriteModel): model is UpdateConferenceDomain {
  return 'id' in model;
}
