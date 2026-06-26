import {Component, inject, OnInit, ViewChild} from '@angular/core';
import {MatButton, MatIconButton} from '@angular/material/button';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell, MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatRow, MatRowDef, MatTable, MatTableDataSource
} from '@angular/material/table';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {MatIcon} from '@angular/material/icon';
import {MatInput} from '@angular/material/input';
import {MatOption} from '@angular/material/core';
import {MatSelect} from '@angular/material/select';
import {MatSort, MatSortHeader} from '@angular/material/sort';
import {TitleCasePipe} from '@angular/common';
import {MatDialog} from '@angular/material/dialog';
import {GroupService} from '../../../services/group.service';
import {Group} from '../../../models/Group';
import {CardGroupComponent} from './card-group/card-group.component';
import {ModalGroupComponent} from './modal-group/modal-group.component';
import {SnackbarService} from '../../../services/snackbar.service';
import {User} from '../../../models/User';
import {DialogService} from '../../../services/dialog.service';

@Component({
  selector: 'app-group',
  imports: [
    MatButton,
    CardGroupComponent
  ],
  templateUrl: './groups.component.html',
  standalone: true,
  styleUrl: './groups.component.scss'
})
export class GroupsComponent implements OnInit {
  private groupService = inject(GroupService);
  private readonly dialogService = inject(DialogService);
  private snackbarService = inject(SnackbarService);

  groups: Group[] = [];

  ngOnInit(): void {
    this.fetchGroups();
  }


  private fetchGroups(): void {
    this.groupService.getAll().subscribe({
      next: (groups) => {
        this.groups = groups
      },
      error: (error) => console.error('Erreur lors de la récupération des utilisateurs:', error),
    });
  }

  addNewGroup(): void {
    const dialogRef = this.dialogService.openLarge(ModalGroupComponent, {
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.groupService.insert(result.groupName, result.users).subscribe({
          next: () => {
            this.snackbarService.success(`Nouveau groupe "${result.groupName}" créé`);
            this.fetchGroups();
          },
          error: (error) =>
            this.snackbarService.error(
              `La création du groupe "${result.groupName}" a échoué : ${error}`
            ),
        });
      }
    });
  }

  onUpdateGroup(event: { value: number, data: any }) {
    this.groupService.update(event.value, event.data).subscribe({
      next: () => {
        this.snackbarService.success(`Groupe modifié avec succès`);
        this.fetchGroups();
      },
      error: (error) => {
        this.snackbarService.error(`Échec de la modification du groupe : ${error}`);
      },
    });
  }


  deleteGroup(groupId: number): void {
    this.groupService.delete(groupId).subscribe({
      next: () => {
        this.snackbarService.success(`Groupe supprimé avec succès`);
        this.fetchGroups();
      },
      error: (error) => {
        this.snackbarService.error(`Échec de la suppression du groupe : ${error}`);
      },
    });
  }
}
