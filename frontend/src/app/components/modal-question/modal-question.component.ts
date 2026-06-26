import {Component, Inject, inject} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from "@angular/material/dialog";
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import {FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {NgClass} from '@angular/common';
import {Q} from '@angular/cdk/keycodes';
import {Answer, Question} from '../../models/Quiz';

@Component({
  selector: 'app-modal-question',
  imports: [
    MatDialogContent,
    MatDialogTitle,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    ReactiveFormsModule,
    NgClass
  ],
  templateUrl: './modal-question.component.html',
  standalone: true,
  styleUrl: './modal-question.component.scss'
})
export class ModalQuestionComponent {
  readonly dialogRef = inject(MatDialogRef<ModalQuestionComponent>);
  mode: string
  questionTitle: string;
  idQuestion: number | null;
  reponses: Answer[];
  question!: Question

  constructor(
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: { mode: string, question: Question | null | undefined }
  ) {
    this.mode = this.data.mode;
    switch (this.mode) {
      case 'edit':
        if (data.question) {
          this.question = data.question;
        }
        break;
      case 'examine':
        if (data.question) {
          this.question = data.question;
        }
        break;
      case 'create':
        this.data.question = {
          id: null, // Pas d'ID pour une nouvelle question
          regen: false,
          name: 'Question', // Nom par défaut
          answers: [{id: 1, name: 'Reponse', is_correct: false}] // Réponse par défaut
        };
        this.question = this.data.question;
        break;
    }

    this.reponses = JSON.parse(JSON.stringify(this.question.answers)); // Copie profonde des réponses
    this.idQuestion = this.question.id;
    this.questionTitle = this.question.name;
  }


  // Ajouter une nouvelle réponse
  addReponse() {
    const newId = this.reponses.length + 1;
    const newReponse: Answer = {id: newId, name: '', is_correct: false};
    this.reponses.push(newReponse);
  }

  // Supprimer une réponse
  deleteReponse(index: number) {
    this.reponses.splice(index, 1);
  }

  // Marquer une réponse comme correcte
  toggleCorrect(index: number) {
    const reponse = this.reponses.at(index);
    if (reponse) {
      reponse.is_correct = !reponse.is_correct;
    }
  }

  onChange(event: Event, id: number) {
    // Get the new input value
    const newValue = (event.target as HTMLInputElement).value;
    const reponse = this.reponses.at(id);
    if (reponse) {
      reponse.name = newValue;
    }
  }

  onTitleChange(event: Event) {
    this.questionTitle =  (event.target as HTMLInputElement).value;
  }

  save() {
    // Mise à jour des données de la question
    const updatedQuestion: Question = {
      id: this.idQuestion,
      regen: false,
      name: this.questionTitle,
      answers: this.reponses
    }
    this.dialogRef.close(updatedQuestion);
  }

  cancel() {
    this.dialogRef.close(); // Pas de modification
  }

}
