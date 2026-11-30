import { createReducer, on } from '@ngrx/store';
// import { ReflectionActions } from './reflection.actions';
import { Reflection } from '../../models/reflection.model';
import { loadReflections, loadReflectionsSuccess } from './reflection.actions';
import { createReflectionSuccess, deleteReflectionSuccess} from '../ayah/ayah.actions';

export const reflectionFeatureKey = 'reflections';

export interface ReflectionState {
    reflections: Reflection[];
    filterText: string;
    loading: boolean
}

export const initialState: ReflectionState = {
    reflections: [],
    filterText: '',
    loading: false
};

export const reflectionReducer = createReducer(
    initialState,
    on(loadReflections, (state, { filterText }) => ({
        ...state,
        filterText: filterText,
        loading: true,
    })),

    on(loadReflectionsSuccess, (state, { reflections }) => ({
        ...state,
        reflections,
        loading: false
    })),

    // on(createReflectionSuccess, (state, { reflection }) => ({
    //     ...state,
    //     reflections: [reflection, ...state.reflections]
    // })),

    // on(deleteReflectionSuccess, (state, { id }) => ({
    //     ...state,
    //     reflections: state.reflections.filter(reflection => reflection.id !== id)
    // })),

)