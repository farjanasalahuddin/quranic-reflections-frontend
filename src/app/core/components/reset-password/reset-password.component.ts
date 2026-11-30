import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { DataSharingService } from 'src/app/services/data-sharing.service';
import { UserService } from 'src/app/services/user.service';
import { FormsModule } from '@angular/forms';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ]
})
export class ResetPasswordComponent  implements OnInit {

  resetcode=this.dataSharingService.passwordResetCode;
  newpass = "";
  error_message = "";
  success_message = "";
  uuid_token = "";

  constructor(private router: Router, private userService: UserService, private dataSharingService: DataSharingService) { }

  ngOnInit() {}

  get isNewPassFormIncomplete(): boolean {
    return !this.newpass || !this.resetcode;
  }

  resetPassword(){
    this.userService.resetPassword(this.resetcode, this.newpass)
    .subscribe({
      next: response => {
          this.error_message = ''
          this.success_message = 'Password reset successfully'
          this.router.navigate(['/home']);
          this.selectLogin();
      },
      error: err => {
        if (err.error?.details?.new_password) {
          this.error_message = err.error.details.new_password.join(' ');
        }
        else if (err.error?.error) {
          this.error_message = err.error.error;
        }
        else {
          this.error_message = 'Something went wrong';
        }
      }
    });
  }

  selectRegister(){
    this.dataSharingService.selectAuthModalState('register');
  }

  selectLogin(){
    this.dataSharingService.selectAuthModalState('login');
  }

}
