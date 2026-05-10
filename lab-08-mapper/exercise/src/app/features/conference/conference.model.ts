import { Schedule } from '../../pattern/schedule-form/schedule-form-model';

interface ConferenceDomainBase {
  name: string;
  startDate: string;
  endDate: string | null;
  online: boolean;
  url: string;
  location: string;
  description: string;
  schedule: Schedule[];
}

export interface CreateConferenceDomain extends ConferenceDomainBase {}

export interface UpdateConferenceDomain extends ConferenceDomainBase {
  id: string;
}

export type ConferenceWriteModel = CreateConferenceDomain | UpdateConferenceDomain;

export function isUpdateConference(model: ConferenceWriteModel): model is UpdateConferenceDomain {
  return 'id' in model;
}
