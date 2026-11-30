import { CommonModule, formatDate } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { trigger, transition, style, animate } from '@angular/animations';
import { DataSharingService } from 'src/app/services/data-sharing.service';
import { Store } from '@ngrx/store';
import { User } from '../../models/user.model';
import { createUser } from '../../store/user/user.actions';
import { selectRegistrationError, selectRegistrationSuccess } from '../../store/user/user.selector';
import { filter, take } from 'rxjs';
import { COUNTRIES } from 'src/assets/constants/country-list.constants';
import { UserService } from 'src/app/services/user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ]
})
export class RegisterComponent  implements OnInit {

  countryOptions = {
    cssClass: 'country-popover'
  };

  countries = COUNTRIES;

  username = '';
  fname = '';
  lname = '';
  email = '';
  newpass = '';
  gender = '';
  dob = new Date();
  phone = '';
  phone_code = '';
  country = '';
  country_code = '';

  newUser: User = {
    username: '',
    password: '',
    first_name: '',
    last_name: '',
    email: '',
    country_code: '',
    phone_number: '',
    gender: '',
    date_of_birth: '',
    country: '',
    // privilege: 'user'
  };

  today = new Date();

  maxDate = new Date(
    this.today.getFullYear() - 10,
    this.today.getMonth(),
    this.today.getDate()
  )
  .toISOString()
  .split('T')[0];

  // registrationSuccess$ = this.store.select(selectRegistrationSuccess);
  registrationError$ = this.store.select(selectRegistrationError);

  usernameExists = false;
  usernameTimeout: any;

  emailExists = false;
  emailTimeout: any;

  phoneExists = false;
  phoneTimeout: any;

  constructor(private modalController: ModalController, private dataSharingService: DataSharingService, private store: Store, private userService: UserService,) { }

  ngOnInit() {}

  get isRegisterFormIncomplete(): boolean {
    return !this.fname || !this.lname || !this.email || !this.newpass;
  }

  checkUsername() {
    clearTimeout(this.usernameTimeout);
    
    if (!this.username?.trim()) {
        this.usernameExists = false;
    return;
    }
  
    this.usernameTimeout = setTimeout(() => {
      this.userService.checkUsername(this.username)
        .subscribe(exists => {
          this.usernameExists = exists;
        });
    }, 500);
  }

  checkEmail() {
    clearTimeout(this.emailTimeout);
    
    if (!this.email?.trim()) {
        this.emailExists = false;
    return;
    }
  
    this.emailTimeout = setTimeout(() => {
      this.userService.checkEmail(this.email)
        .subscribe(exists => {
          this.emailExists = exists;
        });
    }, 500);
  }

  async register() {
    // Implement your login logic here, e.g., call an authentication service
    console.log('Registering with:', this.fname, this.lname, this.email);

    this.newUser = {
      username: this.username,
      password: this.newpass,
      first_name: this.fname,
      last_name: this.lname,
      email: this.email,
      country_code: this.country_code,
      phone_number: this.phone,
      gender: this.gender,
      date_of_birth: formatDate(this.dob, 'yyyy-MM-dd', 'en-US'),
      country: this.country,
      // privilege: 'user'
    };
    // console.log("create new reflection", this.newReflectionText);
    this.store.dispatch(createUser({ user: this.newUser }));
    // Dismiss the modal after successful login
    // await this.modalController.dismiss({ loggedIn: true });
  }

  selectLogin(){
    this.dataSharingService.selectAuthModalState('login');
  }

}

