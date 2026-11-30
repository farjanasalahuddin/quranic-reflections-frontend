import { inject, Injectable } from '@angular/core';
import { Reflection, ReflectionResponse } from '../core/models/reflection.model';
import { Surah } from '../core/models/surah.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReflectionsService {
  
  constructor(private http:HttpClient) { }

  surahs: any;

  get_reflections(filter_text: string, page: number, size: number) {
    return this.http.get<any>(environment.base_url + "/reflection/history/search?q=" + filter_text + "&page=" + page + "&size=" + size)
  }

  get_all_surahs() {
    return this.http.get(environment.base_url + "/quran/sura-details")
  }

  get_surah (surah_id: number, page: number, size: number){
    return this.http.get(environment.base_url + "/quran/get_surah?quran_type=quran-uthmani&surah_id=" + surah_id + "&page=" + page + "&size=" + size)
  }

  get_ayah_quran_text (surah_id: number, ayah_id: number){
    return this.http.get<any>(environment.base_url + "/quran/get_surah?quran_type=quran-uthmani&surah_id=" + surah_id + "&ayah_id=" + ayah_id).pipe(
      map(res => res.data[0].quran_text.text))
  }

  get_ayah_eng_translation (surah_id: number, ayah_id: number){
    return this.http.get<any>(environment.base_url + "/quran/get_surah?quran_type=quran-translation-sahih&surah_id=" + surah_id + "&ayah_id=" + ayah_id).pipe(
      map(res => res.data[0].quran_text.text))
  }

  get_ayah_eng_transliteration (surah_id: number, ayah_id: number){
    return this.http.get<any>(environment.base_url + "/quran/get_surah?quran_type=quran-transliteration&surah_id=" + surah_id + "&ayah_id=" + ayah_id).pipe(
      map(res => res.data[0].quran_text.text.replace(/<[^>]*>/g, '')))
  }

  search_ayahs(filter_text: string, page: number, size: number) {
    return this.http.get(environment.base_url + "/quran/search?q=" + filter_text +"&page=" + page + "&size=" + size)
  }

  get_updated_ayahs(page: number, size: number) {
    return this.http.get(environment.base_url + "/reflection/history/search?page=" + page + "&size=" + size)
  }

  // get_reflections_by_surah_ayah(surah_id: number, ayah_id: number, filter: string) {
  //   return this.http.get<any>(environment.base_url + "/reflection/by_surah_ayah?surah_id=" + surah_id + "&ayah_id=" + ayah_id).pipe(
  //     map(res => res.items.map((item: any) => item._source)))
  // }
  // get_reflections_by_surah_ayah(surah_id: number, ayah_id: number, filter: string) {
  //   return this.http.get<any>(environment.base_url + "/reflection/history/search?q=" + filter + "&surah_id=" + surah_id + "&ayah_id=" + ayah_id).pipe(
  //     map(res => res.items[0]._source.reflections.map((reflection: any) => reflection)))
  // }

  get_reflections_by_surah_ayah( surah_id: number, ayah_id: number): Observable<ReflectionResponse> {
    return this.http.get<ReflectionResponse>(environment.base_url + "/reflection/by_surah_ayah?surah_id=" + surah_id + "&ayah_id=" + ayah_id);
  }

  get_reflection(id: string): Observable<any> {
    return this.http.get<any>(environment.base_url + "/reflection/" + id);
  }
  create_reflection(reflection: Reflection) {
    return this.http.post<any>(environment.base_url + "/reflection/create", reflection).pipe(
      map(res => res.result));
  }

  delete_reflection(id: string) {
    return this.http.delete<any>(environment.base_url + "/reflection/delete?id=" + id).pipe(
      map(res => res.result));
  }

  like_reflection(id: string) {
    return this.http.post<any>(environment.base_url + "/reflection/" + id + "/like", {}).pipe(
      map(res => res));
  }

  unlike_reflection(id: string) {
    return this.http.delete<any>(environment.base_url + "/reflection/" + id + "/like").pipe(
      map(res => res));
  }

  get_reflection_reports(): Observable<any> {
    return this.http.get<any>(environment.base_url + "/reflection/reports");
  }

  report_reflection(id: string, reason: string, note: string,) {
    return this.http.post<any>(environment.base_url + "/reflection/" + id + "/report", {reason: reason, note: note}).pipe(
      map(res => res));
  }
}
