import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import {User} from '../../models/User';

@Injectable({
  providedIn: 'root',
})
export class CurrentLLMStore {
  private currentLLMSubject = new BehaviorSubject<string | null>(null);

  getCurrentLLM$(): Observable<string | null> {
    return this.currentLLMSubject.asObservable();
  }

  getCurrentLLM(): string | null {
    return this.currentLLMSubject.value;
  }

  setCurrentLLM(llm: string | null): void {
    this.currentLLMSubject.next(llm);
  }
}
