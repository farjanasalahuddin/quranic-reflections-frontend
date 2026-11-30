import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { map } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class ModerationService {

  constructor(private http:HttpClient) { }

  get_reports(page: number, size: number) {
    return this.http.get<any>(environment.base_url + "/reflection/reports?page=" + page + "&size=" + size + "&include_resolved=false")
  }

  // approve_reflection(id: string) {
  //   return this.http.post<any>(environment.base_url + "/reflection/" + id + "/approve", {}).pipe(
  //       map(res => res));
  // }

  // reject_reflection(id: string, reason?: string | undefined) {
  //   return this.http.post<any>(environment.base_url + "/reflection/" + id + "/reject", {}).pipe(
  //       map(res => res));
  // }

  moderate_reflection(id: string, status: string, note = "NA") {
    return this.http.put<any>(environment.base_url + "/reflection/" + id + "/moderation", {status, note}).pipe(
        map(res => res));
  }

  get_unpublished(page: number, size: number) {
    return this.http.get<any>(environment.base_url + "/reflection/held?page=" + page + "&size=" + size)
  }

  // remove_reflection(id: string) {
  //   const status = "published";
  //   const note = "NA"
  //   return this.http.post<any>(environment.base_url + "/reflection/" + id + "/reject", {status: status, note: note}).pipe(
  //       map(res => res));
  // }
}
