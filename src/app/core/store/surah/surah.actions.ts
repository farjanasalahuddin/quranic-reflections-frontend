import { props, createAction } from '@ngrx/store';
import { Surah } from '../../models/surah.model';

export const loadSurahs = createAction ('[Surah] Load Surahs');
export const loadSurahsSuccess = createAction (
  '[Surah] Load Surahs Success',
  props<{allSurahs: Surah[]}>()
);
export const loadSurahInfo = createAction (
  '[Surah] Load Surah Info',
  props<{surahId: number}>()
);
export const loadSurahInfoSuccess = createAction (
  '[Surah] Load Surah Info Success',
  props<{surah: any}>()
);
export const loadSingleSurah = createAction (
  '[Surah] Load Single Surah',
  props<{surahId: number}>()
);
export const loadSingleSurahSuccess = createAction (
  '[Surah] Load Single Surahs Success',
  props<{surah: any}>()
);
export const loadAyah = createAction (
  '[Ayah] Load Ayah',
  props<{surahId: number; ayahId: number}>()
);
export const loadAyahSuccess = createAction (
  '[Ayah] Load Ayah Success',
  props<{ayah: any}>()
);