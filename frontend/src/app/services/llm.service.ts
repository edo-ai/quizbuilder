import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {Observable, throwError} from 'rxjs';
import {catchError, map, tap} from 'rxjs/operators';
import {Question, Answer} from '../models/Quiz';
import {CurrentUserStore} from './stores/CurrentUserStore';
import {CurrentLLMStore} from './stores/CurrentLLMStore';
import {AutoLoginDTO} from '../models/User';

interface LlmModel{
  id: number;
  model:string;
}
@Injectable({
  providedIn: 'root'
})
export class LlmService {

  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/llm' as const;

  private readonly currentLLMStore = inject(CurrentLLMStore);


  private readonly ENDPOINTS = {
    generate: `${this.API_URL}/`,
    getLLM: `${this.API_URL}/model`,
    setLLM: `${this.API_URL}/model`,

  } as const;

  constructor() {
    this.getLLM().subscribe()
  }

  getLLM(): Observable<any> {
    return this.http.get<LlmModel>(`${this.ENDPOINTS.getLLM}`, {responseType: 'json'}).pipe(
      tap((llm) => {
        this.currentLLMStore.setCurrentLLM(llm.model);
      }),
      catchError(error => this.handleError('getLLM', error))
    );
  }

  changeLLM(llm: string): Observable<any> {
    const payload ={
      model : llm
    }
    return this.http.put(`${this.ENDPOINTS.setLLM}`, payload, {responseType: 'text'}).pipe(
      tap(),
      catchError(error => this.handleError('getLLM', error))
    );
  }

  generateQuestion(question: Question): Observable<any> {
    const llm = this.currentLLMStore.getCurrentLLM()

    const questionToRegenerate = {
      title: question.name,
      answers: question.answers.map(a => ({
        value: a.name,
        isCorrect: a.is_correct,
      }))
    }

    return this.http.post<any>(`${this.ENDPOINTS.generate}${llm}`, questionToRegenerate, {
      responseType: 'json'
    }).pipe(
      map(response => {
        return {
          id: null,
          regen: true,
          name: response.value,
          answers: response.answers.map((answer: any, index: number) => ({
            id: null,
            name: answer.value,
            is_correct: answer.correct
          } as Answer))
        };
      }),
      catchError(error => this.handleError('generation question', error))
    );
  }


  private handleError(operation: string, error: HttpErrorResponse): Observable<never> {
    console.error(`${operation} failed:`, error);
    return throwError(() => new Error(`${operation} failed: ${error.message}`));
  }
}
