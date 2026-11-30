import { createActionGroup, emptyProps, props, createAction } from '@ngrx/store';
import { UpdateUser, User } from '../../models/user.model';

// Load Current User
export const loadCurrentUser = createAction ('[User] Load User');

export const loadCurrentUserSuccess = createAction (
  '[User] Load User Success',
  props<{user: User}>()
);

export const loadCurrentUserFailure = createAction(
  '[User] Load User Failure',
  props<{ error: any }>()
);

//Refresh Tokens
// export const refreshToken = createAction(
//   '[User] Refresh Token'
// );

// export const refreshTokenSuccess = createAction(
//   '[User] Refresh Token Success',
//   props<{ accessToken: string }>()
// );

// export const refreshTokenFailure = createAction(
//   '[User] Refresh Token Failure'
// );

// Create User
export const createUser = createAction(
  '[User] Create',
  props<{ user: User }>()
);

export const createUserSuccess = createAction(
  '[User] Create Success',
  props<{ user: User }>()
);

export const createUserFailure = createAction(
  '[User] Create Failure',
  props<{ error: any }>()
);

// Update User
export const updateUser = createAction(
  '[User] Update User',
  props<{ user_id: string, updated_user: UpdateUser }>()
);

export const updateUserSuccess = createAction(
  '[User] Update User Success',
  props<{ user: User }>()
);

export const updateUserFailure = createAction(
  '[User] Update User Failure',
  props<{ error: string }>()
);

// Delete User
export const deleteUser = createAction(
  '[User] Delete',
  props<{ user_id: string }>()
);

export const deleteUserSuccess = createAction(
  '[User] Delete User Success',
  props<{ user_id: string }>()
);

export const deleteUserFailure = createAction(
  '[User] Delete User Failure',
  props<{ error: any }>()
);

// Login User
export const loginUser = createAction(
  '[User] Login',
  props<{ 
    username: string;
    password: string;
  }>()
);

export const loginSuccess = createAction(
  '[User] Login User Success',
  props<{ 
    accessToken: string;
    refreshToken: string;
  }>()
);

export const loginFailure = createAction(
  '[User] Login User Failure',
  props<{ error: any }>()
);

// Login User
export const logoutUser = createAction('[User] Logout');

export const logoutSuccess = createAction('[User] Logout User Success');

export const logoutFailure = createAction(
  '[User] Logout User Failure',
  props<{ error: any }>()
);