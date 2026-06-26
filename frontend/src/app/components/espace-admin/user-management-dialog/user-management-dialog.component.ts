import {Component, Inject, inject} from '@angular/core';
import {MatFormField, MatFormFieldModule, MatLabel} from '@angular/material/form-field';
import {MatOption, MatSelect} from '@angular/material/select';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogRef} from '@angular/material/dialog';
import {QuizTableComponent} from '../../quiz-table/quiz-table.component';
import {MatAnchor, MatButton, MatIconButton} from '@angular/material/button';
import {RouterLink} from '@angular/router';
import {MatIcon} from '@angular/material/icon';
import {MatInput} from '@angular/material/input';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef, MatHeaderRow,
  MatHeaderRowDef, MatRow, MatRowDef,
  MatTable
} from '@angular/material/table';
import {MatSort, MatSortHeader} from '@angular/material/sort';
import {TitleCasePipe} from '@angular/common';
import {User} from '../../../models/User';

@Component({
  selector: 'app-user-management-dialog',
  imports: [
    MatAnchor,
    RouterLink,
    MatButton,
    MatDialogActions,
    MatDialogContent,
    MatFormField,
    MatIcon,
    MatIconButton,
    MatInput,
    MatLabel,
    MatSelect,
    MatOption,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatTable,
    MatSort,
    MatHeaderCellDef,
    MatHeaderCell,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatSortHeader,
    MatHeaderRowDef,
    MatHeaderRow,
    MatRow,
    MatRowDef,
    TitleCasePipe
  ],
  templateUrl: './user-management-dialog.component.html',
  standalone: true,
  styleUrl: './user-management-dialog.component.scss'
})
export class UserManagementDialogComponent {
  form: FormGroup;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<UserManagementDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: User | null | undefined
  ) {
    this.form = this.fb.group({
      mail: ['', [Validators.required, Validators.email]],
      role: ['', [Validators.required]],
    });

    if (data) {
      this.isEditMode = true;
      this.form.patchValue({
        mail: data.mail,
        role: data.role,
      });
    } else {
      this.isEditMode = false;
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }
    const formData = this.form.value;
    this.dialogRef.close(formData);
  }

  onClose(): void {
    this.dialogRef.close();
  }
}
