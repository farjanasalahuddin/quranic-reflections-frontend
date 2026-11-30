import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { ModalController } from '@ionic/angular';
import { AuthModalComponent } from '../core/components/auth-modal/auth-modal.component';

@Injectable({
  providedIn: 'root'
})
export class DataSharingService {

  passwordResetCode = "";

  constructor(private modalController: ModalController) { }

  statetest= 'reg';
  private messageSource = new BehaviorSubject<number>(0);
  selectedSurah = this.messageSource.asObservable();

  private authModalStateSource = new BehaviorSubject<string>('login');
  currentAuthModalState = this.authModalStateSource.asObservable();

  private filterTextSource = new BehaviorSubject<string>('');
  filterText = this.filterTextSource.asObservable();

  private queryModeSource = new BehaviorSubject<string>('');
  queryMode = this.queryModeSource.asObservable();

  selectSurahId(surah_id: number) {
    this.messageSource.next(surah_id);
  }

  selectAuthModalState(state: string) {
    console.log(state);
    this.authModalStateSource.next(state);
    console.log(this.authModalStateSource);
  }

  shareFilterText(filter_text: string) {
    this.filterTextSource.next(filter_text);
  }

  shareQueryMode(query_mode: string) {
    this.queryModeSource.next(query_mode);
  }

  async openAuthModal() {

    console.log('open modal');

    const modal = await this.modalController.create({
      component: AuthModalComponent,
      cssClass: 'auth-modal-custom-class'
    });

    await modal.present();

    const { data } = await modal.onDidDismiss();

    if (data?.loggedIn) {
      console.log('User successfully logged in!');
      console.log(data);
    }

    return data;
  }

  setResetToken(code: string){
    this.passwordResetCode = code;
  }
  
}


