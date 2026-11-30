import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { trigger, transition, style, animate } from '@angular/animations';
import { DataSharingService } from 'src/app/services/data-sharing.service';
import { Store } from '@ngrx/store';
import { selectCurrentUser, selectLoginError, selectRegistrationSuccess } from '../../store/user/user.selector';
import { loadCurrentUserSuccess, loginFailure, loginUser } from '../../store/user/user.actions';
import { Actions, ofType } from '@ngrx/effects';
import { take } from 'rxjs';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ]
})
export class LoginComponent  implements OnInit {

  username = '';
  password = '';
  state = 'login';

  registrationSuccess$ = this.store.select(selectRegistrationSuccess);

  // loginError$ = this.store.select(selectlogi);
  currentUser$ = this.store.select(selectCurrentUser);
  private actions$ = inject(Actions);
  loginError$ = this.store.select(selectLoginError);

  constructor(private modalController: ModalController, private dataSharingService: DataSharingService, private store: Store) { }

  ngOnInit() {
  }

  get isLoginFormIncomplete(): boolean {
    return !this.username || !this.password;
  }

  async login() {
    // Implement your login logic here, e.g., call an authentication service
    // console.log('Logging in with:', this.username, this.password);
    this.store.dispatch(loginUser({ username: this.username, password: this.password }));
    // wait for whichever comes first: the user loaded (success) or the login failed
    this.actions$.pipe(
      ofType(loadCurrentUserSuccess, loginFailure),
      take(1)
    ).subscribe(async action => {
      if (action.type === loadCurrentUserSuccess.type) {
        await this.modalController.dismiss({ loggedIn: true });
      }
      // on loginFailure the modal stays open and loginError$ shows the message
    });
  }

  async dismissModal() {
    await this.modalController.dismiss();
  }

  selectRegister(){
    this.dataSharingService.selectAuthModalState('register');
  }

  selectForgotPassword(){
    this.dataSharingService.selectAuthModalState('forgotPassword');
  }

}
