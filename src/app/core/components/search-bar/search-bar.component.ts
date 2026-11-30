import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit, ElementRef, Renderer2, ViewChild, Input, inject, Output, EventEmitter} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonInput } from '@ionic/angular/standalone';
import { ReflectionsService } from '../../../services/reflections.service';
import { Store } from '@ngrx/store';
import { loadSingleSurah, loadSurahs } from '../../store/surah/surah.actions';
import { selectAllSurahs, selectSingleSurah, selectSurahsLoading } from '../../store/surah/surah.selector';
import { DataSharingService } from 'src/app/services/data-sharing.service';
import { SharedService } from 'src/app/services/shared.service';
import { updateQuery } from '../../store/ayah/ayah.actions';
import { Router } from '@angular/router';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [FormsModule, IonInput, CommonModule]
})
export class SearchBarComponent  implements OnInit {

  @Input() searchBarExpanded: any = false;

  private store = inject (Store); 
  // private router = inject (Router); 

  constructor(private dataSharingService: DataSharingService, private sharedService: SharedService, private router: Router) {}

  searchText: string = "";
  // allSurahs$: any; 
  allSurahs$ = this.store.select(selectAllSurahs);
  allSurahsLoading$ = this.store.select(selectSurahsLoading);
  selectedSurah$ = this.store.select(selectSingleSurah);
  reflectionService = inject(ReflectionsService);
  searchBarStatus = "regular"; //regular or surahs
  searchInstructions = "Find Surahs"; //regular or surahs
  queryMode = "";

  ngOnInit() {
    this.store.dispatch(loadSurahs());
    this.queryMode = "reflectionSearch";
  }

  performSearch(){
    this.router.navigate(['/home']);
    this.store.dispatch(updateQuery({
      query: {
        filterText: this.searchText,
        queryMode: this.queryMode,
        page: 1
      }
    }));
    this.sharedService.closeSearchBar();
  }

  findSurahs(){
    if (this.searchBarStatus == "regular") {
        this.searchBarStatus = "surahs"
        this.searchInstructions = "Back"
    } else {
        this.searchBarStatus = "regular"
        this.searchInstructions = "Find Surahs"
    }
  }

  getSurah(surah_id: number){
    this.queryMode = 'surah'
    this.store.dispatch(updateQuery({
      query: {
        queryMode: this.queryMode,
        surah: surah_id,
        page: 1
      }
    }));
    this.sharedService.closeSearchBar();
  }

  toggleSearchOptions(queryMode: string){
    this.queryMode = queryMode;
  }

}
