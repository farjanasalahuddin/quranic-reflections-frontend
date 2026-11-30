import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, Input, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RemoveLeadingBismillahPipe } from '../../pipes/remove-leading-bismillah.pipe';
import { moderateReflection, ModerationQueue } from '../../store/moderation/moderation.action';
import { Store } from '@ngrx/store';
import { AvatarComponent } from '../avatar/avatar.component';

@Component({
  selector: 'app-report-card',
  templateUrl: './report-card.component.html',
  styleUrls: ['./report-card.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    IonicModule,
    AvatarComponent,
    RemoveLeadingBismillahPipe
  ],
})
export class ReportCardComponent  implements OnInit {

  @Input() report: any;
  @Input() queue: ModerationQueue = 'reported';

  constructor(private store: Store) { }

  ngOnInit() {}

  moderate(status: string) {
      this.store.dispatch(moderateReflection({ reflectionId: this.report.reflection_id, status }));
  }

}
