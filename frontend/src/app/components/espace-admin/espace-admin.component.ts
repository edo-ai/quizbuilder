import {Component, inject, OnInit, ViewChild} from '@angular/core';
import {MatButton, MatIconButton} from '@angular/material/button';
import {MatDialog} from '@angular/material/dialog';
import {MatFormField, MatFormFieldModule, MatLabel} from '@angular/material/form-field';
import {MatIcon} from '@angular/material/icon';
import {MatInput} from '@angular/material/input';
import {MatOption, MatSelect} from '@angular/material/select';
import {ReactiveFormsModule} from '@angular/forms';
import {UserService} from '../../services/user.service';
import {MatSnackBar} from '@angular/material/snack-bar';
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
import {MatSort, MatSortHeader} from '@angular/material/sort';
import {Role, User} from '../../models/User';
import {TitleCasePipe} from '@angular/common';
import {UserManagementDialogComponent} from './user-management-dialog/user-management-dialog.component';
import {DialogConfirmDeleteComponent} from '../dialog-confirm-delete/dialog-confirm-delete.component';
import {SnackbarService} from '../../services/snackbar.service';
import {DialogService} from '../../services/dialog.service';
import {CurrentLLMStore} from '../../services/stores/CurrentLLMStore';
import {LlmService} from '../../services/llm.service';


@Component({
  selector: 'app-espace-admin',
  imports: [
    MatButton,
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
  templateUrl: './espace-admin.component.html',
  standalone: true,
  styleUrl: './espace-admin.component.scss'
})
export class EspaceAdminComponent implements OnInit {
  private readonly userService = inject(UserService);
  private readonly snackbarService = inject(SnackbarService)
  private readonly dialogService = inject(DialogService);
  private readonly currentLLMStore = inject(CurrentLLMStore);
  private readonly llmService = inject(LlmService);

  dataSource: MatTableDataSource<User> = new MatTableDataSource();
  displayedColumns: string[] = ['mail', 'role', 'actions'];

  @ViewChild(MatSort) sort!: MatSort;

  roles: string[] = [];
  selectedRoles: string[] = [];
  emailFilter: string = '';
  llmSelected: string = '';

  ngOnInit(): void {
    this.initializeRoles();
    this.fetchUsers();
    this.fetchCurrentLLM();
    this.selectedRoles = [...this.roles];
  }

  private fetchCurrentLLM(){
    this.currentLLMStore.getCurrentLLM$().subscribe(llm =>{
      if(llm){
        this.llmSelected = llm;
      }
    })
  }

  changeSelectedLLM(llm:string){
    this.llmSelected = llm;
  }

  validateLLM(){
    this.llmService.changeLLM(this.llmSelected).subscribe()
    this.snackbarService.success("Changement du LLM")
  }
  onRoleFilterChange(selectedRoles: string[]): void {
    this.selectedRoles = selectedRoles;
    this.applyFilters();
  }

  onInputChange(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    this.emailFilter = inputElement.value;
    this.applyFilters();
  }

  applyFilters(): void {
    this.dataSource.filter = JSON.stringify({
      roles: this.selectedRoles,
      email: this.emailFilter,
    });
  }

  openUserManagementDialog(user?: User): void {
    const dialogRef = this.dialogService.open(UserManagementDialogComponent, {
      data: user,
    });


    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        if (user) {
          this.updateUser(user.id,result);
        } else {
          this.createUser(result);
        }
      }
    });
  }

  openDeleteDialog(element: User): void {
    const dialogRef = this.dialogService.open(DialogConfirmDeleteComponent, {
      data: { itemName: element.mail },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.deleteUser(element);
      }
    });
  }

  private updateUser(userId: number, user: User): void {
    this.userService.update(userId, user.mail, "password", user.role).subscribe({
      next: (createdUser) => {
        console.log('Utilisateur modifié avec succès', createdUser);
        this.snackbarService.success('L\'utilisateur a été modifié');
        this.fetchUsers()
      },
      error: (error) => {
        console.error("Erreur lors de la modification de l'utilisateur", error);
        this.snackbarService.error("La modification a échoué");
      },
    });
  }

  private createUser(newUser: User): void {
    this.userService.insert(newUser.mail, "password", newUser.role).subscribe({
      next: (createdUser) => {
        console.log('Nouvel utilisateur créé avec succès', createdUser);
        this.snackbarService.success('L\'utilisateur a été crée');
        this.fetchUsers()
      },
      error: (error) => {
        console.error("Erreur lors de la création de l'utilisateur", error);
        this.snackbarService.error("La création a échoué");
      },
    });
  }

  private deleteUser(user: User): void {
    this.userService.delete(user.id).subscribe({
      next: () => {
        console.log("Utilisateur supprimé avec succès", user);
        this.snackbarService.success('L\'utilisateur a été supprimé');
        this.fetchUsers();
      },
      error: (error) => {
        console.error("Erreur lors de la suppression de l'utilisateur", error);
        this.snackbarService.error("La suppression a échoué");
      },
    });
  }


  private initializeRoles(): void {
    this.roles = Object.values(Role);
  }

  private fetchUsers(): void {
    this.userService.getAll().subscribe({
      next: (users) => {
        this.updateDataSource(users);
      },
      error: (error) => console.error('Erreur lors de la récupération des utilisateurs:', error),
    });
  }

  private updateDataSource(users: User[]): void {
    this.dataSource = new MatTableDataSource(users);
    this.dataSource.sort = this.sort;

    this.dataSource.filterPredicate = (data: User, filter: string): boolean => {
      const filters = JSON.parse(filter);
      if (filters.roles.length === 0) {
        return false;
      }
      const matchesRole = filters.roles.includes(data.role);
      const matchesEmail = !filters.email || data.mail.toLowerCase().includes(filters.email.toLowerCase());
      return matchesRole && matchesEmail;
    };
  }
}
