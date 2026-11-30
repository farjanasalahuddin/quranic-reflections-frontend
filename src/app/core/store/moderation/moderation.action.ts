import { createAction, props } from '@ngrx/store';
import { ReflectionReport, ReflectionReportResponse } from '../../models/reflection.model';

export type ModerationQueue = 'reported' | 'unpublished';

// Load
export const loadReports = createAction(
  '[Moderation] Load Reports',
  props<{ queue: ModerationQueue; page: number; size: number }>()
);

export const loadReportsSuccess = createAction(
  '[Moderation] Load Reports Success',
  props<{ response: ReflectionReportResponse }>()
);

export const loadReportsFailure = createAction(
  '[Moderation] Load Reports Failure',
  props<{ error: any }>()
);

export const loadAyahDetailsSuccess = createAction(
  '[Moderation] Load Ayah Details Success',
  props<{ reflection_id: string; ayah: ReflectionReport['ayah'] }>()
);

// Approve
// export const approveReflection = createAction(
//   '[Moderation] Approve Reflection',
//   props<{ reflectionId: string }>()
// );

// export const approveReflectionSuccess = createAction(
//   '[Moderation] Approve Reflection Success',
//   props<{ reflectionId: string }>()
// );

// export const approveReflectionFailure = createAction(
//   '[Moderation] Approve Reflection Failure',
//   props<{ reflectionId: string; error: any }>()
// );

// Reject
// export const rejectReflection = createAction(
//   '[Moderation] Reject Reflection',
//   props<{ reflectionId: string; reason?: string }>()
// );

// export const rejectReflectionSuccess = createAction(
//   '[Moderation] Reject Reflection Success',
//   props<{ reflectionId: string }>()
// );

// export const rejectReflectionFailure = createAction(
//   '[Moderation] Reject Reflection Failure',
//   props<{ reflectionId: string; error: any }>()
// );

// Moderate
export const moderateReflection = createAction(
  '[Moderation] Moderate Reflection',
  props<{ reflectionId: string, status: string; note?: string }>()
);

export const moderateReflectionSuccess = createAction(
  '[Moderation] Moderate Reflection Success',
  props<{ reflectionId: string, status: string }>()
);

export const moderateReflectionFailure = createAction(
  '[Moderation] Moderate Reflection Failure',
  props<{ reflectionId: string; error: any }>()
);