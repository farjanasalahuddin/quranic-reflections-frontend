import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalController } from '@ionic/angular';
import { IonicModule } from '@ionic/angular';
import { trigger, transition, style, animate } from '@angular/animations';
import { LoginComponent } from '../login/login.component';
import { RegisterComponent } from '../register/register.component';
import { DataSharingService } from 'src/app/services/data-sharing.service';
import { ForgotPasswordComponent } from '../forgot-password/forgot-password.component';
import { ResetPasswordComponent } from '../reset-password/reset-password.component';


@Component({
  selector: 'app-auth-modal',
  templateUrl: './auth-modal.component.html',
  styleUrls: ['./auth-modal.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent
  ],
  animations: [
    trigger('fadeAnimation', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        style({ opacity: 1 }),
        animate('500ms ease-out', style({ opacity: 0 }))
      ])
    ]),
    trigger('slideIn', [
      transition(':enter', [ // Animation for when the element enters the DOM
        style({ transform: 'translateX(-100%)' }), // Start hidden off-screen to the left
        animate('1000ms ease-out', style({ transform: 'translateX(0)' })) // Animate to its final position
      ]),
      // transition(':leave', [ // Animation for when the element leaves the DOM
      //   animate('500ms ease-out', style({ transform: 'translateX(-20%)' })) // Animate back off-screen to the left
      // ])
    ])
  ]
})
export class AuthModalComponent  implements OnInit {

  authModalState = 'login';

  constructor(private modalController: ModalController, private dataSharingService: DataSharingService) { }

  ngOnInit() {
    this.dataSharingService.currentAuthModalState.subscribe(state => this.authModalState = state);
    console.log("opening modal", this.authModalState)
  }

  async dismissModal() {
    await this.modalController.dismiss();
  }

}
