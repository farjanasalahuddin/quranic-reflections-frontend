import { createReducer, on } from '@ngrx/store';
import { ReflectionReport } from '../../models/reflection.model';
import {
  loadReports, loadReportsSuccess, loadReportsFailure,
  loadAyahDetailsSuccess,
  moderateReflection,
  moderateReflectionSuccess,
  moderateReflectionFailure,
  ModerationQueue
} from './moderation.action';

export const moderationFeatureKey = 'moderation';

export interface ModerationState {
  queue: ModerationQueue;
  reports: ReflectionReport[];
  page: number;
  size: number;
  total: number;
  loading: boolean;
  busyIds: string[];   // reflections with an approve/reject in progress
  error: any;
}

export const initialState: ModerationState = {
  queue: 'reported',
  reports: [],
  page: 1,
  size: 10,
  total: 0,
  loading: false,
  busyIds: [],
  error: null
};

const removeReport = (state: ModerationState, reflectionId: string): ModerationState => ({
  ...state,
  reports: state.reports.filter(r => r.reflection_id !== reflectionId),
  total: Math.max(0, state.total - 1),
  busyIds: state.busyIds.filter(id => id !== reflectionId)
});

const markBusy = (state: ModerationState, reflectionId: string): ModerationState => ({
  ...state,
  busyIds: [...state.busyIds, reflectionId]
});

const clearBusy = (state: ModerationState, reflectionId: string, error: any): ModerationState => ({
  ...state,
  busyIds: state.busyIds.filter(id => id !== reflectionId),
  error
});

export const moderationReducer = createReducer(
  initialState,

  on(loadReports, (state, { queue, page, size }) => ({
    ...state,
    queue,
    page,
    size,
    reports: state.queue === queue ? state.reports : [],
    loading: true,
    error: null
  })),

  on(loadReportsSuccess, (state, { response }) => ({
    ...state,
    reports: response.items,
    page: response.page,
    size: response.size,
    total: response.total,
    loading: false
  })),

  on(loadReportsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),

  on(loadAyahDetailsSuccess, (state, { reflection_id, ayah }) => ({
    ...state,
    reports: state.reports.map(r =>
        r.reflection_id === reflection_id
            ? { ...r, ayah }
            : r
    )
  })),


  // on(approveReflection, (state, { reflectionId }) => markBusy(state, reflectionId)),
  // on(rejectReflection, (state, { reflectionId }) => markBusy(state, reflectionId)),
  on(moderateReflection, (state, { reflectionId }) => markBusy(state, reflectionId)),

  // on(approveReflectionSuccess, (state, { reflectionId }) => removeReport(state, reflectionId)),
  // on(rejectReflectionSuccess, (state, { reflectionId }) => removeReport(state, reflectionId)),
  on(moderateReflectionSuccess, (state, { reflectionId }) => removeReport(state, reflectionId)),

  // on(approveReflectionFailure, (state, { reflectionId, error }) => clearBusy(state, reflectionId, error)),
  // on(rejectReflectionFailure, (state, { reflectionId, error }) => clearBusy(state, reflectionId, error)),
  on(moderateReflectionFailure, (state, { reflectionId, error }) => clearBusy(state, reflectionId, error)),

);
