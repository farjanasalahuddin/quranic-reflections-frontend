
import { createAction, props } from '@ngrx/store';


export const updateSources = createAction(
  '[AI Chat] Update Sources',
  props<{ sources: string[] }>()
);
