import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import {User} from '../../models/User';

@Injectable({
  providedIn: 'root',
})
export class CurrentUserStore {
  private currentUserSubject = new BehaviorSubject<User | null>(null);

  getCurrentUser$(): Observable<User | null> {
    return this.currentUserSubject.asObservable();
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  setCurrentUser(user: User | null): void {
    this.currentUserSubject.next(user);
  }
}
