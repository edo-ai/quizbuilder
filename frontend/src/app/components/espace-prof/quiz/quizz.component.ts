import {Component, inject, OnInit} from '@angular/core';
import {MatAnchor, MatButton} from "@angular/material/button";
import {RouterLink} from '@angular/router';
import {CardQuizComponent} from './card-quiz/card-quiz.component';
import {GroupService} from '../../../services/group.service';
import {MatDialog} from '@angular/material/dialog';
import {SnackbarService} from '../../../services/snackbar.service';
import {Group} from '../../../models/Group';
import {QuizService} from '../../../services/quiz.service';
import {Quiz} from '../../../models/Quiz';

@Component({
  selector: 'app-quiz',
  imports: [
    MatButton,
    MatAnchor,
    RouterLink,
    CardQuizComponent
  ],
  templateUrl: './quizz.component.html',
  standalone: true,
  styleUrl: './quizz.component.scss'
})
export class QuizzComponent implements OnInit{
  private quizService = inject(QuizService);
  private snackbarService = inject(SnackbarService);

  quizz: Quiz[] = [];

  ngOnInit(): void {
    this.fetchQuizz();
  }

  private fetchQuizz(): void {
    this.quizService.getAll().subscribe({
      next: (quizz) => {
        this.quizz = quizz
      },
      error: (error) => console.error('Erreur lors de la récupération des quizz:', error),
    });
  }

  deleteQuiz(groupId: number): void {
    this.quizService.delete(groupId).subscribe({
      next: () => {
        this.snackbarService.success(`Quiz supprimé avec succès`);
        this.fetchQuizz();
      },
      error: (error) => {
        this.snackbarService.error(`Échec de la suppression du groupe : ${error}`);
      },
    });
  }
}
