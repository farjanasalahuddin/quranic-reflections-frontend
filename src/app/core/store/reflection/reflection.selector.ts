import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ReflectionState } from "./reflection.reducer";
import { Reflection, ReflectionWithSurah } from "../../models/reflection.model";
import { selectSurahsState, selectSurahList } from "../surah/surah.selector";

export const selectReflectionsState = createFeatureSelector<ReflectionState>('reflections');

export const selectAllReflections = createSelector(
    selectReflectionsState,
    state => state.reflections
);

export const selectReflectionList = createSelector(
    selectReflectionsState,
    (state) => state.reflections   // 👈 THIS is the array
);

export const selectReflectionsWithSurah = createSelector(
    selectReflectionList,
    selectSurahList,
    (reflections, surahs): ReflectionWithSurah[] =>
      reflections.map(reflection => ({
        ...reflection,
        surah: surahs.find(surah => surah.sura_no === reflection.surah_id)
        // surah: surahs[reflection.surah_id]
      }))
);

export const selectReflectionsLoading = createSelector(
    selectReflectionsState,
    state => state.loading
);