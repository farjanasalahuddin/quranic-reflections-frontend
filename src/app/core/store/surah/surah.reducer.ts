import { createReducer, on } from '@ngrx/store';
import { Surah } from '../../models/surah.model';
import { loadAyah, loadAyahSuccess, loadSingleSurah, loadSingleSurahSuccess, loadSurahInfo, loadSurahInfoSuccess, loadSurahs, loadSurahsSuccess } from './surah.actions';
import { Ayah } from '../../models/ayah.model';

// export const surahFeatureKey = 'surahs';

export interface SurahState {
    allSurahs: Surah[];
    selectedSurah: Surah;
    selectedAyahs: Ayah[];
    loading: boolean
}

export const initialState: SurahState = {
    allSurahs: [],
    selectedSurah: {
        city_of_revelation: '',
        english_name: '',
        english_translation: '',
        name: '',
        no_of_ayah: 0,
        sura_no: 0
    },
    selectedAyahs: [],
    loading: false,
};


export const surahReducer = createReducer(
    initialState,
    on(loadSurahs, (state) => ({
        ...state,
        loading: true,
    })),
    on(loadSurahsSuccess, (state, { allSurahs }) => ({
        ...state,
        allSurahs,
        loading: false
    })),
    on(loadSurahInfo, (state, { surahId }) => ({
        ...state,
        loading: true,
    })),
    on(loadSurahInfoSuccess, (state, { surah }) => ({
        ...state,
        selectedSurah: surah,
        loading: false
    })),
    on(loadSingleSurah, (state, { surahId }) => ({
        ...state,
        loading: true
    })),
    on(loadSingleSurahSuccess, (state, { surah }) => ({
        ...state,
        selectedAyahs: surah,
        loading: false
    })),
    on(loadAyah, (state, { surahId, ayahId }) => ({
        ...state,
        loading: true
    })),
    on(loadAyahSuccess, (state, { ayah }) => ({
        ...state,
        selectedAyahs: [...state.selectedAyahs, ayah],
        loading: false
    })),
)