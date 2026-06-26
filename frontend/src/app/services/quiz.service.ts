import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {catchError, map, Observable, of, throwError} from 'rxjs';
import {Quiz} from '../models/Quiz';
import {tap} from 'rxjs/operators';
import {TokenService} from './token.service';

@Injectable({
  providedIn: 'root'
})
export class QuizService {
  private readonly http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/quizz/';
  private tokenService = inject(TokenService);

  insert(quiz: Quiz) {
    const formattedQuiz = this.formatQuizForBackend(quiz);

    return this.http.post(`${this.apiUrl}create`, formattedQuiz, {headers: this.tokenService.getHeaders(),responseType: 'text'}).pipe(
      tap(response => console.log('Insert Response:', response)),
      catchError(error => {
        console.error('Error during quiz insertion:', error);
        return throwError(() => new Error('Error during quiz insertion: ' + error.message));
      })
    );
  }

  update(id: number, quizData: any): Observable<any> {
    console.log(quizData);

    return this.http
      .put(`${this.apiUrl}update/${id}`, quizData, {headers: this.tokenService.getHeaders(),responseType: 'text'})
      .pipe(catchError(error => {
        console.error('Error during quiz insertion:', error);
        return throwError(() => new Error('Error dupdate: ' + error.message));
      }));
  }

  getAll(): Observable<Quiz[]> {
    return this.http.get<Quiz[]>(`${this.apiUrl}getAll`,{headers: this.tokenService.getHeaders()}).pipe(
      map((quizzes: any[]) => {
        return quizzes.map(q => this.formatQuizFromBackend(q));
      }),
      catchError(error => {
        console.error('Error fetching quizzes:', error);
        return throwError(() => new Error('Error fetching quizzes: ' + error.message));
      })
    );
  }

  getAllByUser(id: number): Observable<Quiz[]> {
    return this.http.get<Quiz[]>(`${this.apiUrl}getAllByUser/${id}`,{headers: this.tokenService.getHeaders()}).pipe(
      map((quizzes: any[]) => {
        return quizzes.map(q => this.formatQuizFromBackend(q));
      }),
      catchError(error => {
        console.error('Error fetching quizzes:', error);
        return throwError(() => new Error('Error fetching quizzes: ' + error.message));
      })
    );
  }

  getQuizById(idToFind: number): Observable<Quiz> {
    return this.http.get<Quiz>(`${this.apiUrl}getById/${idToFind}`,{headers: this.tokenService.getHeaders()}).pipe(
      map(quiz => this.formatQuizFromBackend(quiz)),
      catchError(error => {
        console.error(`Error fetching quiz with ID ${idToFind}:`, error);
        return throwError(() => new Error(`Error fetching quiz with ID ${idToFind}: ` + error.message));
      })
    );
  }

  delete(id: number): Observable<any> {
    return this.http
      .delete(`${this.apiUrl}delete/${id}`, {headers: this.tokenService.getHeaders(),responseType: 'text'})
      .pipe(catchError(this.handleError('Delete user')));
  }

  private formatQuizFromBackend(backendQuiz: any): Quiz {
    return {
      groups: backendQuiz.groups.map((g: any) =>({
        id: g.id,
        name: g.name,
        users: g.users.map((u: any) => ({
          id: u.id,
            mail:u.mail,
            role:u.role,

        }))



      })),
      id: backendQuiz.id,
      name: backendQuiz.name,
      category: {
        id: backendQuiz.category?.id ?? null,
        name: backendQuiz.category?.name ?? '',
      },
      questions: backendQuiz.questions.map((q: any) => ({
        id: q.id,
        name: q.value,
        answers: q.answers.map((a: any) => ({
          id: a.id,
          name: a.value,
          is_correct: a.correct,
        })),
      })),
    };
  }

  private formatQuizForBackend(quiz: Quiz): any {
    return {
      name: quiz.name,
      category: {
        id: quiz.category.id,
        name: quiz.category.name,
      },
      groups: quiz.groups.map(g => ({
        id: g.id,
        name: g.name,
      })),
      questions: quiz.questions.map(q => ({
        value: q.name,
        answers: q.answers.map(r => ({
          value: r.name,
          isCorrect: r.is_correct,
        })),
      })),
    };
  }

  private handleError(operation: string) {
    return (error: any) => {
      console.error(`${operation} failed:`, error);
      return throwError(() => new Error(`${operation} failed: ${error.message}`));
    };
  }

}
