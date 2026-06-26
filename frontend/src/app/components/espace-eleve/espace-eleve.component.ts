import {Component, inject, OnInit} from '@angular/core';
import {QuizTableComponent} from "../quiz-table/quiz-table.component";
import {QuizService} from '../../services/quiz.service';
import {Quiz} from '../../models/Quiz';
import {CurrentUserStore} from '../../services/stores/CurrentUserStore';
import {catchError, EMPTY, switchMap} from 'rxjs';
import {filter} from 'rxjs/operators';
import {User} from '../../models/User';

@Component({
  selector: 'app-espace-eleve',
  imports: [
    QuizTableComponent
  ],
  templateUrl: './espace-eleve.component.html',
  standalone: true,
  styleUrl: './espace-eleve.component.scss'
})
export class EspaceEleveComponent implements OnInit {
  private currentUserStore = inject(CurrentUserStore);
  private quizService = inject(QuizService);

  quizz: Quiz[] = [];

  ngOnInit(): void {
    this.currentUserStore.getCurrentUser$().pipe(
      filter((user): user is User => !!user),
      switchMap(user => this.quizService.getAllByUser(user.id)),
      catchError(error => {
        console.error('Error loading quizzes', error);
        return EMPTY;
      })
    ).subscribe(quizzes => {
      this.quizz = quizzes;
    });
  }
}
