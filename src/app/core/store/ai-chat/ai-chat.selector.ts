import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AiChatState } from "./ai-chat.reducer";
import { Ayah } from "../../models/ayah.model";
import { selectSurahList } from "../surah/surah.selector";
import { selectReflectionList } from "../reflection/reflection.selector";
// import { selectSurahsState, selectSurahList } from "../surah/surah.selector";

export const selectAiChatState = createFeatureSelector<AiChatState>('aiChat');


export const selectFilterSources = createSelector(
  selectAiChatState,
  state => state.filterSources
);
