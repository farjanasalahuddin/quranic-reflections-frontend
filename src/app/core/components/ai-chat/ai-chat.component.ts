import { Component, Input, OnInit, CUSTOM_ELEMENTS_SCHEMA, Output, EventEmitter } from '@angular/core';
import { IonicModule, ToggleCustomEvent } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AiChatService, ChatMessage, SourceReference } from 'src/app/services/ai-chat.service';
import { SUNNAH_COLLECTIONS } from '../../../../assets/constants/source-mappings.constants';
import { updateSources } from '../../store/ai-chat/ai-chat.actions';
import { Store } from '@ngrx/store';
import { selectFilterSources } from '../../store/ai-chat/ai-chat.selector';
import { MarkdownPipe } from '../../pipes/markdown.pipe';

@Component({
  selector: 'app-ai-chat',
  templateUrl: './ai-chat.component.html',
  styleUrls: ['./ai-chat.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [CommonModule, IonicModule, FormsModule, MarkdownPipe]
})
export class AiChatComponent  implements OnInit {

  @Input() chatOpen = false;

  @Output() chatOpenChange = new EventEmitter<boolean>();

  userInput = '';
  loading = false;
  errorMessage = '';
  sources = ["quran"];
  includeHadith = false;
  filter_sources$ = this.store.select(selectFilterSources);

  messages: ChatMessage[] = [];

  constructor(private aiChatService: AiChatService, private store: Store) { }

  ngOnInit() {

    this.aiChatService.ayah$.subscribe(request => {

        this.chatOpen = true;
        this.chatOpenChange.emit(true);

        this.sources = ["quran", "tafsir"]
        
        this.openAyahInsights(
          request.surah_id,
          request.surah_name,
          request.ayah_id,
          request.arabic_text,
          request.eng_translation
        );
    });

  }


  openAyahInsights(surah_id: number, surah_name: string, ayah_id: number, arabic_text: string, eng_translation: string) {
    this.store.dispatch(updateSources({ sources: ['quran', 'tafsir'] }));
    this.userInput =
      `Give me a comprehensive insight into Ayah ${ayah_id} of Surah ${surah_name} (${surah_id}:${ayah_id})
      Arabic: ${arabic_text}
      Translation: ${eng_translation}

      Base your answer on the Quran verse iteself and the tafsir in your sources. Structure it as (about 350 words) and use these headings (### in markdown):

      ### Context
      reason for revelation if known, and the verse's place in the surah.
      ### Tafsir
      the main explanation and key words, naming the tafsir for each point.
      ### Connections
      related verses or authentic hadith.
      ### Lessons
      practical lessons for daily life.
      ### Reflect
      2 short questions for the reader.

      Always answer me in English.
      `;
    this.sendMessage(`Give me a comprehensive insight into Ayah ${ayah_id} of Surah ${surah_name}`);
  }


  toggleChat() {
    this.chatOpen = !this.chatOpen;
    this.chatOpenChange.emit(this.chatOpen);
  }
  
  sendMessage(displayText?: string): void {
    const text = this.userInput.trim();

    if (!text || this.loading) {
      return;
    }

    this.messages.push({
      role: 'user',
      content: text,
      displayContent: displayText,
      references: []
    });

    this.userInput = '';
    this.loading = true;
    this.errorMessage = '';


    this.aiChatService.sendMessage(this.messages).subscribe({
      next: response => {
        this.messages.push({
          role: 'assistant',
          content: response.message,
          references: response.references || []
        });

        this.loading = false;

        this.update_sources_in_store(this.includeHadith);

        // console.log(response.references);
        
      },
      error: error => {
        console.error('Fanar API error:', error);

        if (error.status === 401) {
          this.errorMessage = 'Invalid API key.';
        } else if (error.status === 403) {
          this.errorMessage = 'Your API key is not authorized for this model.';
        } else if (error.status === 429) {
          this.errorMessage = 'Rate limit reached. Please try again later.';
        } else {
          this.errorMessage = 'Something went wrong while contacting the AI Model.';
        }

        this.loading = false;
      }
    });
  }


  clearChat(): void {
    this.messages = [];
    this.errorMessage = '';
    this.userInput = '';
  }

  update_sources_in_store(checked: boolean){
    this.store.dispatch(
      updateSources({
        sources: checked
          ? ['quran', 'tafsir', 'sunnah']
          : ['quran']
      })
    );
  }

  onToggle(event: ToggleCustomEvent) {

    const checked = event.detail.checked;

    this.update_sources_in_store(checked);

    this.filter_sources$.subscribe(sources => {
      console.log('Filter Sources:', sources);
    });
  }

  prettifySourceName(ref: SourceReference): string {
    let prettifiedName = ''
    if (ref.type == 'tafsir') {
      prettifiedName = 
      ref.name.split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
    } else if (ref.type == 'sunnah') {
      const [collection, number] = ref.name.split(':');
      prettifiedName = `${SUNNAH_COLLECTIONS[collection] ?? collection} (${number})`
    }
    return prettifiedName
  }
}