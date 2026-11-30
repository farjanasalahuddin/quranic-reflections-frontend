import { createReducer, on } from '@ngrx/store';
import { Ayah } from '../../models/ayah.model';
import { updateSources } from './ai-chat.actions';


export interface AiChatState {
  filterSources: string[];
}

export const initialState: AiChatState = {
  filterSources: ['quran']
};

export const aiChatReducer = createReducer(
  initialState,

  on(updateSources, (state, { sources }) => ({
    ...state,
    filterSources: sources
  }))
);
