import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UpdateUser, User } from '../core/models/user.model';
import { environment } from 'src/environments/environment';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  getCurrentUser() {
    console.log('service get current user');
    return this.http.get<any>(environment.base_url + "/user/me").pipe(
      map(res => res));
  }

  refreshToken() {
      const refreshToken = localStorage.getItem('refreshToken');

      console.log("getting new access token - service")
    
      return this.http.post<{ access_token: string; refresh_token?: string }>(
        environment.base_url + "/user/refresh",
        null,
        {
          headers: {
            Authorization: `Bearer ${refreshToken}`
          }
        }
      );
  }

  createUser(user: User) {
    console.log("createuser triggered")
    return this.http.post<any>(environment.base_url + "/user/create_user", user).pipe(
      map(res => res.result));
  }

  updateUser(user_id: string, updatedUserInfo: UpdateUser) {
    console.log("user update service");
    return this.http.put<any>(environment.base_url + `/user/${user_id}`, updatedUserInfo).pipe(
      map(res => res.result));
  }

  deleteUser(user_id: string) {
    console.log("service delete");
    return this.http.delete<any>(environment.base_url + `/user/${user_id}`).pipe(
      map(res => res.result));
  }

  loginUser(username: string, password: string ) {
    console.log("login user triggered")
    return this.http.post<any>(environment.base_url + "/user/login", {username: username, password: password}).pipe(
      map(res => res));
  }

  logoutUser() {
    return this.http.post<any>(environment.base_url + "/user/logout", null).pipe(
      map(res => res));
  }

  requestResetPassword(email: string){
    return this.http.post<any>(environment.base_url + "/user/request-password-reset", {email: email}).pipe(
      map(res => res));
  }

  resetPassword(token: string, password: string){
    return this.http.post<any>(environment.base_url + "/user/reset-password", {token: token, new_password: password}).pipe(
      map(res => res));
  }

  checkUsername(username: string) {
    return this.http.get<any>(environment.base_url + "/user/check-username?username=" + username).pipe(
      map(res => res.exists));
  }

  checkEmail(email: string) {
    return this.http.get<any>(environment.base_url + "/user/check-email?email=" + email).pipe(
      map(res => res.exists));
  }

  checkPhone(country_code: string, phone: string) {
    return this.http.get<any>(environment.base_url + "/user/check-email?phone=" + phone + "&country_code=" + country_code).pipe(
      map(res => res.exists));
  }
}
