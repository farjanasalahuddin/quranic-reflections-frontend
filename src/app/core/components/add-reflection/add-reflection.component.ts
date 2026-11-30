import { CommonModule } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonTextarea, IonRange, IonInput } from '@ionic/angular/standalone';
import { Reflection } from '../../models/reflection.model';
import { Store, select } from '@ngrx/store';
import { createReflection } from '../../store/ayah/ayah.actions';
import { selectCurrentUser, selectCurrentUserUUID } from '../../store/user/user.selector';
// import { createReflection } from '../../store/reflection/reflection.actions';


@Component({
  selector: 'app-add-reflection',
  templateUrl: './add-reflection.component.html',
  styleUrls: ['./add-reflection.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [FormsModule, IonTextarea, CommonModule, IonRange, IonInput]
})
export class AddReflectionComponent  implements OnInit {

  @Input() ayah: any;
  
  newReflectionText: string = "";
  highlightStart: number = 0;
  highlightLength: number = 120;
  isButtonDisabled: boolean = true;
  tagInput: string = "";
  tags: string[] = [];
  maxTags = 5;

  newReflection: Reflection = {
                    reflection: this.newReflectionText,
                    surah_id: 0,
                    ayah_id: 0,
                    created_by_id: 101,
                    liked_by_me: false,
                    like_count: 0,
                    highlight_text: "",
                    tags: [],
                    reviewed_by: '',
                    status: 'Pending'
  };

  currentUserUUID$ = this.store.select(selectCurrentUserUUID);
  currentUserUUID = '';

  constructor(private store: Store) { }

  ngOnInit() {
    this.currentUserUUID$.subscribe(id => {
      if (!id) return;
      this.currentUserUUID = id;
      console.log("checking current user", this.currentUserUUID);
    });
  }

  // add_reflection(surahId: number, ayahId: number) {
  add_reflection() {
    this.newReflection = {
        reflection: this.newReflectionText,
        surah_id: this.ayah.surah_id,
        ayah_id:  this.ayah.ayah_id,
        created_by_id: 101,
        liked_by_me: false,
        like_count: 0,
        highlight_text: this.highlightText,
        tags: this.tags,
        reviewed_by: this.currentUserUUID,
        status: 'Pending'
    };
    // console.log("create new reflection", this.newReflectionText);
    this.store.dispatch(createReflection({ reflection: this.newReflection }));
  }

  get highlightText(): string {
    let start = this.highlightStart;

      // move to nearest space (avoid cutting words)
    while (start > 0 && this.newReflectionText[start] !== ' ') {
      start--;
    }

    let end = start + this.highlightLength;
    
    while (
      end < this.newReflectionText.length &&
      this.newReflectionText[end] !== ' '
    ) {
      end++;
    }

    if (!this.newReflectionText) {
      return 'Preview text will appear here ...' 
    } else return this.newReflectionText.substring(start, end).trim();  }

    handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Enter' || event.key === ',') {
        event.preventDefault();
        this.addTag();
      }
    
      // Backspace removes last tag if input empty
      if (event.key === 'Backspace' && !this.tagInput) {
        this.tags.pop();
      }
    }
    
    addTag() {
      const value = this.tagInput.trim().toLowerCase();
    
      if (!value) return;
      if (this.tags.includes(value)) return;
      if (this.tags.length >= this.maxTags) return;
    
      this.tags.push(value);
      this.tagInput = '';
    }
    
    removeTag(index: number) {
      this.tags.splice(index, 1);
    }

}
