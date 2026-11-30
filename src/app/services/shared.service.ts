import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor() { }

  private triggerFunctionSubject = new Subject<void>();
  triggerFunction$ = this.triggerFunctionSubject.asObservable();

  triggerSelectSurah(surah_id: number) {
    this.triggerFunctionSubject.next();
  }

  private triggerSearchFunctionSubject = new Subject<void>();
  triggerSearchFunction$ = this.triggerSearchFunctionSubject.asObservable();

  triggerSearchFunction(search_text: string) {
    this.triggerSearchFunctionSubject.next();
  }

  private closeSearchBarSource = new Subject<void>();
  closeSearchBar$ = this.closeSearchBarSource.asObservable();

  closeSearchBar() {
    this.closeSearchBarSource.next();
  }
}
