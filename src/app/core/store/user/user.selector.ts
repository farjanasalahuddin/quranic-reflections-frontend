import { createFeatureSelector, createSelector } from "@ngrx/store";
import { UserState } from "./user.reducer";
import { User } from "../../models/user.model";

export const selectUserState =
  createFeatureSelector<UserState>('user');

export const selectIsLoggedIn = 
  createSelector(
    selectUserState,
    state => !!state.currentUser
  );

export const selectCurrentUser =
  createSelector(
    selectUserState,
    state => state.currentUser
  );

export const selectCurrentUserUUID =
  createSelector(
    selectUserState,
    state => state.currentUser?.id
);


export const selectUserLoading =
  createSelector(
    selectUserState,
    state => state.loading
  );

export const selectUserError =
  createSelector(
    selectUserState,
    state => state.error
);

export const selectRegistrationSuccess =
  createSelector(
    selectUserState,
    state => state.registrationSuccess
);

export const selectRegistrationError =
  createSelector(
    selectUserState,
    state => state.registrationError
);

export const selectLoginError =
  createSelector(
    selectUserState,
    state => state.error
);