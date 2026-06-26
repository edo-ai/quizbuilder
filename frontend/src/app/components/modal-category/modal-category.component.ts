import {Component, Inject, inject} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatFormField} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-modal-category',
  imports: [
    MatDialogContent,
    ReactiveFormsModule,
    MatFormField,
    MatDialogActions,
    MatInput,
    MatButton,
    MatDialogTitle
  ],
  templateUrl: './modal-category.component.html',
  standalone: true,
  styleUrl: './modal-category.component.scss'
})
export class ModalCategoryComponent {
  readonly dialogRef = inject(MatDialogRef<ModalCategoryComponent>);
  categoryFrom: FormGroup;

  constructor(
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: string | null | undefined
  ) {
    // Initialisation du formulaire
    this.categoryFrom = this.fb.group({
      name: [data, Validators.required],
    });
  }

  save() {
    if (this.categoryFrom.valid) {
      this.dialogRef.close(this.categoryFrom.value.name);
    }
  }

  cancel() {
    this.dialogRef.close(); // Pas de modification
  }
}
