import { Component, OnInit } from '@angular/core';
import { Action, Store } from '@ngrx/store';
import { selectCurrentUser } from '../core/store/user/user.selector';
import { deleteUser, updateUser, updateUserSuccess } from '../core/store/user/user.actions';
import { UpdateUser, User } from '../core/models/user.model';
import { take } from 'rxjs';
import { formatDate } from '@angular/common';
import { Actions, ofType } from '@ngrx/effects';
import { COUNTRIES } from 'src/assets/constants/country-list.constants';


@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.page.html',
  styleUrls: ['./user-profile.page.scss'],
  standalone: false
})
export class UserProfilePage implements OnInit {

  countryOptions = {
    cssClass: 'country-popover'
  };

  countries = COUNTRIES;

  updateButtonText = 'Update Profile';
  updateProfile = false;
  currentUser$ = this.store.select(selectCurrentUser);
  currentUser: User | null = null;
  updatedUser: UpdateUser| null = null;


  username = '';
  fname = '';
  lname = '';
  email = '';
  newpass = '';
  gender = '';
  dob = '';
  phone = '';
  phone_code = '';
  country = '';
  country_code = '';


  alertButtons = [
    {
      text: 'Cancel',
      cssClass: 'alert-button-cancel',
      role: 'cancel',
    },
    {
      text: 'Delete Account',
      cssClass: 'alert-button-confirm',
      role: 'destructive',
      handler: () => {
        this.deleteAccount();
      }
    }
  ];

  constructor(private store: Store, private actions$: Actions) { }

  ngOnInit() {
    this.currentUser$.subscribe(user => {
      if (!user) return;
      this.currentUser = user;
      this.username = user.username ?? ''
      this.fname = user.first_name ?? ''
      this.lname = user.last_name ?? ''
      this.email = user.email ?? ''
      this.gender = user.gender ?? ''
      this.dob = user.date_of_birth ?? ''
      this.country_code = user.country_code ?? ''
      this.phone = user.phone_number ?? ''
      this.country = user.country ?? ''
    });

    this.actions$.pipe(
      ofType(updateUserSuccess),
      take(1)
    ).subscribe(() => {
        this.updateProfile = false;
        this.updateButtonText = 'Update Profile';
      });
    }

  deleteAccount() {
    this.currentUser$
        .pipe(take(1))
        .subscribe(user => {
            if (user?.id) {
                this.store.dispatch(deleteUser({ user_id: user.id }));
              }
            });
  }

  toggleUpdateForm(){
    this.updateProfile = !this.updateProfile;
    this.updateButtonText = this.updateProfile ? 'Cancel' : 'Update Profile';
  } 

  saveUpdateProfile(){
    console.log('enter saveUpdateProfile');
    this.updatedUser = {
      "first_name": this.fname,
      "last_name": this.lname,
      "country_code": this.country_code,
      "phone_number": this.phone,
      "country": this.country,
    };
    this.currentUser$
    .pipe(take(1))
    .subscribe(user => {
        if (user?.id && this.updatedUser) {
            this.store.dispatch(updateUser({ user_id: user.id, updated_user: this.updatedUser }));
          }
        });
  }

}
