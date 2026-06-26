import {inject, Injectable} from '@angular/core';
import {HttpHeaders} from '@angular/common/http';
import {CurrentUserStore} from './stores/CurrentUserStore';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  private readonly currentUserStore = inject(CurrentUserStore);

  getHeaders(): HttpHeaders {
    const token = this.currentUserStore.getCurrentUser()?.token;
    return new HttpHeaders().set(
      'Authorization',
      token ? `Bearer ${token}` : ''
    );
  }
}
