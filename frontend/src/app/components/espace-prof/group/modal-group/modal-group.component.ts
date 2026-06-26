import {Component, Inject, inject, OnInit, ViewChild} from '@angular/core';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MAT_DIALOG_DATA, MatDialogActions, MatDialogRef, MatDialogTitle} from '@angular/material/dialog';
import {MatError, MatFormField, MatLabel} from '@angular/material/form-field';
import {MatInput} from '@angular/material/input';
import {MatOption} from '@angular/material/core';
import {MatSelect} from '@angular/material/select';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {User} from '../../../../models/User';
import {UserService} from '../../../../services/user.service';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource
} from '@angular/material/table';
import {MatIcon} from '@angular/material/icon';
import {MatSort, MatSortHeader} from '@angular/material/sort';
import {TitleCasePipe} from '@angular/common';
import {Group} from '../../../../models/Group';

@Component({
  selector: 'app-modal-group',
  imports: [
    MatButton,
    MatDialogActions,
    MatError,
    MatFormField,
    MatInput,
    MatLabel,
    MatOption,
    MatSelect,
    ReactiveFormsModule,
    MatDialogTitle,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderRow,
    MatHeaderRowDef,
    MatIcon,
    MatIconButton,
    MatRow,
    MatRowDef,
    MatSort,
    MatSortHeader,
    MatTable,
    TitleCasePipe,
    MatHeaderCellDef
  ],
  templateUrl: './modal-group.component.html',
  standalone: true,
  styleUrl: './modal-group.component.scss'
})
export class ModalGroupComponent {
  private userService = inject(UserService);
  availableUsers: MatTableDataSource<User> = new MatTableDataSource();  // Utilisateurs disponibles à ajouter au groupe
  selectedUsers: MatTableDataSource<User> = new MatTableDataSource();   // Utilisateurs déjà dans le groupe

  isEditMode: boolean = false;
  @ViewChild(MatSort) sort!: MatSort;
  displayedColumns: string[] = ['mail', 'role', 'actions'];  // Colonnes à afficher dans la table

  groupForm: FormGroup;  // Formulaire du groupe

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ModalGroupComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Group | undefined | null  // Données du groupe (si existant)
  ) {
    this.groupForm = this.fb.group({
      name: ['', Validators.required],
    });

    let allUsers: User[] = [];
    this.userService.getAll().subscribe({
      next: (users) => {
        allUsers = users;

        if (data && data.users) {
          this.selectedUsers = new MatTableDataSource<User>(data.users);
        } else {
          this.selectedUsers = new MatTableDataSource<User>([]);
        }

        // Filtrer les utilisateurs qui ne sont pas dans le groupe
        const usersNotInGroup = allUsers.filter(
          (user) => !this.selectedUsers.data.some((u) => u.id === user.id)
        );
        this.availableUsers = new MatTableDataSource<User>(usersNotInGroup);
        this.availableUsers.sort = this.sort;
      },
      error: (error) =>
        console.error('Erreur lors de la récupération des utilisateurs:', error),
    });

    if (data) {
      this.groupForm.patchValue({name: data.name});
      this.isEditMode = true;
    } else {
      this.isEditMode = false;
    }
  }

  get nameControl(): FormControl {
    return this.groupForm.get('name') as FormControl;
  }

  onSubmit(): void {
    if (this.selectedUsers.data.length === 0 || this.groupForm.invalid) return;
    const groupData = {
      groupName: this.groupForm.get('name')?.value,
      users: this.selectedUsers.data,
    };
    this.dialogRef.close(groupData);
  }

  removeUserFromGroup(user: User): void {
    if (!this.selectedUsers.data.some(u => u.id === user.id)) return;
    this.selectedUsers.data = this.selectedUsers.data.filter(u => u.id !== user.id);
    this.availableUsers.data = [...this.availableUsers.data, user];
  }

  addUserToGroupList(user: User): void {
    if (this.selectedUsers.data.some(u => u.id === user.id)) return;
    this.selectedUsers.data = [...this.selectedUsers.data, user];
    this.availableUsers.data = this.availableUsers.data.filter(
      (u) => u.id !== user.id
    );
  }

  closeDialog(): void {
    this.dialogRef.close();
  }
}
