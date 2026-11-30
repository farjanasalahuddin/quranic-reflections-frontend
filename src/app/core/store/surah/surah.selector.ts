import { createFeatureSelector, createSelector } from "@ngrx/store";
import { SurahState } from "./surah.reducer";
import { ReflectionState } from "../reflection/reflection.reducer";
import { selectAyahsState, selectUpdatedAyahsList, selectUpdatedAyahsWithSurahs } from "../ayah/ayah.selector";

export const selectSurahsState = createFeatureSelector<SurahState>('allSurahs');
export const selectReflectionsState = createFeatureSelector<ReflectionState>('reflections');

export const selectAllSurahs = createSelector(
    selectSurahsState,
    state => state.allSurahs
);

export const selectSurahsLoading = createSelector(
    selectSurahsState,
    state => state.loading
);

// 2️⃣ Array selector
export const selectSurahList = createSelector(
    selectSurahsState,
    (state) => state.allSurahs   // 👈 THIS is the array
  );


// export const selectedSurahInfo = createSelector(
//     selectAyahsState,
//     selectSurahList,
//     (state, surahs) => {
//         const surahId = state.surah;
//     return surahs.find(surah => surah.sura_no === surahId) || null;
//     }
// );

export const selectSingleSurah = createSelector(
    selectSurahsState,
    state => state.selectedAyahs
);

export const selectSingleSurahLoading = createSelector(
    selectSurahsState,
    state => state.loading
);

// export const selectAyah = createSelector(
//     selectSurahsState,
//     state => state.selectedAyahs
// );
