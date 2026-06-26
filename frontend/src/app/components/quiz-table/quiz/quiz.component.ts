import { Component, inject, Injectable, OnInit, OnDestroy } from '@angular/core';
import { Answer, Question, Quiz } from '../../../models/Quiz';
import { QuestionComponent } from './question/question.component';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import {DecimalPipe, NgClass} from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { QuizService } from '../../../services/quiz.service';
import { LlmService } from '../../../services/llm.service';
import { Subject, takeUntil } from 'rxjs';
import {MatProgressSpinner} from '@angular/material/progress-spinner';

interface QuestionState {
  userSelectedAnswers: Answer[];
  answeredCorrectly: boolean | null;
  isSubmitted: boolean;
  correctAnswers: Answer[];
}

export interface QuizState {
  currentQuestionIndex: number;
  totalQuestions: number;
  isComplete: boolean;
  isGeneratingQuestion: boolean;

}

@Injectable({
  providedIn: 'root'
})
export class QuizValidator {
  isAnswerCorrect(userAnswers: Answer[], correctAnswers: Answer[]): boolean {
    const userAnswerIds = userAnswers.map(answer => answer.id).sort();
    const correctAnswerIds = correctAnswers.map(answer => answer.id).sort();
    return JSON.stringify(userAnswerIds) === JSON.stringify(correctAnswerIds);
  }
}

@Component({
  selector: 'app-quiz',
  imports: [
    QuestionComponent,
    MatButton,
    MatIcon,
    MatIconButton,
    NgClass,
    DecimalPipe,
    MatProgressSpinner
  ],
  templateUrl: './quiz.component.html',
  standalone: true,
  styleUrls: ['./quiz.component.scss']
})
export class QuizComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();
  private readonly quizValidator = inject(QuizValidator);
  private readonly route = inject(ActivatedRoute);
  private readonly quizService = inject(QuizService);
  private readonly llmService = inject(LlmService);
  private readonly router = inject(Router);

  quizData?: Quiz;
  quizState: QuizState = this.initializeQuizState();
  questionState: QuestionState = this.initializeQuestionState();

  ngOnInit(): void {
    this.initializeQuiz();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initializeQuizState(): QuizState {
    return {
      currentQuestionIndex: 0,
      totalQuestions: 0,
      isComplete: false,
      isGeneratingQuestion: false
    };
  }

  private initializeQuestionState(): QuestionState {
    return {
      userSelectedAnswers: [],
      answeredCorrectly: null,
      isSubmitted: false,
      correctAnswers: []
    };
  }

  private initializeQuiz(): void {
    const quizId = this.route.snapshot.paramMap.get('id');
    if (!quizId) {
      this.handleInvalidQuizId();
      return;
    }

    this.loadQuizData(Number(quizId));
  }

  private loadQuizData(quizId: number): void {
    this.quizService.getQuizById(quizId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (quiz) => {
          if (quiz) {
            this.quizData = {...quiz};
            this.quizState = {
              ...this.quizState,
              totalQuestions: quiz.questions.length
            };
            this.updateCorrectAnswers();
          } else {
            this.handleQuizNotFound();
          }
        },
        error: (error) => this.handleQuizLoadError(error)
      });
  }

  private updateCorrectAnswers(): void {
    const currentQuestion = this.getCurrentQuestion();
    if (!currentQuestion) return;

    this.questionState = {
      ...this.questionState,
      correctAnswers: currentQuestion.answers.filter(answer => answer.is_correct)
    };
  }

  getCurrentQuestion(): Question | undefined {
    return this.quizData?.questions[this.quizState.currentQuestionIndex];
  }

  onAnswerSelection(selectedAnswers: Answer[]): void {
    this.questionState = {
      ...this.questionState,
      userSelectedAnswers: selectedAnswers
    };
  }

  async submitAnswer(): Promise<void> {
    const currentQuestion = this.getCurrentQuestion();
    if (!currentQuestion) return;

    const isCorrect = this.quizValidator.isAnswerCorrect(
      this.questionState.userSelectedAnswers,
      this.questionState.correctAnswers
    );

    this.questionState = {
      ...this.questionState,
      answeredCorrectly: isCorrect,
      isSubmitted: true
    };

    if (!isCorrect) {
      this.quizState = {
        ...this.quizState,
        isGeneratingQuestion: true
      };
      await this.generateAdditionalQuestion();
    } else {
      this.updateQuizCompletionState();
    }
  }

  private updateQuizCompletionState(): void {
    this.quizState = {
      ...this.quizState,
      isComplete: this.isLastQuestion()
    };
  }

  private async generateAdditionalQuestion(): Promise<void> {
    const currentQuestion = this.getCurrentQuestion();
    if (!currentQuestion) return;

    try {
      this.llmService.generateQuestion(currentQuestion)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (newQuestion) => {
            if (this.quizData) {
              this.quizData = {
                ...this.quizData,
                questions: [...this.quizData.questions, newQuestion]
              };
              this.quizState = {
                ...this.quizState,
                totalQuestions: this.quizData.questions.length,
                isGeneratingQuestion: false,
                isComplete: false
              };
            }
          },
          error: (error) => {
            this.handleQuestionGenerationError(error);
            this.quizState = {
              ...this.quizState,
              isGeneratingQuestion: false
            };
          }
        });
    } catch (error) {
      this.handleQuestionGenerationError(error);
      this.quizState = {
        ...this.quizState,
        isGeneratingQuestion: false
      };
    }
  }

  private isLastQuestion(): boolean {
    return !this.quizState.isGeneratingQuestion &&
      this.quizState.currentQuestionIndex === this.quizState.totalQuestions - 1;
  }

  get shouldShowFinishButton(): boolean {
    return this.quizState.isComplete && !this.quizState.isGeneratingQuestion;
  }

  get shouldShowNextButton(): boolean {
    return this.questionState.isSubmitted &&
      !this.quizState.isComplete &&
      !this.quizState.isGeneratingQuestion;
  }

  proceedToNextQuestion(): void {
    this.quizState = {
      ...this.quizState,
      currentQuestionIndex: this.quizState.currentQuestionIndex + 1
    };

    this.questionState = this.initializeQuestionState();
    this.updateCorrectAnswers();
  }

  finishQuiz(): void {
    this.router.navigate([''], { replaceUrl: true });
  }

  // Error handling methods
  private handleInvalidQuizId(): void {
    console.error('Invalid quiz ID');
    this.router.navigate(['']);
  }

  private handleQuizNotFound(): void {
    console.error('Quiz not found');
    this.router.navigate(['']);
  }

  private handleQuizLoadError(error: any): void {
    console.error('Failed to load quiz:', error);
  }

  private handleQuestionGenerationError(error: any): void {
    console.error('Failed to generate follow-up question:', error);
  }
}
