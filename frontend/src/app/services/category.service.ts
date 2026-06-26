import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { tap, map, catchError } from 'rxjs/operators';
import {Category, CategoryCreateDTO} from '../models/Category';
import {TokenService} from './token.service';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private readonly http = inject(HttpClient);
  private readonly API_URL = 'http://localhost:8080/category' as const;
  private readonly tokenService = inject(TokenService);

  private readonly ENDPOINTS = {
    create: `${this.API_URL}/create`,
    getAll: `${this.API_URL}/getAll`
  } as const;

  insert(categoryName: string): Observable<string> {
    const payload: CategoryCreateDTO = {
      name: categoryName
    };

    return this.http.post(this.ENDPOINTS.create, payload, {
      headers: this.tokenService.getHeaders(),
      responseType: 'text'
    }).pipe(
      tap(response => this.logSuccess('Category creation', response)),
      catchError(error => this.handleError('category creation', error))
    );
  }

  getAll(): Observable<Category[]> {
    return this.http.get<Category[]>(this.ENDPOINTS.getAll,{headers: this.tokenService.getHeaders()}).pipe(
      catchError(error => this.handleError('fetching categories', error))
    );
  }

  private logSuccess(operation: string, result: any): void {
    console.log(`${operation} successful:`, result);
  }

  private handleError(operation: string, error: HttpErrorResponse): Observable<never> {
    console.error(`Error during ${operation}:`, error);
    return throwError(() => new Error(`Error during ${operation}: ${error.message}`));
  }
}
