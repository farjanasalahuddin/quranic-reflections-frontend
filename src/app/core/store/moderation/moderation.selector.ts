import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ModerationState } from "./moderation.reducer";

export const selectModerationState = createFeatureSelector<ModerationState>('moderation');

export const selectReports = createSelector(
  selectModerationState,
  state => state.reports
);

export const selectReportsLoading = createSelector(
  selectModerationState,
  state => state.loading
);

export const selectReportsTotal = createSelector(
  selectModerationState,
  state => state.total
);

export const selectReportsPage = createSelector(
  selectModerationState,
  state => state.page
);

export const selectReportsTotalPages = createSelector(
  selectModerationState,
  state => Math.max(1, Math.ceil(state.total / state.size))
);

export const selectBusyIds = createSelector(
  selectModerationState,
  state => state.busyIds
);

// everything the moderation page needs, in one object
export const selectModerationPageData = createSelector(
  selectReports,
  selectReportsLoading,
  selectReportsTotal,
  selectReportsPage,
  selectReportsTotalPages,
  selectBusyIds,
  (reports, loading, total, page, totalPages, busyIds) => ({
    reports, loading, total, page, totalPages, busyIds
  })
);
