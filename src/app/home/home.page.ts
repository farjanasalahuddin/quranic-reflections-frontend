import { Component, inject, OnInit, Input, CUSTOM_ELEMENTS_SCHEMA, ViewChild, ElementRef, OnDestroy } from '@angular/core';
import { ReflectionsService } from '../services/reflections.service';
import { Reflection } from '../core/models/reflection.model';
import { Surah } from '../core/models/surah.model';
import { catchError, map, Observable, Subscription } from 'rxjs';
import { Store, select } from '@ngrx/store';
// import { ReflectionActions }  from '../core/store/reflection/reflection.actions'
import { selectAllReflections, selectReflectionsLoading, selectReflectionsWithSurah } from '../core/store/reflection/reflection.selector';
import Swiper from 'swiper';
import { ReflectionState } from '../core/store/reflection/reflection.reducer';
import { loadReflections } from '../core/store/reflection/reflection.actions';
import { loadAyah, loadSingleSurah, loadSurahs } from '../core/store/surah/surah.actions';
import { selectSingleSurah } from '../core/store/surah/surah.selector';
import { SharedService } from '../services/shared.service';
import { loadUpdatedAyahs, updateQuery } from '../core/store/ayah/ayah.actions';
import { selectAyahsWithReflectionsAndSurahs, selectAyahsDetails, selectQuery, selectUpdatedAyahsWithSurahs } from '../core/store/ayah/ayah.selector';
import { loadCurrentUser } from '../core/store/user/user.actions';
import { ActivatedRoute } from '@angular/router';
import { DataSharingService } from '../services/data-sharing.service';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit, OnDestroy {
  
  @Input() selectedAyahs: any = [];

  allReflections$: any; 
  allSurahs$: any; 
  surahs: any;

  queryMode = 'homepage';


  private subscription!: Subscription;

  storeUpdatedAyahs$ = this.store.select(selectUpdatedAyahsWithSurahs);
  loading$ = this.store.select(selectReflectionsLoading);
  selectedSurahId: number = 0;
  searchText: string = "";
  storeQuery$ = this.store.select(selectQuery);

  //chatOpen = true;
  chatOpen = window.matchMedia('(min-width: 60em)').matches;

  constructor(
              private sharedService: SharedService,
              private store: Store,
              private route: ActivatedRoute,
              private dataSharingService: DataSharingService
            ) {}

  selectedSurah$ = this.store.select(selectSingleSurah);
  selectedReflections: Array<Reflection> = [];
  reflectionService = inject(ReflectionsService)
  selectedIndex = -1;
  reflectionDisplayStatus = false;

  page = 1;
  totalPages$ = this.store.select(selectAyahsDetails).pipe(
                    map(details => details.totalPages)
                );

  pages$ = this.totalPages$.pipe(
    map(total => {
      const current = this.page; // your current page number
  
      const delta = 2;
      const range: (any)[] = [];
  
      const start = Math.max(2, current - delta);
      const end = Math.min(total - 1, current + delta);
  
      range.push(1);
  
      if (start > 2) {
        range.push('...');
      }
  
      for (let i = start; i <= end; i++) {
        range.push(i);
      }
  
      if (end < total - 1) {
        range.push('...');
      }
  
      if (total > 1) {
        range.push(total);
      }
  
      return range;
    })
  );
  page_size = 10;

  ngOnInit(): void {
    this.loadPage();

    this.route.queryParams.subscribe(params => {

      if (params['auth'] === 'reset-password') {
  
        console.log('reset passowrd ');
        this.dataSharingService.openAuthModal();
        this.dataSharingService.selectAuthModalState('resetPassword');
        
        this.dataSharingService.setResetToken(
          params['token']
        );
  
      }
    });

    // const token = localStorage.getItem('token');
    // if (token) {
    //   this.store.dispatch(loadCurrentUser());
    // }

    // this.reflectionService.get_updated_ayahs()
    //   .subscribe((reflections) => {
    //       console.log("test", reflections)
    //       }
    //   )
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

  onSlideChange(e:any, surahId:number, ayahId:number) {
    console.log('slide change', surahId, ayahId);
    console.log('changed: ', e);
  }

  nextPage() {
    this.page++;
    this.store.dispatch(updateQuery({
      query: {
        page: this.page
      }
    }));
  }
  
  prevPage() {
    this.page--;
    this.store.dispatch(updateQuery({
      query: {
        page: this.page
      }
    }));
  }
  
  goToPage(page: number) {
    this.page = page;
    this.store.dispatch(updateQuery({
      query: {
        page: this.page
      }
    }));
  }
  
  loadPage() {
    console.log("going to page num=", this.page, "query mode = " + this.queryMode);
    this.store.dispatch(updateQuery({
      query: {
        queryMode: this.queryMode,
        page: this.page
      }
    }));
  }

  trackAyah(index: number, ayah: any) {
    return ayah.surah_id + ':' + ayah.ayah_id;
  }

  // test_store(){
  //   this.store.dispatch(loadAyah({ surahId: 1, ayahId: 1 }));
  // }
}
