import {Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges} from '@angular/core';
import {NgClass} from '@angular/common';
import {Question, Answer} from '../../../../models/Quiz';
import {MatButton} from '@angular/material/button';
import {MatCheckbox} from '@angular/material/checkbox';
import {MatRadioButton, MatRadioGroup} from '@angular/material/radio';
import {QuizState} from '../quiz.component';
@Component({
  selector: 'app-question',
  imports: [
    NgClass,
    MatButton,
    MatCheckbox,
    MatRadioButton,
    MatRadioGroup
  ],
  templateUrl: './question.component.html',
  standalone: true,
  styleUrls: ['./question.component.scss']
})
export class QuestionComponent implements OnChanges {
  @Input() quizState!: QuizState;
  @Input() question!: Question;
  @Input() answers: Answer[] = [];
  @Input() disabled: boolean = false;
  @Output() selectedAnswers = new EventEmitter<Answer[]>();

  hasOneCorrectAnswer: boolean = true;
  private selectedAnswersList: Answer[] = [];

  constructor() {
    this.selectedAnswersList = [];
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Vérifie si 'question' a changé
    if (changes['question']) {
      this.initializeState();
    }
  }

  private initializeState(): void {
    const correctAnswers = this.answers.filter(reponse => reponse.is_correct);
    this.hasOneCorrectAnswer = correctAnswers.length === 1;
    this.selectedAnswersList = [];
    this.emitSelectedAnswers();
  }

  onRadioChange(event: any): void {
    this.selectedAnswersList = [event.value];
    this.emitSelectedAnswers();
  }

  onCheckboxChange(event: any, answer: Answer): void {
    if (event.checked) {
      this.selectedAnswersList.push(answer);
    } else {
      this.selectedAnswersList = this.selectedAnswersList.filter(a => a !== answer);
    }
    this.emitSelectedAnswers();
  }

  private emitSelectedAnswers(): void {
    this.selectedAnswers.emit(this.selectedAnswersList);
  }

  getAnswerClass(answer: Answer): string {
    if(this.disabled){
      if (this.selectedAnswersList.length === 0) return '';

      if (answer.is_correct) {
        return 'correct';
      } else if (this.selectedAnswersList.includes(answer)) {
        return 'incorrect';
      }
      return '';
    }else{
      return '';
    }
  }
}
