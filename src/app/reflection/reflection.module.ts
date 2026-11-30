import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReflectionPageRoutingModule } from './reflection-routing.module';

import { ReflectionPage } from './reflection.page';
import { HeaderComponent } from '../header/header.component';
import { AyahCardComponent } from '../core/components/ayah-card/ayah-card.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReflectionPageRoutingModule,
    HeaderComponent,
    AyahCardComponent,
  ],
  declarations: [ReflectionPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ReflectionPageModule {}
