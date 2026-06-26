import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Observable, of, throwError} from 'rxjs';
import {tap, catchError} from 'rxjs/operators';
import {CurrentUserStore} from './stores/CurrentUserStore';
import {AutoLoginDTO, LoginDTO, Role, User,} from '../models/User';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly ENDPOINTS = {
    login: 'http://localhost:8080/users/login',
    userInfo: 'http://localhost:8080/users/getUserByToken'
  } as const;

  private readonly STORAGE_KEYS = {
    authToken: 'authToken'
  } as const;

  private readonly http = inject(HttpClient);
  private readonly currentUserStore = inject(CurrentUserStore);


  login(mail: string, password: string): Observable<any> {
    return this.http.post<LoginDTO>(this.ENDPOINTS.login, {mail, password}).pipe(
      tap(response => this.handleSuccessfulLogin(response.user, response.token)),
      catchError(error => this.handleError('Login', error))
    );
  }

  logout(): void {
    localStorage.removeItem(this.STORAGE_KEYS.authToken);
    this.currentUserStore.setCurrentUser(null);
  }

  autoLogin(): Observable<any> {
    const token = this.getToken();

    if (!token) {
      return of();
    }

    return this.http.get<AutoLoginDTO>(`${this.ENDPOINTS.userInfo}?token=${token}`).pipe(
      tap(userInfo => {
        this.handleSuccessfulLogin(userInfo, token);
      }),
      catchError(error => this.handleError('AutoLogin', error))
    );
  }


  getToken(): string | null {
    return localStorage.getItem(this.STORAGE_KEYS.authToken);
  }

  private handleSuccessfulLogin(response: AutoLoginDTO, token: string): void {
    const user: User = {
      id: response.id,
      mail: response.mail,
      role: response.role,
      token,
      temp_role: null,
    }
    this.currentUserStore.setCurrentUser(user);
    localStorage.setItem(this.STORAGE_KEYS.authToken, token);
  }

  private handleError(operation: string, error: HttpErrorResponse): Observable<never> {
    console.error(`${operation} failed:`, error);
    this.logout();
    return throwError(() => new Error(`${operation} failed: ${error.message}`));
  }
}
