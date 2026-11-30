import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { UserProfilePageRoutingModule } from './user-profile-routing.module';

import { UserProfilePage } from './user-profile.page';
import { HeaderComponent } from '../header/header.component';
import { AvatarComponent } from '../core/components/avatar/avatar.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    UserProfilePageRoutingModule,
    HeaderComponent,
    AvatarComponent
  ],
  declarations: [UserProfilePage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class UserProfilePageModule {}
