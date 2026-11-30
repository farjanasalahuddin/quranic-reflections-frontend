import { Component, CUSTOM_ELEMENTS_SCHEMA, DestroyRef, inject, Input, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReflectionsService } from 'src/app/services/reflections.service';
import Swiper from 'swiper';
import { Reflection } from '../../models/reflection.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { AddReflectionComponent } from '../add-reflection/add-reflection.component';
import { trigger, transition, style, animate } from '@angular/animations';
import { Store } from '@ngrx/store';
import { createReflectionPending, createReflectionSuccess, deleteReflection, reportReflection, unlikeReflection } from '../../store/ayah/ayah.actions';
import { AiChatService } from 'src/app/services/ai-chat.service';
import { updateSources } from '../../store/ai-chat/ai-chat.actions';
import { likeReflection } from '../../store/ayah/ayah.actions';
import { selectCurrentUserUUID } from '../../store/user/user.selector';
import { DataSharingService } from 'src/app/services/data-sharing.service';
import { pairwise, take, filter } from 'rxjs';
import { RemoveLeadingBismillahPipe } from '../../pipes/remove-leading-bismillah.pipe';
import { AvatarComponent } from '../avatar/avatar.component';
import { Actions, ofType } from '@ngrx/effects';


@Component({
  selector: 'app-ayah-card',
  templateUrl: './ayah-card.component.html',
  styleUrls: ['./ayah-card.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AddReflectionComponent,
    AvatarComponent,
    RemoveLeadingBismillahPipe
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
        style({ transform: 'translateY(-20%)' }), // Start hidden off-screen to the left
        animate('500ms ease-out', style({ transform: 'translateY(0)' })) // Animate to its final position
      ]),
      transition(':leave', [ // Animation for when the element leaves the DOM
        animate('500ms ease-out', style({ transform: 'translateY(-20%)' })) // Animate back off-screen to the left
      ])
    ])
  ]
})
export class AyahCardComponent  implements OnInit {

  private destroyRef = inject(DestroyRef);
  private actions$ = inject(Actions);

  @Input() ayah: any;

  ayah_content: any;

  allReflections$: any; 
  allSurahs$: any; 
  surahs: any;
  showReflectionTextArea: boolean = false;
  reflectionToggleIcon: string = "add-circle-outline"
  reflectionToggleText: string = "Reflect"

  currentUserUUID$ = this.store.select(selectCurrentUserUUID);
  currentUserUUID = '';

  copiedReflectionId = '';

  private toastMessages: Record<string, string> = {
          "add_reflection" : "Please login to share your reflection.",
          "report_reflection": "Please login to report a reflection.",
          "like_reflection": "Please login to like a reflection.",
  };

  constructor(
    private store: Store,
    private dataSharingService: DataSharingService,
    private aiChatService: AiChatService,
    private toastController: ToastController
  ) {}

  selectedReflections: Array<Reflection> = [];
  reflectionService = inject(ReflectionsService)
  expandedReflection = -1;
  expandedTransliteration = -1;
  reflectionDisplayStatus = false;

ngOnInit() {
  this.currentUserUUID$
    .pipe(takeUntilDestroyed(this.destroyRef))
    .subscribe(id => {
      this.currentUserUUID = id ?? '';

      if (!id) {
        this.showReflectionTextArea = false;
        this.reflectionToggleIcon = "add-circle-outline";
        this.reflectionToggleText = "Reflect";
      }
    });

    // close the form once this ayah's reflection is saved (published or pending)
    this.actions$.pipe(
      ofType(createReflectionSuccess, createReflectionPending),
      filter(action => action.ayah_id === this.ayah.ayah_id && action.surah_id === this.ayah.surah_id),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(() => {
      this.showReflectionTextArea = false;
      this.reflectionToggleIcon = "add-circle-outline";
      this.reflectionToggleText = "Reflect";
    });
}

  toggle_reflection(id: number) {
    if (this.expandedReflection != id)
      this.expandedReflection = id;
    else {
      this.reflectionDisplayStatus = true;
      this.expandedReflection = -1;
      }
  }

  delete_reflection(ayah_id: number, surah_id: number, id: string) {
    // console.log("deleting reflection " + id);
    this.store.dispatch(deleteReflection({ ayah_id, surah_id, id }));
  }
  
  like_reflection(liked_by_me: boolean, ayah_id: number, surah_id: number, id: string) {
    if (this.currentUserUUID) {
      if (liked_by_me) {
        this.store.dispatch(unlikeReflection({ ayah_id, surah_id, id }));
      } else {
        this.store.dispatch(likeReflection({ ayah_id, surah_id, id }));
      }
    } else {
      this.openLoginModal("like_reflection");
    }
  }

  report_reflection(ayah_id: number, surah_id: number, id: string) {
    if (this.currentUserUUID) {
      const reason = "spam";
      const note = "note";
      this.store.dispatch(reportReflection({ ayah_id, surah_id, id, reason, note }));
    } else {
      this.openLoginModal("report_reflection");
    }
  }
  
  async share_reflection(id: number) {
      const url = window.location.origin +"/reflection/" + id;
      navigator.clipboard.writeText(url);      
      this.copiedReflectionId = id.toString();

      setTimeout(() => {
        if (this.copiedReflectionId === id.toString()) {
          this.copiedReflectionId = "";
        }
      }, 2000);

      const toast = await this.toastController.create({
        message: 'Reflection link copied.',
        duration: 3000,
        position: 'bottom',
        icon: 'checkmark-circle-outline',
        color: 'success'
      });
    
      await toast.present();

      console.log("share reflection with id ", id)
  }
  
  onSlideChange(e:any) {
      // console.log('slide change', surahId, ayahId);
      // console.log('changed: ', e);
  }

  toggle_add_reflection() {
    if (this.currentUserUUID) {
      this.showReflectionTextArea = !this.showReflectionTextArea; // Toggle the value
      if (this.showReflectionTextArea){
        this.reflectionToggleIcon = "close-circle-outline"
        this.reflectionToggleText = "Close"
      } else {
        this.reflectionToggleIcon = "add-circle-outline"
        this.reflectionToggleText = "Reflect"
      }
    } else {
      this.openLoginModal("add_reflection");
    }
  }


  show_insights(surah_id: number, surah_name: string, ayah_id: number, arabic_text: string, eng_translation:string) {
    this.store.dispatch(
      updateSources({
        sources: ['quran', 'tafsir']
      })
    );
    this.aiChatService.askAboutAyah(surah_id, surah_name, ayah_id, arabic_text, eng_translation);
  }

  async openLoginModal(action_type: string){
      this.dataSharingService.openAuthModal();
      this.dataSharingService.selectAuthModalState('login');

      const toast = await this.toastController.create({
          message: this.toastMessages[action_type],
          duration: 3000,
          position: 'bottom',
          icon: 'lock-closed-outline',
          color: 'tertiary'
        });
    
      await toast.present();
  }


}

