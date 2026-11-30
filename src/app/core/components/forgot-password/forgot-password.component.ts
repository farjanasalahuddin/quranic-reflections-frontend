import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonicModule, ModalController } from '@ionic/angular';
import { DataSharingService } from 'src/app/services/data-sharing.service';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ]
})
export class ForgotPasswordComponent  implements OnInit {

  email = '';
  newpass = '';
  error_message = "";
  success_message = "";
  status_request = true;
  uuid_token = "";

  constructor(
    private router: Router,
    private modalController: ModalController,
    private dataSharingService: DataSharingService,
    private userService: UserService
  ) { }

  ngOnInit() {}

  get isResetFormIncomplete(): boolean {
    return !this.email;
  }

  get isNewPassFormIncomplete(): boolean {
    return !this.newpass;
  }

  async requestResetPassword() {
    // Implement your login logic here, e.g., call an authentication service
    // console.log('Requesting reset password:', this.email);
    this.userService.requestResetPassword(this.email)
    .subscribe({
      next: response => {
          this.error_message = ''
          this.success_message = "If an account exists for " + this.email
                                + ", we've emailed a reset code. It works for 30 minutes."
          this.status_request = false;
          this.uuid_token = response.token;
          // console.log('uuid_token saved', this.uuid_token);
      },
      error: error => {
        if (error.status === 404) {
          this.error_message = 'Email not found!'
        }
      }
    });
    // Dismiss the modal after successful login
    // await this.modalController.dismiss({ loggedIn: true });
  }

  haveCode() {
    this.router.navigate(
      ['/home'],
      {
        queryParams: {
          auth: 'reset-password',
          token: ''
        }
      }
    );
  }

  selectRegister(){
    this.dataSharingService.selectAuthModalState('register');
  }

  selectLogin(){
    this.dataSharingService.selectAuthModalState('login');
  }

}
