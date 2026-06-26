import {Component, EventEmitter, inject, Input, Output} from '@angular/core';
import {MatIcon} from "@angular/material/icon";
import {MatIconButton} from "@angular/material/button";
import {Quiz} from '../../../../models/Quiz';
import {DialogConfirmDeleteComponent} from '../../../dialog-confirm-delete/dialog-confirm-delete.component';
import {MatDialog} from '@angular/material/dialog';
import {DialogService} from '../../../../services/dialog.service';
import {Group} from '../../../../models/Group';
import {ModalGroupComponent} from '../../group/modal-group/modal-group.component';
import {User} from '../../../../models/User';
import {Router} from '@angular/router';

@Component({
  selector: 'app-card-quiz',
  imports: [
    MatIcon,
    MatIconButton
  ],
  templateUrl: './card-quiz.component.html',
  standalone: true,
  styleUrl: './card-quiz.component.scss'
})
export class CardQuizComponent {
  @Input() quiz!: Quiz;
  @Output() delete = new EventEmitter<number>()

  private readonly dialogService = inject(DialogService);
  private readonly router = inject(Router);

  openConfirmDialog(): void {
    const dialogRef = this.dialogService.open(DialogConfirmDeleteComponent, {
      data: {itemName: this.quiz.name},
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.delete.emit(this.quiz.id);
      } else {
        console.log('Suppression annulée.');
      }
    });
  }

  editQuiz(quiz: Quiz): void {
    this.router.navigate(['quizz/update/' + quiz.id]);
  }

}
