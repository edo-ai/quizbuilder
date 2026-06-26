import {Component, inject, OnInit} from '@angular/core';
import {MatDialog} from '@angular/material/dialog';
import {MatSnackBar} from '@angular/material/snack-bar';
import {MatError, MatFormField, MatLabel, MatOption, MatSelect, MatSelectChange} from '@angular/material/select';
import {lastValueFrom} from 'rxjs';
import {Question, Quiz} from '../../../../models/Quiz';
import {Category} from '../../../../models/Category';
import {CategoryService} from '../../../../services/category.service';
import {QuizService} from '../../../../services/quiz.service';
import {JsonParserService} from '../../../../services/parsers/json-parser.service';
import {AikenParserService} from '../../../../services/parsers/aiken-parser.service';
import {SnackbarService} from '../../../../services/snackbar.service';
import {ModalQuestionComponent} from '../../../modal-question/modal-question.component';
import {ModalCategoryComponent} from '../../../modal-category/modal-category.component';
import {MatIcon} from '@angular/material/icon';
import {MatFabButton, MatIconButton} from '@angular/material/button';
import {Group} from '../../../../models/Group';
import {GroupService} from '../../../../services/group.service';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow, MatRowDef, MatTable, MatTableDataSource
} from '@angular/material/table';
import {MatSort, MatSortHeader} from '@angular/material/sort';
import {TitleCasePipe} from '@angular/common';
import {User} from '../../../../models/User';
import {DialogService} from '../../../../services/dialog.service';
import {MatInput} from '@angular/material/input';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';

@Component({
  selector: 'app-new-quiz',
  templateUrl: './new-quiz.component.html',
  standalone: true,
  imports: [
    MatSelect,
    MatOption,
    MatIcon,
    MatFabButton,
    MatIconButton,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatError,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatRow,
    MatRowDef,
    MatSort,
    MatSortHeader,
    MatTable,
    TitleCasePipe,
    MatHeaderCellDef,
    MatInput,
    ReactiveFormsModule,
    MatFormField,
    MatLabel
  ],
  styleUrls: ['./new-quiz.component.scss']
})
export class NewQuizComponent implements OnInit {
  // State
  file?: File;
  parsedData?: Quiz | null;
  displayStep2 = false;
  format: 'json' | 'aiken' = 'json';
  categories: Category[] = [];
  selectedCategory: string | null = null;
  isLoading = false;

  availableGroups: Group[] =[]
  selectedGroup: Group[] =[]
  quizForm!: FormGroup;

  // Services
  private readonly dialogService = inject(DialogService);
  private readonly categoryService = inject(CategoryService);
  private readonly quizService = inject(QuizService);
  private readonly jsonParserService = inject(JsonParserService);
  private readonly aikenParserService = inject(AikenParserService);
  private readonly snackbarService = inject(SnackbarService);
  private readonly groupService = inject(GroupService)
  private readonly fb = inject(FormBuilder)


  ngOnInit() {
    this.initializeComponent();
  }

  /**
   * Initialize component by loading categories
   */
  private async initializeComponent(): Promise<void> {
    try {
      await this.fetchCategories();
      await this.fetchGroup();
    } catch (error) {
      console.error('Failed to initialize component:', error);
    }
  }

