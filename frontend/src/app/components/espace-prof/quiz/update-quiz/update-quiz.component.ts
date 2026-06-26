import {Component, OnInit, inject} from '@angular/core';
import {ActivatedRoute, Router} from '@angular/router';
import {FormControl, ReactiveFormsModule, Validators} from '@angular/forms';
import {concat, forkJoin} from 'rxjs';
import {QuizService} from '../../../../services/quiz.service';
import {GroupService} from '../../../../services/group.service';
import {CategoryService} from '../../../../services/category.service';
import {SnackbarService} from '../../../../services/snackbar.service';
import {DialogService} from '../../../../services/dialog.service';
import {Group} from '../../../../models/Group';
import {Category} from '../../../../models/Category';
import {Question, Quiz} from '../../../../models/Quiz';
import {ModalQuestionComponent} from '../../../modal-question/modal-question.component';
import {MatError, MatFormField} from '@angular/material/form-field';
import {MatIcon} from '@angular/material/icon';
import {MatInput} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {MatFabButton, MatIconButton} from '@angular/material/button';
import {User} from '../../../../models/User';


@Component({
  selector: 'app-update-quiz',
  templateUrl: './update-quiz.component.html',
  imports: [
    MatError,
    MatIcon,
    MatFormField,
    ReactiveFormsModule,
    MatInput,
    MatSelect,
    MatOption,
    MatIconButton,
    MatFabButton
  ],
  styleUrls: ['./update-quiz.component.scss']
})
export class UpdateQuizComponent implements OnInit {
  private quizService = inject(QuizService);
  private route = inject(ActivatedRoute);
  private groupService = inject(GroupService);
  private categoryService = inject(CategoryService);
  private snackbarService = inject(SnackbarService);
  private dialogService = inject(DialogService);
  private router = inject(Router);

  availableGroups: Group[] = [];
  selectedGroups: Group[] = [];
  categories: Category[] = [];
  questions: Question[] = [];

  quiz?: Quiz;

  quizNameControl = new FormControl('', Validators.required);
  categoryControl = new FormControl<number | string | null>(null, Validators.required);

  ngOnInit(): void {
    const quizId = this.route.snapshot.paramMap.get('id');
    if (!quizId) {
      this.snackbarService.error('ID du quiz non trouvé');
      return;
    }

    forkJoin({
      quiz: this.quizService.getQuizById(Number(quizId)),
      groups: this.groupService.getAll(),
      categories: this.categoryService.getAll()
    }).subscribe({
      next: ({quiz, groups, categories}) => {
        this.categories = categories;
        this.quiz = quiz;
        this.selectedGroups = [...quiz.groups];
        this.availableGroups = groups.filter(group =>
          !quiz.groups.some(selectedGroup => selectedGroup.id === group.id)
        );
        this.questions = [...quiz.questions];

        this.quizNameControl.setValue(quiz.name);
        this.categoryControl.setValue(quiz.category.id);
      },
      error: (error) => {
        this.snackbarService.error('Erreur lors du chargement des données');
        console.error('Erreur de chargement:', error);
      }
    });
  }

  removeGroup(group: Group): void {
    this.selectedGroups = this.selectedGroups.filter(u => u.id !== group.id);
    this.availableGroups.push(group);
  }

  addGroup(group: Group): void {
    this.selectedGroups.push(group);
    this.availableGroups = this.availableGroups.filter(u => u.id !== group.id);
  }

  removeQuestion(question: Question): void {
    this.questions = this.questions.filter(q => q.id !== question.id);
  }

  addQuestion(): void {
    const dialogRef = this.dialogService.openLarge(ModalQuestionComponent, {
      data: {mode: 'create', question: null},
    });

    dialogRef.afterClosed().subscribe((newQuestion: Question | undefined) => {
      if (newQuestion) {
        this.questions.push(newQuestion);
      }
    });
  }

  examineQuestion(question: Question): void {
    this.dialogService.openLarge(ModalQuestionComponent, {
      data: {mode: 'examine', question},
    });
  }

  saveQuiz(): void {
    if (this.quizNameControl.invalid || this.categoryControl.invalid || this.questions.length === 0) {
      this.snackbarService.error('Veuillez remplir tous les champs obligatoires.');
      return;
    }
    if (!this.quiz) return;

    const previousQuestionIds = new Set(this.quiz.questions.map((q: Question) => q.id));
    const currentQuestionIds = new Set(this.questions.map((q: Question) => q.id));
    const questionsToDelete = [...previousQuestionIds].filter(id => !currentQuestionIds.has(id));
    const questionsToAdd = this.questions.filter(question => !question.id);

    const previousGroupIds = new Set(this.quiz.groups.map((g: Group) => g.id));
    const currentGroupIds = new Set(this.selectedGroups.map((g: Group) => g.id));
    const groupsToDelete = [...previousGroupIds].filter(id => !currentGroupIds.has(id));
    const groupsToAdd = [...currentGroupIds].filter(id => !previousGroupIds.has(id));

    const updatedQuiz = {
      name: this.quizNameControl.value,
      category: this.categories.find(c => c.id === this.categoryControl.value),
      groupsToDelete: groupsToDelete,
      groupsToAdd: groupsToAdd,
      questionsToDelete: questionsToDelete,
      questionsToAdd: questionsToAdd.map(question => ({
        value: question.name,
        answers: question.answers.map(answer => ({
          value: answer.name,
          isCorrect: answer.is_correct
        }))
      }))    };

    this.quizService.update(this.quiz.id,updatedQuiz).subscribe({
      next: () => {
        this.snackbarService.success('Quiz mis à jour avec succès')
          this.router.navigate(['/quizz']);
      },
      error: () => this.snackbarService.error('Erreur lors de la mise à jour du quiz')
    });
  }
}
