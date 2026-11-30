import { createReducer, on } from '@ngrx/store';
// import { UserActions } from './user.actions';
import { User } from '../../models/user.model';
import { createUser, createUserFailure, createUserSuccess, deleteUser, deleteUserFailure, deleteUserSuccess, loadCurrentUser, loadCurrentUserFailure, loadCurrentUserSuccess, loginFailure, loginSuccess, loginUser, logoutFailure, logoutSuccess, logoutUser, updateUser, updateUserFailure, updateUserSuccess } from './user.actions';


export interface UserState {
    currentUser: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    loading: boolean;
    registrationSuccess: boolean;
    registrationError: string | null;
    userLoadError: string | null;
    error: string | null;
}

export const initialState: UserState = {
    currentUser: null,
    accessToken: null,
    refreshToken: null,
    isAuthenticated: false,
    loading: false,
    registrationSuccess: false,
    registrationError: null,
    userLoadError: null,
    error: null
};

export const userReducer = createReducer(
    initialState,

    //Load
    on(loadCurrentUser, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(loadCurrentUserSuccess, (state, {user}) => ({
        ...state,
        currentUser: user,
        loading: false
    })),
    on(loadCurrentUserFailure, (state, {error}) => ({
        ...state,
        loading: false,
        userLoadError: error
    })),

    //Create
    on(createUser, (state) => ({
        ...state,
        loading: true,
        registrationSuccess: false,
        error: null
    })),
    on(createUserSuccess, (state, {user}) => ({
        ...state,
        currentUser: user,
        loading: false,
        registrationSuccess: true
    })),
    on(createUserFailure, (state, {error}) => ({
        ...state,
        loading: false,
        registrationSuccess: false,
        registrationError: error
    })),

    //Update
    on(updateUser, (state) => ({
        ...state,
        loading: true,
    })),
    on(updateUserSuccess, (state, {user}) => ({
        ...state,
        currentUser: user,
        loading: false
    })),
    on(updateUserFailure, (state, {error}) => ({
        ...state,
        loading: false,
        error
    })),

    //Delete
    on(deleteUser, (state) => ({
        ...state,
        loading: true,
    })),
    on(deleteUserSuccess, (state) => ({
        ...state,
        currentUser: null,
        loading: false
    })),
    on(deleteUserFailure, (state, {error}) => ({
        ...state,
        loading: false,
        error
    })),

    //Login
    on(loginUser, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(loginSuccess, (state, {accessToken, refreshToken}) => ({
        ...state,
        loading: false,
        accessToken,
        refreshToken,
        isAuthenticated: true,
        error: null
        })),
    on(loginFailure, (state, {error}) => ({
        ...state,
        loading: false,
        isAuthenticated: false,
        error
    })),

    //Logout
    on(logoutUser, (state) => ({
        ...state,
        loading: true,
        error: null
    })),
    on(logoutSuccess, (state) => ({
        ...state,
        loading: false,
        currentUser: null,
        accessToken: null,
        refreshToken: null,
        isAuthenticated: false,
        error: null
    })),
    on(logoutFailure, (state, {error}) => ({
        ...state,
        loading: false,
        error
    })),

);
