import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReflectionsService } from '../services/reflections.service';
import { Store } from '@ngrx/store';
import { loadSingleReflection } from '../core/store/ayah/ayah.actions';
import { selectUpdatedAyahsWithSurahs } from '../core/store/ayah/ayah.selector';

@Component({
  selector: 'app-reflection',
  templateUrl: './reflection.page.html',
  styleUrls: ['./reflection.page.scss'],
  standalone: false
})
export class ReflectionPage implements OnInit {

  constructor( private route: ActivatedRoute, private reflectionsService: ReflectionsService, private store: Store) { }

  reflection: any;
  storeUpdatedAyahs$ = this.store.select(selectUpdatedAyahsWithSurahs);

  ngOnInit() {
    const reflectionId = this.route.snapshot.paramMap.get('id');

    this.store.dispatch(loadSingleReflection({reflectionId: reflectionId!}));

    console.log(this.storeUpdatedAyahs$);
  }

}
