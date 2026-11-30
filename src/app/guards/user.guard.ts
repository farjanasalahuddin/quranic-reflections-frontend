import { Injectable } from "@angular/core";
import { CanActivate, Router } from "@angular/router";
import { Store } from "@ngrx/store";
import { map, Observable, take } from "rxjs";
import { selectCurrentUser } from "../core/store/user/user.selector";

@Injectable({
    providedIn: 'root'
  })
  export class UserGuard implements CanActivate {
  
    constructor(
      private store: Store,
      private router: Router
    ) {}
  
    canActivate(): Observable<boolean> {
      return this.store.select(selectCurrentUser).pipe(
        take(1),
        map(user => {
          if (!user) {
            this.router.navigate(['/home'], {
              queryParams: { login: true }
            });
            return false;
          }
  
          return true;
        })
      );
    }
  }