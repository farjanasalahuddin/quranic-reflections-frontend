import { props, createAction } from '@ngrx/store';
import { Ayah } from '../../models/ayah.model';
import { Reflection } from '../../models/reflection.model';
import { AyahQuery } from './ayah.reducer';

export const updateQuery = createAction(
  '[Ayah] Update Query',
  props<{ query: Partial<AyahQuery> }>()
);

export const loadUpdatedAyahs = createAction ('[Ayah] Load Updated Ayahs', props<{filterText: string, queryMode: string, surah: number, page: number, size: number}>());

export const loadUpdatedAyahsSuccess = createAction (
  '[Ayah] Load Updated Ayahs Success',
  props<{ayahs: Ayah[], queryMode: string, surah?: number, page: number, pageSize: number, totalRes: number}>()
);

export const loadAyahDetailsSuccess = createAction(
  '[Ayah API] Load Ayah Details Success',
  props<{ ayah: any }>()
);

// 3️⃣ Load reflections for each ayah with filter
// export const loadAyahReflections = createAction(
//   '[Ayah API] Load Ayah Reflections',
//   props<{ ayahs: Ayah[]; filter: string }>()
// );

// 3️⃣ Load reflections for each ayah
export const loadAyahReflections = createAction(
  '[Ayah API] Load Ayah Reflections',
  props<{ surah_id: number; ayah_id: number, page: number, pageSize: number }>()
);

export const loadAyahReflectionsSuccess = createAction(
  '[Ayah API] Load Ayah Reflections Success',
  props<{ ayah_id: number; surah_id: number; reflections: Reflection[]; }>()
);

export const loadAyahReflectionsFailure = createAction(
  '[Ayah] Load Ayah Reflections Failure',
  props<{ error: any }>()
);

export const loadSingleReflection = createAction (
  '[Reflection] Load Single Reflection',
  props<{reflectionId: string}>());

export const loadSingleReflectionSuccess = createAction (
  '[Reflection] Load Single Reflection Success',
  props<{ ayahs: Ayah[]; queryMode: string; page: number; pageSize: number; totalRes: number;}>());

export const createReflection = createAction(
  '[Reflection] Create',
  props<{ reflection: Reflection }>()
);

export const createReflectionPending = createAction(
  '[Reflection] Create Pending',
  props<{ ayah_id: number; surah_id: number; reflection: Reflection }>()
);

export const createReflectionSuccess = createAction(
  '[Reflection] Create Success',
  props<{ ayah_id: number; surah_id: number; reflection: Reflection }>()
);

export const createReflectionFailure = createAction(
  '[Reflection] Create Failure',
  props<{ error: any }>()
);

export const deleteReflection = createAction(
  '[Reflection] Delete',
  props<{ ayah_id: number; surah_id: number; id: string }>()
);

export const deleteReflectionSuccess = createAction(
  '[Reflection] Delete Success',
  props<{ ayah_id: number; surah_id: number; id: string }>()
);

export const deleteReflectionFailure = createAction(
  '[Reflection] Delete Reflection Failure',
  props<{ error: any }>()
);

export const likeReflection = createAction(
  '[Reflection] Like',
  props<{ ayah_id: number; surah_id: number; id: string }>()
);

export const likeReflectionSuccess = createAction(
  '[Reflection] Like Reflection Success',
  props<{ ayah_id: number; surah_id: number; id: string; likedByMe: boolean; likeCount: number;}>()
);

export const likeReflectionFailure = createAction(
  '[Reflection] Like Reflection Failure',
  props<{ error: any }>()
);

export const unlikeReflection = createAction(
  '[Reflection] Remove Like',
  props<{ ayah_id: number; surah_id: number; id: string }>()
);

export const unlikeReflectionSuccess = createAction(
  '[Reflection] Remove Like Reflection Success',
  props<{ ayah_id: number; surah_id: number; id: string; likedByMe: boolean; likeCount: number;}>()
);

export const unlikeReflectionFailure = createAction(
  '[Reflection] Remove Like Reflection Failure',
  props<{ error: any }>()
);

export const reportReflection = createAction(
  '[Reflection] Report',
  props<{ ayah_id: number; surah_id: number; id: string, reason: string, note: string }>()
);

export const reportReflectionSuccess = createAction(
  '[Reflection] Report Reflection Success',
  props<{ ayah_id: number; surah_id: number; id: string;}>()
);

export const reportReflectionFailure = createAction(
  '[Reflection] Report Reflection Failure',
  props<{ error: any }>()
);