  /**
   * Fetches and sets available categories
   * @returns Promise that resolves when categories are loaded
   */
  private fetchCategories(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.categoryService.getAll().subscribe({
        next: (categories) => {
          this.categories = categories;
          resolve();
        },
        error: (error) => {
          this.snackbarService.error('Echec au chargement des catégories');
          reject(error);
        },
      });
    });
  }

  private fetchGroup(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.groupService.getAll().subscribe({
        next: (groups) => {
          this.availableGroups = groups
          resolve();
        },
        error: (error) => {
          this.snackbarService.error('Echec au chargement des groupes');
          reject(error);
        },
      });
    });
  }

  /**
   * Adds a new category and returns the created category
   * @param catName Optional predefined category name
   * @returns Promise resolving to the created category or null
   */
  async addNewCategory(catName: string | null = null): Promise<Category | null> {
    const dialogRef = this.dialogService.openSmall(ModalCategoryComponent, {
      data: catName,
    });

    try {
      const categoryName = await lastValueFrom(dialogRef.afterClosed());
      if (!categoryName) return null;

      await lastValueFrom(this.categoryService.insert(categoryName));
      this.snackbarService.success('Catégorie crée!');
      await this.fetchCategories();

      // Find and return the newly created category
      return this.categories.find(cat => cat.name === categoryName) || null;
    } catch (error) {
      this.snackbarService.error('Echec de la création de la catégorie');
      return null;
    }
  }

  /**
   * Handles file selection event
   * @param event File input event
   */
  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) {
      console.warn('No file selected.');
      return;
    }

    this.file = input.files?.[0] || undefined;
  }

  /**
   * Validates and parses the uploaded file
   */
  async validateFileUploaded(): Promise<void> {
    if (!this.file) {
      this.snackbarService.error('Aucun fichier sélectionné');
      return;
    }

    try {
      this.isLoading = true;
      const fileContent = await this.readFileContent(this.file);

      this.parsedData = this.format === 'json'
        ? this.jsonParserService.parseJson(fileContent)
        : this.aikenParserService.parseAiken(fileContent);

      if (!this.parsedData) {
        throw new Error('Failed to parse file');
      }

      // Handle category creation if needed
      if (this.parsedData.category &&
        !this.categories.some(cat => cat.name === this.parsedData?.category.name)) {
        const newCategory = await this.addNewCategory(this.parsedData.category.name);
        if (newCategory) {
          this.parsedData.category = newCategory;
        }
      }

      this.selectedCategory = this.parsedData.category.name

      this.quizForm = this.fb.group({
        quizName: [this.parsedData?.name, [Validators.required]],
      });
      this.displayStep2 = true;
    } catch (error) {
      this.snackbarService.error("Erreur lors du chargement du fichier, vérifiez le format !");
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Reads file content as text
   * @param file File to read
   * @returns Promise resolving to file content
   */
  private readFileContent(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target?.result as string);
      reader.onerror = (e) => reject(e);
      reader.readAsText(file);
    });
  }

  /**
   * Opens dialog to edit a question
   * @param question Question to edit
   */
  editQuestion(question: Question): void {
    const dialogRef = this.dialogService.openLarge(ModalQuestionComponent, {
      data: { mode: 'edit', question: question},
    });

    dialogRef.afterClosed().subscribe((updatedQuestion: Question | undefined) => {
      if (!updatedQuestion || !this.parsedData) return;

      const index = this.parsedData.questions.findIndex((q) => q.id === updatedQuestion.id);
      if (index !== -1) {
        this.parsedData.questions[index] = updatedQuestion;
      }
    });
  }

  /**
   * Opens dialog to view a question
   * @param question Question to view
   */
  examineQuestion(question: Question): void {
    this.dialogService.openLarge(ModalQuestionComponent, {
      data: { mode: 'examine', question: question},
    });
  }

  /**
   * Opens dialog to add a new question
   */
  addQuestion(): void {
    const dialogRef = this.dialogService.openLarge(ModalQuestionComponent, {
      data: { mode: 'create', question: null},
    });

    dialogRef.afterClosed().subscribe((newQuestion: Question | undefined) => {
      if (!newQuestion || !this.parsedData) return;
      this.parsedData.questions.push(newQuestion);
    });
  }


  /**
   * Creates a new quiz from the parsed data
   */
  async createNewQuiz(): Promise<void> {
    if (!this.parsedData) {
      this.snackbarService.error('Aucune donnée à sauvegarder');
      return;
    }

    if(!this.quizForm.valid) {
      console.log("Not valid")
      return;
    }

    try {
      this.isLoading = true;
      this.parsedData.groups = this.selectedGroup
      this.parsedData.name = this.quizForm.value.quizName;
      console.log(this.parsedData)
      await lastValueFrom(this.quizService.insert(this.parsedData));
      this.snackbarService.success('Quiz créé avec succès');
      this.resetForm();
    } catch (error) {
      this.snackbarService.error('Échec de la création du quiz');
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Handles category selection change
   * @param event Selection change event
   */
  onSelectionChange(event: MatSelectChange): void {
    if (!this.parsedData) return;

    const category = this.categories.find((cat) => cat.name === event.value);
    if (category) {
      this.parsedData.category = category;
    }
  }

  removeGroup(group: Group): void {
    if (!this.selectedGroup.some(u => u.id === group.id)) return;
    this.selectedGroup = this.selectedGroup.filter(u => u.id !== group.id);
    this.availableGroups = [...this.availableGroups, group];
  }

  addGroup(group: Group): void {
    if (this.selectedGroup.some(u => u.id === group.id)) return;
    this.selectedGroup = [...this.selectedGroup, group];
    this.availableGroups = this.availableGroups.filter(u => u.id !== group.id);
  }


  /**
   * Resets the form to its initial state
   */
  private resetForm(): void {
    this.file = undefined;
    this.parsedData = null;
    this.displayStep2 = false;
    this.selectedCategory = null;
  }
}
