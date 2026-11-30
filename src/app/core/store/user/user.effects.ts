import { inject, Injectable } from "@angular/core";
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import { UserService } from "src/app/services/user.service";
import { catchError, exhaustMap, switchMap, mergeMap, map, from, filter, forkJoin, of, withLatestFrom, tap } from "rxjs";
import { createUser, createUserFailure, createUserSuccess, deleteUser, deleteUserFailure, deleteUserSuccess, loadCurrentUser, loadCurrentUserFailure, loadCurrentUserSuccess, loginUser, updateUser, updateUserFailure, updateUserSuccess, loginSuccess, loginFailure, logoutUser, logoutSuccess, logoutFailure} from './user.actions';
import { User } from "../../models/user.model";
import { DataSharingService } from "src/app/services/data-sharing.service";


@Injectable()
export class UserEffects {
    private actions$ =  inject(Actions);
    private UserService =  inject(UserService);
    private router = inject(Router);
    private dataSharingService = inject(DataSharingService);

    loadCurrentUser$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loadCurrentUser),
            switchMap(() =>
                this.UserService.getCurrentUser().pipe(
                    map((response: any) =>
                        loadCurrentUserSuccess({
                            user: response
                        })
                    ),
                    catchError(error => 
                        of(loadCurrentUserFailure({
                            error: error.error.msg
                        })
                        )
                    )
                )
            )
        )
    )

    // refreshToken$ = createEffect(() =>
    //   this.actions$.pipe(
    //     ofType(refreshToken),
    //     switchMap(() =>
    //       this.UserService.refreshToken().pipe(
    //         tap(response =>
    //           console.log(response, 'show response here')
    //           ),
    //         map(response =>
    //           refreshTokenSuccess({
    //             accessToken: response.access_token
    //           })
    //         ),
    //         catchError(() =>
    //           of(refreshTokenFailure())
    //         )
    //       )
    //     )
    //   )
    // );

    // refreshTokenSuccess$ = createEffect(
    //   () =>
    //     this.actions$.pipe(
    //       ofType(refreshTokenSuccess),
    //       tap(({ accessToken }) => {
    //         localStorage.setItem('token', accessToken);
    //       }),
    //       map(() => loadCurrentUser())
    //     ),
    // );

    // refreshTokenFailure$ = createEffect(
    //   () =>
    //     this.actions$.pipe(
    //       ofType(refreshTokenFailure),
    //       tap(() => {
    //         localStorage.removeItem('token');
    //         localStorage.removeItem('refreshToken');
    
    //         this.router.navigate(['/home'], {
    //           queryParams: { login: true }
    //         });
    //       })
    //     ),
    //   { dispatch: false }
    // );

    createUser$ = createEffect(() =>
        this.actions$.pipe(
          ofType(createUser),
          tap(() => console.log('Effect triggered')),
          switchMap(action =>
            this.UserService.createUser(action.user).pipe(
              map(createdUser => 
                createUserSuccess({ user: createdUser })
              ),
              catchError(error =>
                of(createUserFailure({ error: 'Registration Failed. ' + error.error?.error + '.' }))
              )
            )
          )
        )
    );

    createUserSuccess$ = createEffect(() =>
      this.actions$.pipe(
        ofType(createUserSuccess),
        tap(() => {
          this.dataSharingService.selectAuthModalState('login');
        })
      ),
      { dispatch: false }
    );

    updateUser$ = createEffect(() =>
        this.actions$.pipe(
          ofType(updateUser),
          switchMap(({ user_id, updated_user }) =>
            this.UserService.updateUser(user_id, updated_user).pipe(
              map((user: User) => updateUserSuccess({ user })),
              catchError(error =>
                of(updateUserFailure({ error }))
              )
            )
          )
        )
    );

    updateUserSuccess$ = createEffect(() =>
      this.actions$.pipe(
        ofType(updateUserSuccess),
        map(() => loadCurrentUser())
      )
    );

    deleteUser$ = createEffect(() =>
        this.actions$.pipe(
          ofType(deleteUser),
          switchMap(({ user_id }) =>
            this.UserService.deleteUser(user_id).pipe(
              map(() => deleteUserSuccess({ user_id })),
              catchError(error =>
                of(deleteUserFailure({ error }))
              )
            )
          )
        )
    );


    deleteUserSuccess$ = createEffect(() =>
      this.actions$.pipe(
      ofType(deleteUserSuccess),
      tap(() => {
          localStorage.removeItem('token');
          localStorage.removeItem('refreshToken');
          this.router.navigate(['/home']);
      })
      ),
      { dispatch: false }
    );

    loginUser$ = createEffect(() =>
        this.actions$.pipe(
          ofType(loginUser),
          tap(() => console.log('login Effect triggered')),
          switchMap(action =>
            this.UserService.loginUser(action.username, action.password).pipe(
              map(response => {
                return loginSuccess({ 
                    accessToken: response.access_token,
                    refreshToken: response.refresh_token
                })
              }
              ),
              catchError(error =>
                of(loginFailure({ 
                  error: error.status === 401 || error.status === 404
                    ? 'Incorrect username or password.'
                    : 'Could not log in. Please try again.'
                 }))
              )
            )
          )
        )
    );

    loginSuccess$ = createEffect(() =>
        this.actions$.pipe(
            ofType(loginSuccess),
            tap(({ accessToken, refreshToken }) => {
                localStorage.setItem('token', accessToken);
                localStorage.setItem('refreshToken', refreshToken);
            }),
            map(() => loadCurrentUser())
        )
    )
    

    logoutUser$ = createEffect(() =>
        this.actions$.pipe(
          ofType(logoutUser),
          switchMap(action =>
            this.UserService.logoutUser().pipe(
              map(() => logoutSuccess()),
              catchError(error =>
                of(logoutFailure({ error: 'Logout failed' }))
              )
            )
          )
        )
    );

    logoutSuccess$ = createEffect(() =>
        this.actions$.pipe(
          ofType(logoutSuccess),
          tap(() => {
              console.log("logout success effects");
              localStorage.removeItem('token');
              localStorage.removeItem('refreshToken');
              this.router.navigate(['/home']);
          })
        ),
        { dispatch: false }
    );


}