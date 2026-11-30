import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpInterceptor, HttpRequest, HttpHandler, HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize, map, shareReplay, switchMap, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { User } from '../core/models/user.model';
import { Store } from '@ngrx/store';
// import { refreshToken } from '../core/store/user/user.actions';
import { UserService } from './user.service';
import { logoutSuccess } from '../core/store/user/user.actions';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private authUrl = 'https://api.example.com/auth';

  constructor(private http: HttpClient) {}

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

const AUTH_URLS = ['/user/login', '/user/refresh', '/user/create_user', '/user/request-password-reset', '/user/reset-password'];

// holds the refresh call while it's running, so every request that gets a 401 waits for the same one
let refreshRequest$: Observable<{ access_token: string; refresh_token?: string }> | null = null;

export const AuthInterceptor: HttpInterceptorFn = (req,next) => {
    const store = inject(Store);
    const userService = inject(UserService);
    if (req.url.includes(environment.fanarApiUrl) || AUTH_URLS.some(url => req.url.includes(url))) {
      return next(req);
    }
    const token = localStorage.getItem('token');
    console.log("Calling Interceptor");
    if (token) {
      req = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
    }
    return next(req).pipe(
      catchError((error: HttpErrorResponse) => {
        console.log("error in http");
        if (error.status === 401 && localStorage.getItem('refreshToken')) {
          console.log('Access token expired');

          if (!refreshRequest$) {
            refreshRequest$ = userService.refreshToken().pipe(
              tap(response => {
                localStorage.setItem('token', response.access_token);
                if (response.refresh_token) {
                  localStorage.setItem('refreshToken', response.refresh_token);
                }
              }),
              finalize(() => {
                refreshRequest$ = null;
              }),
              shareReplay(1)
            );
          }

          return refreshRequest$.pipe(
            switchMap(response => {
              const newToken = response.access_token;
              const retryRequest = req.clone({
                  setHeaders: {
                      Authorization: `Bearer ${newToken}`
                  }
              });
              return next(retryRequest);
            }),
            catchError(refreshError => {
                console.log('Refresh token expired, logging out');
                store.dispatch(logoutSuccess());
                return throwError(() => refreshError);
            })
          );
        }
            
        return throwError(() => error);
        })
    );
  };