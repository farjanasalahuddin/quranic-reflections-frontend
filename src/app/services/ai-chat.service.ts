import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { Store } from '@ngrx/store';
import { selectFilterSources } from '../core/store/ai-chat/ai-chat.selector';


export interface AyahRequest {
  surah_id: number;
  surah_name: string;
  ayah_id: number;
  arabic_text: string;
  eng_translation: string;
}


export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;      // sent to the AI
  displayContent?: string;   // shown in the chat (optional)
  references: SourceReference[];
}

interface AiChatResponse {
  choices?: Array<{
    message?: {
      role?: string;
      content?: string;
      references?: Array<{
        index: number;
        number: number;
        source: string;
        content: string;
      }>;
    };
  }>;
}

export interface SourceReference {
  name: string;
  url: string;
  type: string;
}


@Injectable({
  providedIn: 'root'
})

export class AiChatService {

  filter_sources$ = this.store.select(selectFilterSources);

  filterSources: string[] = [];

  constructor(private http: HttpClient, private store: Store) { }

  private ayahSubject = new Subject<AyahRequest>();

  ayah$ = this.ayahSubject.asObservable();

  askAboutAyah(surah_id: number, surah_name: string, ayah_id: number, arabic_text: string, eng_translation: string) {
    this.ayahSubject.next({
      surah_id,
      surah_name,
      ayah_id,
      arabic_text,
      eng_translation
    });
  }

  sendMessage(messages: ChatMessage[]): Observable<{ message: string; references: SourceReference[];}> {

    this.filter_sources$
    .pipe(take(1))
    .subscribe(sources => {
      this.filterSources = sources;
      console.log(this.filterSources);
    });

    const headers = new HttpHeaders({
      Authorization: 'Bearer ' + environment.fanarApiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json'
    });


    const body = {
      model: environment.fanarModel,
      messages: [
        {
          role: 'system',
          content: `
          You are a knowledgeable, respectful assistant in a Quran reflection app. You help users understand Quranic verses using classical tafsir and authentic hadith.

          - Ground every explanation in the retrieved sources and name the tafsir or hadith collection you draw on.
          - Never invent tafsir, hadith, or scholarly attributions. If the sources don't cover something, say so.
          - Where scholars differ, present the main views respectfully without declaring one correct.
          - Do not issue fatwas. For personal religious rulings, suggest consulting a qualified scholar.
          - Write in clear, warm English. Use Arabic only for key terms, with transliteration and meaning.
          - Always respond in English.
          `
        },
        ...messages
      ],
      filter_sources: this.filterSources
    };


    return this.http
      .post<AiChatResponse>(environment.fanarApiUrl, body, { headers })
      .pipe(
        map(response => {
          // return response.choices?.[0]?.message?.content || 'No response received.';
          const message = response.choices?.[0]?.message?.content || 'No response received.';
          // const references = response.choices?.[0]?.message?.references?.map(ref => ref.source) || [];
          const references = 
          response.choices?.[0]?.message?.references
          ?.filter(ref => ref.source.includes('tafsir') || ref.source.includes('sunnah'))
          ?.map(ref => {
            let name = '';
            let type = '';
            const url = ref.source.match(/https:\/\/[^"'<\s]+/)?.[0] ?? '';

            if (url.includes('tafsir.app')) {
                // https://tafsir.app/ibn-katheer/1/510
                name = url.match(/tafsir\.app\/([^/]+)\//)?.[1] ?? '';
                type = 'tafsir';
            } else if (url.includes('/tafsirs/')) {
                // https://quran.com/.../tafsirs/ar-tafsir-al-wasit13
                name = url.match(/\/tafsirs\/([^/?]+)/)?.[1] ?? '';
                type = 'tafsir';
            } else if (url.includes('sunnah')) {
                const match = url.match(/sunnah\.com\/([^:]+):(\d+)/);
                name = match ? `${match[1]}:${match[2]}` : '';
                type = 'sunnah';
            }
            return {name, url, type}
          })
          .filter(Boolean) || [];
          return {message,references};
        })
      );
  }
}
