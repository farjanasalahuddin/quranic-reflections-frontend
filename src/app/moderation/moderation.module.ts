import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ModerationPageRoutingModule } from './moderation-routing.module';

import { ModerationPage } from './moderation.page';
import { HeaderComponent } from '../header/header.component';
import { ReportCardComponent } from '../core/components/report-card/report-card.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ModerationPageRoutingModule,
    ReportCardComponent,
    HeaderComponent,
  ],
  declarations: [ModerationPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ModerationPageModule {}
