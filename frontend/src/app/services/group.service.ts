import {inject, Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {AuthService} from './auth.service';
import {catchError, map, Observable, Observer, throwError} from 'rxjs';
import {Role, User} from '../models/User';
import {Group, transformGroup} from '../models/Group';
import {TokenService} from './token.service';

@Injectable({
  providedIn: 'root'
})
export class GroupService {
  private readonly http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/groups/';

  private readonly tokenService = inject(TokenService);

  // Gestion des erreurs générique
  private handleError(operation: string) {
    return (error: any) => {
      console.error(`${operation} failed:`, error);
      return throwError(() => new Error(`${operation} failed: ${error.message}`));
    };
  }

  getAll(): Observable<Group[]> {
    return this.http.get<Group[]>(`${this.apiUrl}getAll`, {headers: this.tokenService.getHeaders()}).pipe(
      map(groups => groups.map(group => transformGroup(group))),
      catchError(this.handleError('Get all users'))
    );
  }

  insert(groupName: string, users: User[]): Observable<any> {
    const formattedUsers = users.map(user => ({
      id: user.id,
      mail: user.mail,
      role: user.role,
    }));

    const data = {
      "name": groupName,
      "users": formattedUsers
    }

    return this.http.post(`${this.apiUrl}create`, data, {
      headers: this.tokenService.getHeaders(),
      responseType: 'text'
    }).pipe(
      catchError(this.handleError('Insert group'))
    );
  }

  /** Supprimer un groupe */
  delete(id: number): Observable<any> {
    return this.http
      .delete(`${this.apiUrl}delete/${id}`, {headers: this.tokenService.getHeaders(), responseType: 'text'})
      .pipe(catchError(this.handleError('Delete user')));
  }

  /** Update un groupe */
  update(id: number, groupeData: any): Observable<any> {
    return this.http
      .put(`${this.apiUrl}update/${id}`, groupeData, {headers: this.tokenService.getHeaders(), responseType: 'text'})
      .pipe(catchError(this.handleError('Update groupe')));
  }
}
