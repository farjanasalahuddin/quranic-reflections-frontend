import { createReducer, on } from '@ngrx/store';
import { Ayah } from '../../models/ayah.model';
import { 
    loadUpdatedAyahs, loadUpdatedAyahsSuccess,
    loadAyahDetailsSuccess,
    loadAyahReflectionsSuccess,
    updateQuery,
    createReflectionSuccess,
    deleteReflectionSuccess,
    likeReflectionSuccess,
    unlikeReflectionSuccess
} from './ayah.actions';

export const ayahFeatureKey = 'ayahs';

export interface AyahQuery {
    queryMode: string;
    filterText: string;
    surah: number;
    page: number;
    pageSize: number;
}

export interface AyahState {
    ayahs: Ayah[];
    query: AyahQuery;
    loading: boolean;
    totalRes: number
}

export const initialState: AyahState = {
    ayahs: [],
    query: {
      queryMode: 'homepage',
      filterText: '',
      surah: 0,
      page: 1,
      pageSize: 10
    },
    loading: false,
    totalRes: 0
};

export const ayahReducer = createReducer(
    initialState,
    on(updateQuery, (state, { query }) => ({
      ...state,
      query: {
        ...state.query,
        ...query   // 🔥 merge updates
      },
      loading: true
    })),
    on(loadUpdatedAyahs, (state, { filterText, queryMode }) => ({
        ...state,
        filterText: filterText,
        queryMode: queryMode,
        loading: true,
    })),
    on(loadUpdatedAyahsSuccess, (state, { ayahs, surah, queryMode, page, pageSize, totalRes }) => {
      
        return {
          ...state,
          ayahs: ayahs.map(a => ({
            ...a,
          //   arabic_text: '',           // placeholder
            english_translation: '',   
            english_transliteration: '', 
            reflections: [],           // ← initialize empty array here
          })),
          loading: false,
          query: {
            ...state.query,
            page,
            pageSize,
          },
          totalRes
        }
    }),
    on(loadAyahDetailsSuccess, (state, { ayah }) => ({
        ...state,
        ayahs: state.ayahs.map(a =>
            a.ayah_id === ayah.ayah_id && a.surah_id === ayah.surah_id
              ? { ...a, ...ayah }  // merge Arabic, English
              : a
          )
    })),
    on(loadAyahReflectionsSuccess, (state, { ayah_id, surah_id, reflections }) => ({
        ...state,
        ayahs: state.ayahs.map(ayah =>
          ayah.ayah_id === ayah_id && ayah.surah_id === surah_id
            ? {
                ...ayah,
                reflections: [...(ayah.reflections || []), ...reflections],
              }
            : ayah
        )
    })),
    on(createReflectionSuccess, (state, { ayah_id, surah_id, reflection }) => ({
      ...state,
      ayahs: state.ayahs.map(ayah =>{
        return ayah.ayah_id === ayah_id && ayah.surah_id === surah_id
        ? {
            ...ayah,
            reflections: [
              reflection,
              ...(ayah.reflections ?? [])
            ]
          }
        : ayah

      }
      )
    })),

    on(deleteReflectionSuccess, (state, { ayah_id, surah_id, id }) => {
      const updatedAyahs = state.ayahs
        .map(ayah => {
          if (ayah.ayah_id === ayah_id && ayah.surah_id === surah_id) {
            return {
              ...ayah,
              reflections: ayah.reflections.filter(r => r.id !== id)
            };
          }
          return ayah;
        })
        .filter(ayah => ayah.reflections.length > 0); // 👈 remove empty ayahs
    
      return {
        ...state,
        ayahs: updatedAyahs
      };
    }),

    on(likeReflectionSuccess, (state, { ayah_id, surah_id, id, likedByMe, likeCount }) => {
      const updatedAyahs = state.ayahs
        .map(ayah => {
          if (ayah.ayah_id === ayah_id && ayah.surah_id === surah_id) {
            return {
              ...ayah,
              reflections: ayah.reflections.map(reflection => {
                  if (reflection.id === id) {
                    return {
                        ...reflection,
                        liked_by_me: likedByMe,
                        like_count: likeCount
                    };
                  }
                return reflection;
              })
            };
          }
          return ayah;
        })
    
      return {
        ...state,
        ayahs: updatedAyahs
      };
    }),

    on(unlikeReflectionSuccess, (state, { ayah_id, surah_id, id, likedByMe, likeCount }) => {
      const updatedAyahs = state.ayahs
        .map(ayah => {
          if (ayah.ayah_id === ayah_id && ayah.surah_id === surah_id) {
            return {
              ...ayah,
              reflections: ayah.reflections.map(reflection => {
                  if (reflection.id === id) {
                    return {
                        ...reflection,
                        liked_by_me: likedByMe,
                        like_count: likeCount
                    };
                  }
                return reflection;
              })
            };
          }
          return ayah;
        })
    
      return {
        ...state,
        ayahs: updatedAyahs
      };
    }),

  //   on(likeReflectionSuccess, (state, { id, likedByMe, likeCount }) => ({
  //     const updatedAyahs = state.ayahs
  //       .map(ayah => {
  //         if (ayah.ayah_id === ayah_id && ayah.surah_id === surah_id) {
  //         return {
  //           ...ayah,
  //           reflections: ayah.reflections.filter(r => r.id !== id)
  //         };
  //       }
  //       return ayah;
  //     })
  //     ...state,
  //     reflections: state.reflections.map(reflection => 
  //         reflection.id === id
  //         ? {
  //             ...reflection,
  //             liked_by_me: likedByMe,
  //             like_count: likeCount
  //         }
  //         : reflection
  //     )
  // }))

)