import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders, HttpErrorResponse} from '@angular/common/http';
import {Observable, throwError} from 'rxjs';
import {catchError} from 'rxjs/operators';
import {CurrentUserStore} from './stores/CurrentUserStore';
import {User, UserCreateDTO, UserUpdateDTO, UserUpdateInfoDTO} from '../models/User';
import {TokenService} from './token.service';


@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly API_URL = 'http://localhost:8080/users' as const;
  private readonly ENDPOINTS = {
    create: `${this.API_URL}/create`,
    update: (id: number) => `${this.API_URL}/update/${id}`,
    updateInfo: (id: number) =>`${this.API_URL}/updatePassword/${id}`,
    delete: (id: number) => `${this.API_URL}/delete/${id}`,
    getAll: `${this.API_URL}/getAll`
  } as const;

  private readonly http = inject(HttpClient);
  private readonly tokenService = inject(TokenService);

  getAll(): Observable<User[]> {
    return this.http
      .get<User[]>(this.ENDPOINTS.getAll, {headers: this.tokenService.getHeaders()})
      .pipe(catchError(error => this.handleError('Get all users', error)));
  }

  insert(email: string, password: string, role: string): Observable<User> {
    const payload: UserCreateDTO = {
      mail: email,
      password,
      role: this.normalizeRole(role)
    };

    return this.http
      .post<User>(this.ENDPOINTS.create, payload, {headers: this.tokenService.getHeaders()})
      .pipe(catchError(error => this.handleError('Insert user', error)));
  }

  update(id: number, newMail: string, password: string, role: string): Observable<string> {
    const payload: UserUpdateDTO = {
      newMail,
      newPassword: password,
      newRole: this.normalizeRole(role)
    };

    return this.http
      .put(this.ENDPOINTS.update(id), payload, {
        headers: this.tokenService.getHeaders(),
        responseType: 'text'
      })
      .pipe(catchError(error => this.handleError('Update user', error)));
  }


  updateInfo(id: number, oldMail: string, newMail: string, oldPassword: string, newPassword: string): Observable<string> {
    const payload: UserUpdateInfoDTO = {
      oldMail,
      newMail,
      oldPassword,
      newPassword
    };
    return this.http
      .put(this.ENDPOINTS.updateInfo(id), payload, {
        headers: this.tokenService.getHeaders(),
        responseType: 'text'
      })
      .pipe(catchError(error => this.handleError('Update user', error)));
  }


  delete(id: number): Observable<any> {
    return this.http
      .delete(this.ENDPOINTS.delete(id), { headers: this.tokenService.getHeaders(), responseType: "text" })
      .pipe(catchError(error => this.handleError('Delete user', error)));
  }


  private handleError(operation: string, error: HttpErrorResponse): Observable<never> {
    console.error(`${operation} failed:`, error);
    return throwError(() => new Error(`${operation} failed: ${error.message}`));
  }

  private normalizeRole(role: string): string {
    return role.toLowerCase().trim();
  }
}
