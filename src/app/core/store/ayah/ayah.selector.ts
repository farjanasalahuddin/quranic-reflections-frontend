import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AyahState } from "./ayah.reducer";
import { Ayah } from "../../models/ayah.model";
import { selectSurahList } from "../surah/surah.selector";
import { selectReflectionList } from "../reflection/reflection.selector";
// import { selectSurahsState, selectSurahList } from "../surah/surah.selector";

export const selectAyahsState = createFeatureSelector<AyahState>('ayahs');

export const selectUpdatedAyahs = createSelector(
    selectAyahsState,
    state => state.ayahs
);

export const selectUpdatedAyahsList = createSelector(
    selectAyahsState,
    (state) => {
      return state.ayahs
    }   // 👈 THIS is the array
);

export const selectUpdatedAyahsLoading = createSelector(
    selectAyahsState,
    state => state.loading
);

export const selectUpdatedAyahsWithSurahs = createSelector(
    selectUpdatedAyahsList,
    selectSurahList,
    (ayahs, surahs): Ayah[] => {
      return ayahs.map(ayah => ({
        ...ayah,
        surah: surahs.find(surah => surah.sura_no === ayah.surah_id)
      }))
    }
);

export const selectAyahsWithReflectionsAndSurahs = createSelector(
    selectUpdatedAyahsWithSurahs,
    selectReflectionList,
    (ayahs, reflections) => {
      console.log("selector AyahsWithReflectionsAndSurahs recomputed");
      return ayahs.map(ayah => ({
        ...ayah,
        reflections: reflections.filter(
          r => 
            r.ayah_id === ayah.ayah_id &&
            r.surah_id === ayah.surah_id
        )
      }));
    }
);

export const selectAyahsDetails = createSelector(
  selectAyahsState,
  state => ({ size: state.query.pageSize,
              totalRes: state.totalRes,
              totalPages: Math.ceil(state.totalRes / state.query.pageSize),
              surah: state.query.surah
            })
);

export const selectQuery = createSelector(
  selectAyahsState,
  (state: AyahState) => state.query 
);

export const selectFilterText = createSelector(
  selectAyahsState,
  state => state.query.filterText
);
// export const selectCurrentState = createSelector(
//   selectAyahsState,
//   (state) => state.appState
// );

// export const selectSearchText = createSelector(
//   selectAyahsState,
//   (appState) => appState?.filterText ?? ''
// );

// export const selectQueryMode = createSelector(
//   selectAyahsState,
//   (appState) => appState?.queryMode ?? 'keyword'
// );

// export const selectPage = createSelector(
//   selectAyahsState,
//   (appState) => appState?.page ?? 1
// );

// export const selectSurahId = createSelector(
//   selectAyahsState,
//   (appState) => appState?.surah
// );