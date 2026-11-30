import { createActionGroup, emptyProps, props, createAction } from '@ngrx/store';
import { Reflection } from '../../models/reflection.model';
import { Ayah } from '../../models/ayah.model';

export const loadReflections = createAction ('[Reflection] Load Reflections', props<{filterText: string, page: number, size: number}>());

export const loadReflectionsSuccess = createAction (
  '[Reflection] Load Reflections Success',
  props<{reflections: Reflection[]}>()
);

// export const likeReflection = createAction(
//   '[Reflection] Like',
//   props<{ id: string }>()
// );

// export const likeReflectionSuccess = createAction(
//   '[Reflection] Like Reflection Success',
//   props<{ id: string; likedByMe: boolean; likeCount: number;}>()
// );

// export const likeReflectionFailure = createAction(
//   '[Reflection] Like Reflection Failure',
//   props<{ error: any }>()
// );


// export const createReflection = createAction(
//   '[Reflection] Create',
//   props<{ reflection: Reflection }>()
// );

// export const createReflectionSuccess = createAction(
//   '[Reflection] Create Success',
//   props<{ reflection: Reflection }>()
// );

// export const createReflectionFailure = createAction(
//   '[Reflection] Create Failure',
//   props<{ error: any }>()
// );

// export const deleteReflection = createAction(
//   '[Reflection] Delete',
//   props<{ id: string }>()
// );

// export const deleteReflectionSuccess = createAction(
//   '[Reflection] Delete Success',
//   props<{ id: string }>()
// );

// export const deleteReflectionFailure = createAction(
//   '[Reflection] Delete Reflection Failure',
//   props<{ error: any }>()
// );